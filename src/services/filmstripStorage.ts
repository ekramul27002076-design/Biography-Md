import { compressImageWithCanvas } from '../lib/imageCompression';
import {
  MAX_FILMSTRIP_PHOTOS,
  type FilmstripPhoto,
  type Language,
} from '../types/portfolio';

export const FILMSTRIP_STORAGE_KEY = 'ekramul_top_filmstrip_v1';
export const FILMSTRIP_VISIBLE_KEY = 'ekramul_top_filmstrip_visible_v1';

export const DEMO_FILMSTRIP_PHOTOS: FilmstripPhoto[] = [
  {
    id: 'demo_film_01',
    title: 'Botanical Lab Microscopy',
    titleBn: 'উদ্ভিদবিজ্ঞান ল্যাব মাইক্রোস্কোপি',
    caption: 'Preparing fresh botanical tissue sections for cellular observation.',
    captionBn: 'কোষীয় পর্যবেক্ষণের জন্য তাজা উদ্ভিদ টিস্যুর প্রস্থচ্ছেদ প্রস্তুতি।',
    imageUrl: '/src/assets/images/moment_campus_research_1797109069732.jpg',
    order: 0,
    isDemo: true,
  },
  {
    id: 'demo_film_02',
    title: 'Mitosis Metaphase Plate',
    titleBn: 'মাইটোসিস মেটাফেজ দশা',
    caption: 'Chromosome alignment along the equatorial plate in onion root tip.',
    captionBn: 'পেঁয়াজের মূল ডগায় বিষুবীয় অঞ্চলে ক্রোমোজোমের বিন্যাস।',
    imageUrl: '/src/assets/filmstrip/cell_mitosis_plate.svg',
    order: 1,
    isDemo: true,
  },
  {
    id: 'demo_film_03',
    title: 'Microscopy Specimen Atlas',
    titleBn: 'মাইক্রোস্কোপি নমুনা অ্যাটলাস',
    caption: 'Documented slide archive from undergraduate botany practicals.',
    captionBn: 'স্নাতক পর্যায়ের উদ্ভিদবিজ্ঞান প্র্যাকটিক্যালের সংরক্ষিত স্লাইড।',
    imageUrl: '/src/assets/images/project_microscopy_atlas_1797109068208.jpg',
    order: 2,
    isDemo: true,
  },
  {
    id: 'demo_film_04',
    title: 'Stomata & Guard Cells',
    titleBn: 'পত্ররন্ধ্র ও রক্ষীকোষ',
    caption: 'Foliar epidermal stomatal complex regulating plant gas exchange.',
    captionBn: 'উদ্ভিদের গ্যাসীয় বিনিময় নিয়ন্ত্রণকারী পত্ররন্ধ্র ও রক্ষীকোষ।',
    imageUrl: '/src/assets/filmstrip/stoma_guard_cells.svg',
    order: 3,
    isDemo: true,
  },
  {
    id: 'demo_film_05',
    title: 'Herbarium Flora Archive',
    titleBn: 'হার্বেরিয়াম উদ্ভিদ সংগ্রহশালা',
    caption: 'Pressed angiosperm specimens catalogued with taxonomic taxonomy notes.',
    captionBn: 'শ্রেণিবিন্যাস নোটসহ সংরক্ষিত আবৃতবীজী উদ্ভিদের শুষ্ক নমুনা।',
    imageUrl: '/src/assets/images/project_botanical_herbarium_1797109070191.jpg',
    order: 4,
    isDemo: true,
  },
  {
    id: 'demo_film_06',
    title: 'Plant Genomic Helix',
    titleBn: 'উদ্ভিদ জিনোমিক হেলিক্স',
    caption: 'Base-pair complementation model of chloroplastic & nuclear DNA.',
    captionBn: 'ক্লোরোপ্লাস্ট ও নিউক্লীয় ডিএনএ-র বেস-পেয়ার গঠন মডেল।',
    imageUrl: '/src/assets/filmstrip/dna_helix_botany.svg',
    order: 5,
    isDemo: true,
  },
  {
    id: 'demo_film_07',
    title: 'Chloroplast Thylakoid Grana',
    titleBn: 'ক্লোরোপ্লাস্ট থাইলাকয়েড গ্রানা',
    caption: 'Ultrastructure of photosynthetic membranes and stroma lamellae.',
    captionBn: 'সালোকসংশ্লেষণকারী ঝিল্লি ও স্ট্রোমা ল্যামেলির সূক্ষ্ম গঠন।',
    imageUrl: '/src/assets/filmstrip/chloroplast_thylakoid.svg',
    order: 6,
    isDemo: true,
  },
  {
    id: 'demo_film_08',
    title: 'Highland Field Expedition',
    titleBn: 'পাহাড়ি ফিল্ড এক্সপিডিশন',
    caption: 'Ecological biodiversity survey across misty eastern hills.',
    captionBn: 'কুয়াশাচ্ছন্ন পূর্বাঞ্চলীয় পাহাড়ে উদ্ভিদ জীববৈচিত্র্য জরিপ।',
    imageUrl: '/src/assets/images/lifestyle_travel_hills_1797109069270.jpg',
    order: 7,
    isDemo: true,
  },
  {
    id: 'demo_film_09',
    title: 'Dicot Vascular Bundle (T.S.)',
    titleBn: 'দ্বিবীজপত্রী কাণ্ডের ভাস্কুলার বান্ডল',
    caption: 'Radial arrangement of xylem, phloem, and cambium ring in stem.',
    captionBn: 'উদ্ভিদের কাণ্ডে জাইলেম, ফ্লোয়েম ও ক্যাম্বিয়াম বলয়ের বিন্যাস।',
    imageUrl: '/src/assets/filmstrip/xylem_phloem_cross.svg',
    order: 8,
    isDemo: true,
  },
  {
    id: 'demo_film_10',
    title: 'Sundarbans Mangrove Roots',
    titleBn: 'সুন্দরবনের ম্যানগ্রোভ শ্বাসমূল',
    caption: 'Pneumatophores adapted to saline tidal mudflats of Bengal.',
    captionBn: 'লবণাক্ত জোয়ার-ভাটা অঞ্চলে অভিযোজিত সুন্দরবনের শ্বাসমূল।',
    imageUrl: '/src/assets/filmstrip/sundarbans_mangrove.svg',
    order: 9,
    isDemo: true,
  },
  {
    id: 'demo_film_11',
    title: 'Pollen Exine Morphology',
    titleBn: 'পরাগরেণুর বহিঃত্বক গঠন',
    caption: 'Echinate pollen grain surface architecture for palynology study.',
    captionBn: 'প্যালিনোলজি গবেষণার জন্য পরাগরেণুর কণ্টকিত বহিঃত্বক।',
    imageUrl: '/src/assets/filmstrip/pollen_grain_sem.svg',
    order: 10,
    isDemo: true,
  },
  {
    id: 'demo_film_12',
    title: 'Bogura Wetland Field Notes',
    titleBn: 'বগুড়া জলাভূমি ফিল্ড স্কেচ',
    caption: 'Botanical field illustrations from northern riverine ecosystems.',
    captionBn: 'উত্তরাঞ্চলের নদীবিধৌত জলাভূমির উদ্ভিদ স্কেচ ও পর্যবেক্ষণ।',
    imageUrl: '/src/assets/filmstrip/bogura_field_sketch.svg',
    order: 11,
    isDemo: true,
  },
];

export function localizeFilmstripPhoto(
  photo: FilmstripPhoto,
  lang: Language
): { title: string; caption: string } {
  if (lang === 'bn') {
    return {
      title: photo.titleBn?.trim() || photo.title,
      caption: photo.captionBn?.trim() || photo.caption,
    };
  }
  return {
    title: photo.title,
    caption: photo.caption,
  };
}

export function loadFilmstripPhotos(): FilmstripPhoto[] {
  try {
    const raw = localStorage.getItem(FILMSTRIP_STORAGE_KEY);
    if (!raw) {
      return DEMO_FILMSTRIP_PHOTOS;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return DEMO_FILMSTRIP_PHOTOS;
    }
    const valid = parsed
      .filter(
        (item): item is FilmstripPhoto =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as FilmstripPhoto).id === 'string' &&
          typeof (item as FilmstripPhoto).imageUrl === 'string' &&
          (item as FilmstripPhoto).imageUrl.trim().length > 0
      )
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .slice(0, MAX_FILMSTRIP_PHOTOS)
      .map((item, idx) => ({
        id: item.id,
        title: typeof item.title === 'string' ? item.title : `Frame ${idx + 1}`,
        titleBn: typeof item.titleBn === 'string' ? item.titleBn : undefined,
        caption: typeof item.caption === 'string' ? item.caption : '',
        captionBn: typeof item.captionBn === 'string' ? item.captionBn : undefined,
        imageUrl: item.imageUrl,
        order: idx,
        isDemo: Boolean(item.isDemo),
      }));

    return valid;
  } catch {
    return DEMO_FILMSTRIP_PHOTOS;
  }
}

export function saveFilmstripPhotos(items: FilmstripPhoto[]): FilmstripPhoto[] {
  const normalized = items
    .slice(0, MAX_FILMSTRIP_PHOTOS)
    .map((item, index) => ({ ...item, order: index }));
  try {
    localStorage.setItem(FILMSTRIP_STORAGE_KEY, JSON.stringify(normalized));
  } catch (err) {
    if (err instanceof DOMException && err.name === 'QuotaExceededError') {
      throw new Error(
        'Browser storage quota reached. Try removing an older photo or uploading a smaller image.'
      );
    }
    throw new Error('Unable to save filmstrip photos to localStorage.');
  }
  return normalized;
}

export function loadFilmstripVisibility(): boolean {
  try {
    const raw = localStorage.getItem(FILMSTRIP_VISIBLE_KEY);
    if (raw === null) return true;
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function saveFilmstripVisibility(visible: boolean): void {
  try {
    localStorage.setItem(FILMSTRIP_VISIBLE_KEY, visible ? 'true' : 'false');
  } catch {
    // ignore
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to encode compressed image.'));
    reader.readAsDataURL(blob);
  });
}

export async function compressFilmstripImageToDataUrl(
  file: File
): Promise<{ dataUrl: string; compressionInfo: string }> {
  let result = await compressImageWithCanvas(file, {
    maxWidth: 960,
    maxHeight: 720,
    quality: 0.78,
  });

  if (result.compressedSize > 220 * 1024) {
    result = await compressImageWithCanvas(file, {
      maxWidth: 720,
      maxHeight: 540,
      quality: 0.65,
    });
  }

  const dataUrl = await blobToDataUrl(result.blob);
  const originalKb = Math.max(1, Math.round(result.originalSize / 1024));
  const finalKb = Math.max(1, Math.round(result.compressedSize / 1024));

  return {
    dataUrl,
    compressionInfo: `${originalKb}KB → ${finalKb}KB (${result.width}×${result.height})`,
  };
}
