export type Language = 'en' | 'bn';

export type ThemePreset = 'thunder-orange' | 'ember-dark' | 'warm-ivory' | 'solar-slate';

export type ProjectCategory = 'photos' | 'videos' | 'others';

export type LifestyleWidgetKey =
  | 'dreams_goals'
  | 'favorite_movies'
  | 'favorite_animes'
  | 'favorite_colors'
  | 'favorite_dramas'
  | 'favorite_foods'
  | 'travel_history'
  | 'favorite_persons'
  | 'loving_person'
  | 'people_who_know_me';

export type MainWidgetKey =
  | 'personalInfo'
  | 'education'
  | 'achievements'
  | 'projects'
  | 'cv'
  | 'moments';

export type AnyWidgetKey = MainWidgetKey | LifestyleWidgetKey;

export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface PortfolioProfile {
  brandName: string;
  fullName: string;
  nickname: string;
  sex: 'Male' | 'Female' | 'Other';
  tagline: string;
  shortBio: string;
  statuses: string[];
  activeStatusIndex: number;
  profilePhotoUrl: string;
  profilePhotoPath: string;
  fatherName: string;
  motherName: string;
  birthday: string;
  siblings: string;
  bloodGroup: string;
  presentAddress: string;
  permanentAddress: string;
  phone: string;
  whatsapp: string;
  publicEmail: string;
  facebookUrl: string;
  instagramUrl: string;
  cvUrl: string;
  cvStoragePath: string;
  cvFileName: string;
  appointmentEnabled: boolean;
  appointmentSlotNote: string;
  themePreset: ThemePreset;
  accentColor: string;
  isDemo: boolean;
  updatedAt?: unknown;
}

export interface WidgetSettings {
  personalInfo: boolean;
  education: boolean;
  achievements: boolean;
  projects: boolean;
  cv: boolean;
  moments: boolean;
  dreams_goals: boolean;
  favorite_movies: boolean;
  favorite_animes: boolean;
  favorite_colors: boolean;
  favorite_dramas: boolean;
  favorite_foods: boolean;
  travel_history: boolean;
  favorite_persons: boolean;
  loving_person: boolean;
  people_who_know_me: boolean;
  updatedAt?: unknown;
}

export interface EducationEntry {
  id: string;
  examName: string;
  board: string;
  year: string;
  gpa: string;
  institution: string;
  group: string;
  order: number;
  isVisible: boolean;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AchievementEntry {
  id: string;
  title: string;
  description: string;
  issuer: string;
  year: string;
  imageUrl: string;
  storagePath: string;
  order: number;
  isVisible: boolean;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  mediaUrl: string;
  thumbnailUrl: string;
  storagePath: string;
  externalLink: string;
  year: string;
  order: number;
  isVisible: boolean;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface MomentEntry {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  location: string;
  imageUrl: string;
  storagePath: string;
  order: number;
  isVisible: boolean;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LifestyleEntry {
  id: string;
  widgetKey: LifestyleWidgetKey;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  storagePath: string;
  colorHex: string;
  order: number;
  isVisible: boolean;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessage {
  id: string;
  name: string;
  contact: string;
  message: string;
  status: MessageStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AppointmentRequest {
  id: string;
  name: string;
  contact: string;
  date: string;
  time: string;
  subject: string;
  status: AppointmentStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PortfolioBackupPayload {
  schemaVersion: number;
  exportedAt: string;
  profile: PortfolioProfile;
  widgetSettings: WidgetSettings;
  education: EducationEntry[];
  achievements: AchievementEntry[];
  projects: ProjectEntry[];
  moments: MomentEntry[];
  lifestyleItems: LifestyleEntry[];
}

export const FIELD_LIMITS = {
  brandName: { min: 2, max: 80 },
  fullName: { min: 2, max: 100 },
  nickname: { max: 50 },
  tagline: { max: 160 },
  shortBio: { max: 600 },
  statusItem: { max: 60 },
  maxStatuses: 5,
  title: { min: 1, max: 150 },
  description: { max: 1000 },
  projectDescription: { max: 1500 },
  messageName: { min: 2, max: 100 },
  messageContact: { min: 3, max: 150 },
  messageBody: { min: 3, max: 2000 },
  appointmentSubject: { min: 2, max: 200 },
  appointmentTime: { min: 2, max: 30 },
  url: { max: 1000 },
  externalLink: { max: 500 },
} as const;

export interface FilmstripPhoto {
  id: string;
  title: string;
  titleBn?: string;
  caption: string;
  captionBn?: string;
  imageUrl: string;
  order: number;
  isDemo?: boolean;
}

export const MAX_FILMSTRIP_PHOTOS = 12;

