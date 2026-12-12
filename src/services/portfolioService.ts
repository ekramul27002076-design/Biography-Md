import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import {
  DEMO_ACHIEVEMENTS,
  DEMO_EDUCATION,
  DEMO_LIFESTYLE_ITEMS,
  DEMO_MOMENTS,
  DEMO_PROFILE,
  DEMO_PROJECTS,
  DEMO_WIDGET_SETTINGS,
} from '../data/demoData';
import { compressImageWithCanvas } from '../lib/imageCompression';
import { db, handleFirestoreError, OperationType, storage } from '../lib/firebase';
import {
  generateDocId,
  isValidHexColor,
  sanitizeSafeUrl,
  sanitizeText,
  validateUploadFile,
} from '../lib/security';
import {
  FIELD_LIMITS,
  type AchievementEntry,
  type AppointmentRequest,
  type AppointmentStatus,
  type ContactMessage,
  type EducationEntry,
  type LifestyleEntry,
  type MessageStatus,
  type MomentEntry,
  type PortfolioBackupPayload,
  type PortfolioProfile,
  type ProjectEntry,
  type WidgetSettings,
} from '../types/portfolio';

export interface PublicPortfolioBundle {
  profile: PortfolioProfile;
  widgetSettings: WidgetSettings;
  education: EducationEntry[];
  achievements: AchievementEntry[];
  projects: ProjectEntry[];
  moments: MomentEntry[];
  lifestyleItems: LifestyleEntry[];
  hasCloudData: boolean;
}

export async function fetchPublicPortfolio(): Promise<PublicPortfolioBundle> {
  let profile = DEMO_PROFILE;
  let widgetSettings = DEMO_WIDGET_SETTINGS;
  let hasCloudData = false;

  try {
    const profileSnap = await getDoc(doc(db, 'portfolio_public', 'profile'));
    if (profileSnap.exists()) {
      profile = { ...DEMO_PROFILE, ...(profileSnap.data() as Partial<PortfolioProfile>) };
      hasCloudData = true;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'portfolio_public/profile');
  }

  try {
    const settingsSnap = await getDoc(doc(db, 'portfolio_public', 'widget_settings'));
    if (settingsSnap.exists()) {
      widgetSettings = {
        ...DEMO_WIDGET_SETTINGS,
        ...(settingsSnap.data() as Partial<WidgetSettings>),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'portfolio_public/widget_settings');
  }

  const fetchCollection = async <T extends { id: string }>(
    colName: string,
    fallback: T[]
  ): Promise<{ items: T[]; fromCloud: boolean }> => {
    try {
      const q = query(collection(db, colName), orderBy('order', 'asc'), limit(100));
      const snap = await getDocs(q);
      if (snap.empty && !hasCloudData) {
        return { items: fallback, fromCloud: false };
      }
      return {
        items: snap.docs.map((d) => ({ ...(d.data() as T), id: d.id })),
        fromCloud: true,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colName);
    }
  };

  const [eduRes, achRes, projRes, momRes, lifeRes] = await Promise.all([
    fetchCollection<EducationEntry>('education', DEMO_EDUCATION),
    fetchCollection<AchievementEntry>('achievements', DEMO_ACHIEVEMENTS),
    fetchCollection<ProjectEntry>('projects', DEMO_PROJECTS),
    fetchCollection<MomentEntry>('moments', DEMO_MOMENTS),
    fetchCollection<LifestyleEntry>('lifestyle_items', DEMO_LIFESTYLE_ITEMS),
  ]);

  return {
    profile,
    widgetSettings,
    education: eduRes.items,
    achievements: achRes.items,
    projects: projRes.items,
    moments: momRes.items,
    lifestyleItems: lifeRes.items,
    hasCloudData,
  };
}

export async function saveProfileToCloud(profile: PortfolioProfile): Promise<void> {
  const payload = {
    brandName: sanitizeText(profile.brandName, FIELD_LIMITS.brandName.max) || 'biology MD Ekramul Islam',
    fullName: sanitizeText(profile.fullName, FIELD_LIMITS.fullName.max) || 'MD Ekramul Islam',
    nickname: sanitizeText(profile.nickname, FIELD_LIMITS.nickname.max),
    sex: (['Male', 'Female', 'Other'].includes(profile.sex) ? profile.sex : 'Male') as PortfolioProfile['sex'],
    tagline: sanitizeText(profile.tagline, FIELD_LIMITS.tagline.max),
    shortBio: sanitizeText(profile.shortBio, FIELD_LIMITS.shortBio.max),
    statuses: (profile.statuses || [])
      .map((s) => sanitizeText(s, FIELD_LIMITS.statusItem.max))
      .filter(Boolean)
      .slice(0, FIELD_LIMITS.maxStatuses),
    activeStatusIndex: Number.isFinite(profile.activeStatusIndex) ? profile.activeStatusIndex : 0,
    profilePhotoUrl: sanitizeSafeUrl(profile.profilePhotoUrl).slice(0, FIELD_LIMITS.url.max),
    profilePhotoPath: sanitizeText(profile.profilePhotoPath, 300),
    fatherName: sanitizeText(profile.fatherName, 100),
    motherName: sanitizeText(profile.motherName, 100),
    birthday: sanitizeText(profile.birthday, 40),
    siblings: sanitizeText(profile.siblings, 200),
    bloodGroup: sanitizeText(profile.bloodGroup, 10),
    presentAddress: sanitizeText(profile.presentAddress, 250),
    permanentAddress: sanitizeText(profile.permanentAddress, 250),
    phone: sanitizeText(profile.phone, 30),
    whatsapp: sanitizeText(profile.whatsapp, 30),
    publicEmail: sanitizeText(profile.publicEmail, 120),
    facebookUrl: sanitizeSafeUrl(profile.facebookUrl).slice(0, 300),
    instagramUrl: sanitizeSafeUrl(profile.instagramUrl).slice(0, 300),
    cvUrl: sanitizeSafeUrl(profile.cvUrl).slice(0, FIELD_LIMITS.url.max),
    cvStoragePath: sanitizeText(profile.cvStoragePath, 300),
    cvFileName: sanitizeText(profile.cvFileName, 150),
    appointmentEnabled: Boolean(profile.appointmentEnabled),
    appointmentSlotNote: sanitizeText(profile.appointmentSlotNote, 200),
    themePreset: profile.themePreset,
    accentColor: isValidHexColor(profile.accentColor) ? profile.accentColor : '#FF5C00',
    isDemo: Boolean(profile.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'portfolio_public', 'profile'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'portfolio_public/profile');
  }
}

export async function saveWidgetSettingsToCloud(settings: WidgetSettings): Promise<void> {
  const payload = {
    personalInfo: Boolean(settings.personalInfo),
    education: Boolean(settings.education),
    achievements: Boolean(settings.achievements),
    projects: Boolean(settings.projects),
    cv: Boolean(settings.cv),
    moments: Boolean(settings.moments),
    dreams_goals: Boolean(settings.dreams_goals),
    favorite_movies: Boolean(settings.favorite_movies),
    favorite_animes: Boolean(settings.favorite_animes),
    favorite_colors: Boolean(settings.favorite_colors),
    favorite_dramas: Boolean(settings.favorite_dramas),
    favorite_foods: Boolean(settings.favorite_foods),
    travel_history: Boolean(settings.travel_history),
    favorite_persons: Boolean(settings.favorite_persons),
    loving_person: Boolean(settings.loving_person),
    people_who_know_me: Boolean(settings.people_who_know_me),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'portfolio_public', 'widget_settings'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'portfolio_public/widget_settings');
  }
}

export async function upsertEducationEntry(entry: EducationEntry, isNew: boolean): Promise<string> {
  const id = isNew ? generateDocId('edu') : entry.id;
  const path = `education/${id}`;
  const basePayload = {
    examName: sanitizeText(entry.examName, 120),
    board: sanitizeText(entry.board, 120),
    year: sanitizeText(entry.year, 20),
    gpa: sanitizeText(entry.gpa, 30),
    institution: sanitizeText(entry.institution, 180),
    group: sanitizeText(entry.group, 100),
    order: Number.isFinite(entry.order) ? entry.order : 1,
    isVisible: Boolean(entry.isVisible),
    isDemo: Boolean(entry.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew || !entry.createdAt) {
      await setDoc(doc(db, 'education', id), { ...basePayload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'education', id), basePayload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertAchievementEntry(entry: AchievementEntry, isNew: boolean): Promise<string> {
  const id = isNew ? generateDocId('ach') : entry.id;
  const path = `achievements/${id}`;
  const basePayload = {
    title: sanitizeText(entry.title, 150),
    description: sanitizeText(entry.description, 1000),
    issuer: sanitizeText(entry.issuer, 150),
    year: sanitizeText(entry.year, 20),
    imageUrl: sanitizeSafeUrl(entry.imageUrl).slice(0, 1000),
    storagePath: sanitizeText(entry.storagePath, 300),
    order: Number.isFinite(entry.order) ? entry.order : 1,
    isVisible: Boolean(entry.isVisible),
    isDemo: Boolean(entry.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew || !entry.createdAt) {
      await setDoc(doc(db, 'achievements', id), { ...basePayload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'achievements', id), basePayload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertProjectEntry(entry: ProjectEntry, isNew: boolean): Promise<string> {
  const id = isNew ? generateDocId('proj') : entry.id;
  const path = `projects/${id}`;
  const basePayload = {
    title: sanitizeText(entry.title, 150),
    description: sanitizeText(entry.description, 1500),
    category: (['photos', 'videos', 'others'].includes(entry.category) ? entry.category : 'others') as ProjectEntry['category'],
    mediaUrl: sanitizeSafeUrl(entry.mediaUrl).slice(0, 1000),
    thumbnailUrl: sanitizeSafeUrl(entry.thumbnailUrl).slice(0, 1000),
    storagePath: sanitizeText(entry.storagePath, 300),
    externalLink: sanitizeSafeUrl(entry.externalLink).slice(0, 500),
    year: sanitizeText(entry.year, 20),
    order: Number.isFinite(entry.order) ? entry.order : 1,
    isVisible: Boolean(entry.isVisible),
    isDemo: Boolean(entry.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew || !entry.createdAt) {
      await setDoc(doc(db, 'projects', id), { ...basePayload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'projects', id), basePayload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertMomentEntry(entry: MomentEntry, isNew: boolean): Promise<string> {
  const id = isNew ? generateDocId('mom') : entry.id;
  const path = `moments/${id}`;
  const basePayload = {
    title: sanitizeText(entry.title, 150),
    caption: sanitizeText(entry.caption, 600),
    dateLabel: sanitizeText(entry.dateLabel, 60),
    location: sanitizeText(entry.location, 120),
    imageUrl: sanitizeSafeUrl(entry.imageUrl).slice(0, 1000),
    storagePath: sanitizeText(entry.storagePath, 300),
    order: Number.isFinite(entry.order) ? entry.order : 1,
    isVisible: Boolean(entry.isVisible),
    isDemo: Boolean(entry.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew || !entry.createdAt) {
      await setDoc(doc(db, 'moments', id), { ...basePayload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'moments', id), basePayload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertLifestyleEntry(entry: LifestyleEntry, isNew: boolean): Promise<string> {
  const id = isNew ? generateDocId('life') : entry.id;
  const path = `lifestyle_items/${id}`;
  const basePayload = {
    widgetKey: entry.widgetKey,
    title: sanitizeText(entry.title, 150),
    subtitle: sanitizeText(entry.subtitle, 150),
    description: sanitizeText(entry.description, 1000),
    imageUrl: sanitizeSafeUrl(entry.imageUrl).slice(0, 1000),
    storagePath: sanitizeText(entry.storagePath, 300),
    colorHex: sanitizeText(entry.colorHex, 20),
    order: Number.isFinite(entry.order) ? entry.order : 1,
    isVisible: Boolean(entry.isVisible),
    isDemo: Boolean(entry.isDemo),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew || !entry.createdAt) {
      await setDoc(doc(db, 'lifestyle_items', id), { ...basePayload, createdAt: serverTimestamp() });
    } else {
      await updateDoc(doc(db, 'lifestyle_items', id), basePayload);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePortfolioItem(
  colName: 'education' | 'achievements' | 'projects' | 'moments' | 'lifestyle_items',
  id: string,
  storagePath?: string
): Promise<void> {
  try {
    await deleteDoc(doc(db, colName, id));
    if (storagePath) {
      await deleteStorageAsset(storagePath);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${id}`);
  }
}

export async function submitPublicMessage(input: {
  name: string;
  contact: string;
  message: string;
}): Promise<string> {
  const id = generateDocId('msg');
  const payload = {
    name: sanitizeText(input.name, FIELD_LIMITS.messageName.max),
    contact: sanitizeText(input.contact, FIELD_LIMITS.messageContact.max),
    message: sanitizeText(input.message, FIELD_LIMITS.messageBody.max),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'messages', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `messages/${id}`);
  }
}

export async function submitPublicAppointment(input: {
  name: string;
  contact: string;
  date: string;
  time: string;
  subject: string;
}): Promise<string> {
  const id = generateDocId('apt');
  const payload = {
    name: sanitizeText(input.name, FIELD_LIMITS.messageName.max),
    contact: sanitizeText(input.contact, FIELD_LIMITS.messageContact.max),
    date: sanitizeText(input.date, 10),
    time: sanitizeText(input.time, FIELD_LIMITS.appointmentTime.max),
    subject: sanitizeText(input.subject, FIELD_LIMITS.appointmentSubject.max),
    status: 'pending' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'appointments', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `appointments/${id}`);
  }
}

export async function fetchAdminMessages(): Promise<ContactMessage[]> {
  try {
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as ContactMessage), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'messages');
  }
}

export async function updateMessageStatus(id: string, status: MessageStatus): Promise<void> {
  try {
    await updateDoc(doc(db, 'messages', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `messages/${id}`);
  }
}

export async function deleteAdminMessage(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
  }
}

export async function fetchAdminAppointments(): Promise<AppointmentRequest[]> {
  try {
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as AppointmentRequest), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'appointments');
  }
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus): Promise<void> {
  try {
    await updateDoc(doc(db, 'appointments', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `appointments/${id}`);
  }
}

export async function deleteAdminAppointment(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'appointments', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `appointments/${id}`);
  }
}

export async function uploadPortfolioMedia(
  file: File,
  folder: 'images' | 'certificates' | 'projects' | 'moments' | 'lifestyle' | 'cv',
  kind: 'image' | 'video' | 'pdf',
  previousStoragePath?: string
): Promise<{ url: string; storagePath: string; compressionInfo?: string }> {
  const check = validateUploadFile(file, kind);
  if (!check.valid) {
    throw new Error(check.error || 'Invalid file.');
  }

  let uploadBlob: Blob = file;
  let finalName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60);
  let compressionInfo: string | undefined;

  if (kind === 'image') {
    const compressed = await compressImageWithCanvas(file, {
      maxWidth: folder === 'images' ? 900 : 1400,
      maxHeight: folder === 'images' ? 900 : 1400,
      quality: 0.82,
    });
    uploadBlob = compressed.blob;
    finalName = compressed.fileName;
    const savedPct = Math.max(
      0,
      Math.round((1 - compressed.compressedSize / Math.max(1, compressed.originalSize)) * 100)
    );
    compressionInfo = `Compressed ${Math.round(compressed.originalSize / 1024)}KB → ${Math.round(compressed.compressedSize / 1024)}KB (-${savedPct}%)`;
  }

  const storagePath = `portfolio/${folder}/${Date.now()}_${finalName}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, uploadBlob, {
    contentType: kind === 'image' ? 'image/webp' : file.type,
  });
  const url = await getDownloadURL(storageRef);

  if (previousStoragePath && previousStoragePath !== storagePath) {
    await deleteStorageAsset(previousStoragePath);
  }

  return { url, storagePath, compressionInfo };
}

export async function deleteStorageAsset(storagePath: string): Promise<void> {
  if (!storagePath || !storagePath.startsWith('portfolio/')) return;
  try {
    await deleteObject(ref(storage, storagePath));
  } catch {
    // Ignore already-deleted or external URLs
  }
}

export async function seedDemoDataToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'portfolio_public', 'profile'), {
      ...DEMO_PROFILE,
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'portfolio_public', 'widget_settings'), {
      ...DEMO_WIDGET_SETTINGS,
      updatedAt: serverTimestamp(),
    });

    for (const edu of DEMO_EDUCATION) {
      batch.set(doc(db, 'education', edu.id), {
        ...edu,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const ach of DEMO_ACHIEVEMENTS) {
      batch.set(doc(db, 'achievements', ach.id), {
        ...ach,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const proj of DEMO_PROJECTS) {
      batch.set(doc(db, 'projects', proj.id), {
        ...proj,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const mom of DEMO_MOMENTS) {
      batch.set(doc(db, 'moments', mom.id), {
        ...mom,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const life of DEMO_LIFESTYLE_ITEMS) {
      batch.set(doc(db, 'lifestyle_items', life.id), {
        ...life,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'demo_seed_batch');
  }
}

export async function clearDemoEntriesFromFirestore(bundle: PublicPortfolioBundle): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const item of bundle.education.filter((i) => i.isDemo)) {
      batch.delete(doc(db, 'education', item.id));
    }
    for (const item of bundle.achievements.filter((i) => i.isDemo)) {
      batch.delete(doc(db, 'achievements', item.id));
    }
    for (const item of bundle.projects.filter((i) => i.isDemo)) {
      batch.delete(doc(db, 'projects', item.id));
    }
    for (const item of bundle.moments.filter((i) => i.isDemo)) {
      batch.delete(doc(db, 'moments', item.id));
    }
    for (const item of bundle.lifestyleItems.filter((i) => i.isDemo)) {
      batch.delete(doc(db, 'lifestyle_items', item.id));
    }
    batch.set(doc(db, 'portfolio_public', 'profile'), {
      ...bundle.profile,
      isDemo: false,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'clear_demo_batch');
  }
}

export function buildJsonBackup(bundle: PublicPortfolioBundle): string {
  const payload: PortfolioBackupPayload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    profile: bundle.profile,
    widgetSettings: bundle.widgetSettings,
    education: bundle.education,
    achievements: bundle.achievements,
    projects: bundle.projects,
    moments: bundle.moments,
    lifestyleItems: bundle.lifestyleItems,
  };
  return JSON.stringify(payload, null, 2);
}

export function validateBackupJson(rawText: string): PortfolioBackupPayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('Invalid JSON file.');
  }
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Backup root must be a JSON object.');
  }
  const obj = parsed as Partial<PortfolioBackupPayload>;
  if (obj.schemaVersion !== 1) {
    throw new Error('Unsupported backup schemaVersion (expected 1).');
  }
  if (!obj.profile || typeof obj.profile.fullName !== 'string' || typeof obj.profile.brandName !== 'string') {
    throw new Error('Backup missing valid profile object.');
  }
  if (!obj.widgetSettings || typeof obj.widgetSettings.personalInfo !== 'boolean') {
    throw new Error('Backup missing valid widgetSettings.');
  }
  if (
    !Array.isArray(obj.education) ||
    !Array.isArray(obj.achievements) ||
    !Array.isArray(obj.projects) ||
    !Array.isArray(obj.moments) ||
    !Array.isArray(obj.lifestyleItems)
  ) {
    throw new Error('Backup collections must be valid arrays.');
  }
  return obj as PortfolioBackupPayload;
}

export async function restoreBackupToFirestore(backup: PortfolioBackupPayload): Promise<void> {
  await saveProfileToCloud({ ...backup.profile, isDemo: false });
  await saveWidgetSettingsToCloud(backup.widgetSettings);

  const batch = writeBatch(db);
  for (const edu of backup.education.slice(0, 50)) {
    const id = (edu.id || generateDocId('edu')).replace(/[^a-zA-Z0-9_-]/g, '_');
    batch.set(doc(db, 'education', id), {
      ...edu,
      id,
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const ach of backup.achievements.slice(0, 50)) {
    const id = (ach.id || generateDocId('ach')).replace(/[^a-zA-Z0-9_-]/g, '_');
    batch.set(doc(db, 'achievements', id), {
      ...ach,
      id,
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const proj of backup.projects.slice(0, 50)) {
    const id = (proj.id || generateDocId('proj')).replace(/[^a-zA-Z0-9_-]/g, '_');
    batch.set(doc(db, 'projects', id), {
      ...proj,
      id,
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const mom of backup.moments.slice(0, 50)) {
    const id = (mom.id || generateDocId('mom')).replace(/[^a-zA-Z0-9_-]/g, '_');
    batch.set(doc(db, 'moments', id), {
      ...mom,
      id,
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const life of backup.lifestyleItems.slice(0, 80)) {
    const id = (life.id || generateDocId('life')).replace(/[^a-zA-Z0-9_-]/g, '_');
    batch.set(doc(db, 'lifestyle_items', id), {
      ...life,
      id,
      isDemo: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  await batch.commit();
}
