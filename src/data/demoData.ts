import type { PublicPortfolioBundle } from '../services/portfolioService';
import type {
  AchievementEntry,
  EducationEntry,
  Language,
  LifestyleEntry,
  MomentEntry,
  PortfolioProfile,
  ProjectEntry,
  WidgetSettings,
} from '../types/portfolio';

export const DEMO_PROFILE: PortfolioProfile = {
  brandName: 'biology MD Ekramul Islam',
  fullName: 'MD Ekramul Islam',
  nickname: 'Ekramul',
  sex: 'Male',
  tagline: 'Biology Researcher · Molecular Botany & Academic Explorer',
  shortBio:
    'Focused on plant cellular anatomy, botanical taxonomy, and biological science communication. Blending laboratory microscopy with clean digital documentation to make life sciences accessible.',
  statuses: [
    'Researching Plant Vascular Anatomy',
    'Open to Academic Collaborations',
    'Preparing Herbarium Field Notes',
  ],
  activeStatusIndex: 0,
  profilePhotoUrl: '',
  profilePhotoPath: '',
  fatherName: 'Md. Rafiqul Islam',
  motherName: 'Mrs. Amena Begum',
  birthday: '12 October 2002',
  siblings: '1 Younger Sister, 1 Younger Brother',
  bloodGroup: 'O+',
  presentAddress: 'Science Faculty Road, Dhaka 1205, Bangladesh',
  permanentAddress: 'Green Para, Bogura Sadar, Bogura 5800, Bangladesh',
  phone: '+880 1700-000000',
  whatsapp: '8801700000000',
  publicEmail: 'contact@ekramul-bio.example',
  facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://instagram.com',
  cvUrl: '',
  cvStoragePath: '',
  cvFileName: 'MD_Ekramul_Islam_CV.pdf',
  appointmentEnabled: true,
  appointmentSlotNote: 'Available Sun–Thu, 4:00 PM – 8:00 PM (BST)',
  themePreset: 'thunder-orange',
  accentColor: '#FF5C00',
  isDemo: true,
};

export const DEMO_PROFILE_BN: Partial<PortfolioProfile> = {
  fullName: 'মোঃ একরামুল ইসলাম',
  nickname: 'একরামুল',
  tagline: 'জীববিজ্ঞান গবেষক · মলিকুলার বোটানি ও একাডেমিক অভিযাত্রী',
  shortBio:
    'উদ্ভিদ কোষীয় গঠন, বোটানিক্যাল শ্রেণিবিন্যাস ও জীববিজ্ঞান সহজবোধ্যভাবে উপস্থাপনে নিবেদিত। ল্যাবরেটরি মাইক্রোস্কোপি ও ডিজিটাল নথিপত্রের সমন্বয়ে জীববিজ্ঞানকে সবার কাছে পৌঁছে দেওয়াই লক্ষ্য।',
  statuses: [
    'উদ্ভিদের ভাস্কুলার অ্যানাটমি নিয়ে গবেষণা চলছে',
    'একাডেমিক সহযোগিতার জন্য উন্মুক্ত',
    'হার্বেরিয়াম ফিল্ড নোটস প্রস্তুত করছি',
  ],
  fatherName: 'মোঃ রফিকুল ইসলাম',
  motherName: 'মোছাঃ আমেনা বেগম',
  birthday: '১২ অক্টোবর ২০০২',
  siblings: '১ ছোট বোন, ১ ছোট ভাই',
  presentAddress: 'সায়েন্স ফ্যাকাল্টি রোড, ঢাকা ১২০৫, বাংলাদেশ',
  permanentAddress: 'গ্রিন পাড়া, বগুড়া সদর, বগুড়া ৫৮০০, বাংলাদেশ',
  appointmentSlotNote: 'রবি–বৃহঃ, বিকেল ৪:০০ – রাত ৮:০০ (বাংলাদেশ সময়)',
};

export const DEMO_WIDGET_SETTINGS: WidgetSettings = {
  personalInfo: true,
  education: true,
  achievements: true,
  projects: true,
  cv: true,
  moments: true,
  dreams_goals: true,
  favorite_movies: true,
  favorite_animes: true,
  favorite_colors: true,
  favorite_dramas: true,
  favorite_foods: true,
  travel_history: true,
  favorite_persons: true,
  loving_person: true,
  people_who_know_me: true,
};

export const DEMO_EDUCATION: EducationEntry[] = [
  {
    id: 'demo_edu_1',
    examName: 'B.Sc. (Hons) in Botany / Biological Sciences',
    board: 'National / Public University',
    year: '2025 (Ongoing)',
    gpa: 'CGPA 3.88 / 4.00',
    institution: 'Department of Botany, Dhaka',
    group: 'Biological Sciences',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_edu_2',
    examName: 'Higher Secondary Certificate (HSC)',
    board: 'Rajshahi Board',
    year: '2021',
    gpa: 'GPA 5.00 / 5.00',
    institution: 'Government Azizul Haque College, Bogura',
    group: 'Science',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_edu_3',
    examName: 'Secondary School Certificate (SSC)',
    board: 'Rajshahi Board',
    year: '2019',
    gpa: 'GPA 5.00 / 5.00',
    institution: 'Bogura Zilla School',
    group: 'Science',
    order: 3,
    isVisible: true,
    isDemo: true,
  },
];

const DEMO_EDUCATION_BN: Record<string, Partial<EducationEntry>> = {
  demo_edu_1: {
    examName: 'বি.এসসি. (অনার্স) — উদ্ভিদবিজ্ঞান / জীববিজ্ঞান',
    board: 'পাবলিক বিশ্ববিদ্যালয়',
    year: '২০২৫ (চলমান)',
    gpa: 'CGPA ৩.৮৮ / ৪.০০',
    institution: 'উদ্ভিদবিজ্ঞান বিভাগ, ঢাকা',
    group: 'জীববিজ্ঞান অনুষদ',
  },
  demo_edu_2: {
    examName: 'উচ্চ মাধ্যমিক সার্টিফিকেট (HSC)',
    board: 'রাজশাহী বোর্ড',
    year: '২০২১',
    gpa: 'GPA ৫.০০ / ৫.০০',
    institution: 'সরকারি আজিজুল হক কলেজ, বগুড়া',
    group: 'বিজ্ঞান',
  },
  demo_edu_3: {
    examName: 'মাধ্যমিক স্কুল সার্টিফিকেট (SSC)',
    board: 'রাজশাহী বোর্ড',
    year: '২০১৯',
    gpa: 'GPA ৫.০০ / ৫.০০',
    institution: 'বগুড়া জিলা স্কুল',
    group: 'বিজ্ঞান',
  },
};

export const DEMO_ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'demo_ach_1',
    title: 'National Biology Olympiad — Regional Merit',
    description:
      'Recognized for excellence in cellular physiology, genetics problem solving, and botanical specimen identification at the regional science round.',
    issuer: 'Bangladesh Biology Olympiad Committee',
    year: '2023',
    imageUrl: '/src/assets/images/project_microscopy_atlas_1797109068208.jpg',
    storagePath: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_ach_2',
    title: 'Botanical Herbarium Preservation Distinction',
    description:
      'Awarded top practical laboratory evaluation for assembling a 40-species annotated vascular plant taxonomy archive.',
    issuer: 'Departmental Botany Symposium',
    year: '2024',
    imageUrl: '/src/assets/images/project_botanical_herbarium_1797109070191.jpg',
    storagePath: '',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
];

const DEMO_ACHIEVEMENTS_BN: Record<string, Partial<AchievementEntry>> = {
  demo_ach_1: {
    title: 'জাতীয় জীববিজ্ঞান অলিম্পিয়াড — আঞ্চলিক মেধা সম্মাননা',
    description:
      'কোষীয় শারীরতত্ত্ব, জেনেটিক্স সমস্যা সমাধান এবং উদ্ভিদ নমুনা শনাক্তকরণে আঞ্চলিক পর্বে বিশেষ কৃতিত্বের জন্য সম্মানিত।',
    issuer: 'বাংলাদেশ জীববিজ্ঞান অলিম্পিয়াড কমিটি',
    year: '২০২৩',
  },
  demo_ach_2: {
    title: 'বোটানিক্যাল হার্বেরিয়াম সংরক্ষণ বিশেষ সম্মাননা',
    description:
      '৪০টি প্রজাতির ভাস্কুলার উদ্ভিদের টীকাযুক্ত শ্রেণিবিন্যাস সংগ্রহশালা তৈরির জন্য সেরা ব্যবহারিক ল্যাবরেটরি মূল্যায়ন অর্জন।',
    issuer: 'বিভাগীয় উদ্ভিদবিজ্ঞান সিম্পোজিয়াম',
    year: '২০২৪',
  },
};

export const DEMO_PROJECTS: ProjectEntry[] = [
  {
    id: 'demo_proj_1',
    title: 'Vascular Plant Tissue Microscopy Atlas',
    description:
      'High-magnification brightfield staining study documenting xylem and phloem bundle organization across dicot stems for undergraduate lab reference.',
    category: 'photos',
    mediaUrl: '/src/assets/images/project_microscopy_atlas_1797109068208.jpg',
    thumbnailUrl: '/src/assets/images/project_microscopy_atlas_1797109068208.jpg',
    storagePath: '',
    externalLink: 'https://scholar.google.com',
    year: '2025',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_proj_2',
    title: 'Pressed Fern Herbarium Digitization',
    description:
      'Curated digital catalog of Polypodiaceae and Aspleniaceae specimens collected during field excursions with full taxonomic metadata.',
    category: 'photos',
    mediaUrl: '/src/assets/images/project_botanical_herbarium_1797109070191.jpg',
    thumbnailUrl: '/src/assets/images/project_botanical_herbarium_1797109070191.jpg',
    storagePath: '',
    externalLink: 'https://www.gbif.org',
    year: '2024',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_proj_3',
    title: 'Chloroplast Streaming & Slide Prep Guide',
    description:
      'Short instructional laboratory walkthrough covering wet-mount slide preparation and focal illumination techniques for live plant cells.',
    category: 'videos',
    mediaUrl: '',
    thumbnailUrl: '/src/assets/images/moment_campus_research_1797109069732.jpg',
    storagePath: '',
    externalLink: 'https://www.youtube.com',
    year: '2024',
    order: 3,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_proj_4',
    title: 'Open Biology Flashcard & Taxonomy Notes',
    description:
      'Structured study repository covering plant physiology, enzyme kinetics, and ecology field checklists for HSC and university learners.',
    category: 'others',
    mediaUrl: '',
    thumbnailUrl: '',
    storagePath: '',
    externalLink: 'https://github.com',
    year: '2025',
    order: 4,
    isVisible: true,
    isDemo: true,
  },
];

const DEMO_PROJECTS_BN: Record<string, Partial<ProjectEntry>> = {
  demo_proj_1: {
    title: 'ভাস্কুলার উদ্ভিদ টিস্যু মাইক্রোস্কোপি অ্যাটলাস',
    description:
      'স্নাতক পর্যায়ের ল্যাবরেটরি রেফারেন্সের জন্য দ্বিবীজপত্রী কাণ্ডে জাইলেম ও ফ্লোয়েম গুচ্ছের উচ্চ-বিবর্ধন রঞ্জন অধ্যয়ন।',
    year: '২০২৫',
  },
  demo_proj_2: {
    title: 'সংরক্ষিত ফার্ন হার্বেরিয়াম ডিজিটাইজেশন',
    description:
      'মাঠপর্যায়ের অভিযানে সংগৃহীত পলিপোডিয়েসি ও অ্যাসপ্লেনিয়েসি নমুনার সম্পূর্ণ শ্রেণিবিন্যাস তথ্যসহ ডিজিটাল ক্যাটালগ।',
    year: '২০২৪',
  },
  demo_proj_3: {
    title: 'ক্লোরোপ্লাস্ট স্ট্রিমিং ও স্লাইড প্রস্তুতি গাইড',
    description:
      'জীবন্ত উদ্ভিদ কোষ পর্যবেক্ষণের জন্য ওয়েট-মাউন্ট স্লাইড প্রস্তুতি ও আলোকসজ্জা কৌশলের সংক্ষিপ্ত ল্যাবরেটরি নির্দেশিকা।',
    year: '২০২৪',
  },
  demo_proj_4: {
    title: 'ওপেন বায়োলজি ফ্ল্যাশকার্ড ও ট্যাক্সোনমি নোটস',
    description:
      'উচ্চ মাধ্যমিক ও বিশ্ববিদ্যালয় শিক্ষার্থীদের জন্য উদ্ভিদ শারীরতত্ত্ব, এনজাইম গতিবিদ্যা ও বাস্তুবিদ্যা নোটের সংগ্রহশালা।',
    year: '২০২৫',
  },
};

export const DEMO_MOMENTS: MomentEntry[] = [
  {
    id: 'demo_mom_1',
    title: 'Conservatory Botanical Field Study',
    caption: 'Morning specimen cataloging inside the glasshouse conservatory during plant ecology fieldwork.',
    dateLabel: 'November 2024',
    location: 'Botanical Conservatory, Dhaka',
    imageUrl: '/src/assets/images/moment_campus_research_1797109069732.jpg',
    storagePath: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_mom_2',
    title: 'Sunrise Ridge Above Sylhet Tea Terraces',
    caption: 'Early morning mist clearing over terraced highland flora during an ecological field trip.',
    dateLabel: 'January 2025',
    location: 'Sreemangal, Sylhet',
    imageUrl: '/src/assets/images/lifestyle_travel_hills_1797109069270.jpg',
    storagePath: '',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_mom_3',
    title: 'Herbarium Table Preparation',
    caption: 'Mounting and annotating dried pteridophyte sheets for the seasonal lab review.',
    dateLabel: 'August 2024',
    location: 'Botany Lab 02',
    imageUrl: '/src/assets/images/project_botanical_herbarium_1797109070191.jpg',
    storagePath: '',
    order: 3,
    isVisible: true,
    isDemo: true,
  },
];

const DEMO_MOMENTS_BN: Record<string, Partial<MomentEntry>> = {
  demo_mom_1: {
    title: 'কনজারভেটরি বোটানিক্যাল ফিল্ড স্টাডি',
    caption: 'উদ্ভিদ বাস্তুবিদ্যা ফিল্ডওয়ার্কের সময় গ্রিনহাউস কনজারভেটরির ভেতরে সকালের নমুনা তালিকাভুক্তি।',
    dateLabel: 'নভেম্বর ২০২৪',
    location: 'বোটানিক্যাল কনজারভেটরি, ঢাকা',
  },
  demo_mom_2: {
    title: 'সিলেট চা-বাগানের পাহাড়ে সূর্যোদয়',
    caption: 'ইকোলজিক্যাল ফিল্ড ট্রিপের ভোরবেলায় পাহাড়ি কুয়াশা ভেদ করে উদিত সূর্যের আলো।',
    dateLabel: 'জানুয়ারি ২০২৫',
    location: 'শ্রীমঙ্গল, সিলেট',
  },
  demo_mom_3: {
    title: 'হার্বেরিয়াম শিট প্রস্তুতি',
    caption: 'মৌসুমি ল্যাব মূল্যায়নের জন্য শুকনো টেরিডোফাইট নমুনা সংরক্ষণ ও লেবেলিং।',
    dateLabel: 'আগস্ট ২০২৪',
    location: 'বোটানি ল্যাব ০২',
  },
};

export const DEMO_LIFESTYLE_ITEMS: LifestyleEntry[] = [
  {
    id: 'demo_life_dream_1',
    widgetKey: 'dreams_goals',
    title: 'Molecular Plant Scientist & Educator',
    subtitle: 'Long-term Academic Vision',
    description:
      'Contribute to sustainable crop resilience research in Bangladesh while building free visual biology resources for students nationwide.',
    imageUrl: '/src/assets/images/project_microscopy_atlas_1797109068208.jpg',
    storagePath: '',
    colorHex: '#FF5C00',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_movie_1',
    widgetKey: 'favorite_movies',
    title: 'Interstellar (2014)',
    subtitle: 'Sci-Fi · Christopher Nolan',
    description:
      'A reminder of human curiosity, scientific perseverance, and the fragility of Earth’s biosphere.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_movie_2',
    widgetKey: 'favorite_movies',
    title: '3 Idiots (2009)',
    subtitle: 'Drama · Rajkumar Hirani',
    description:
      'Celebrates genuine curiosity and learning for mastery rather than rote memorization.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_anime_1',
    widgetKey: 'favorite_animes',
    title: 'Dr. STONE',
    subtitle: 'Science & Adventure',
    description:
      'Rebuilding civilization step by step through chemistry, biology, and relentless experimentation.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_anime_2',
    widgetKey: 'favorite_animes',
    title: 'Cells at Work! (Hataraku Saibou)',
    subtitle: 'Biological Storytelling',
    description:
      'Turns human cellular immunology and blood circulation into unforgettable visual stories.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_color_1',
    widgetKey: 'favorite_colors',
    title: 'Thunder Orange',
    subtitle: '#FF5C00 · Energy & Focus',
    description: 'Vibrant warmth that captures sunrise energy, clarity, and decisive momentum.',
    imageUrl: '',
    storagePath: '',
    colorHex: '#FF5C00',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_color_2',
    widgetKey: 'favorite_colors',
    title: 'Botanical Emerald',
    subtitle: '#0F766E · Chlorophyll & Calm',
    description: 'Grounded natural green inspired by healthy leaf canopy and laboratory microscopy.',
    imageUrl: '',
    storagePath: '',
    colorHex: '#0F766E',
    order: 2,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_drama_1',
    widgetKey: 'favorite_dramas',
    title: 'Hospital Playlist',
    subtitle: 'Slice of Life · Medical',
    description:
      'Warm storytelling centered on lifelong friendship, empathy in medicine, and quiet daily dedication.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_food_1',
    widgetKey: 'favorite_foods',
    title: 'Kacchi Biryani & Bhuna Khichuri',
    subtitle: 'Traditional Bengali Favorites',
    description:
      'Nothing beats slow-cooked Kacchi or rainy-day Bhuna Khichuri shared with family and close friends.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_travel_1',
    widgetKey: 'travel_history',
    title: 'Sreemangal & Lawachara Rainforest',
    subtitle: 'Sylhet Division · 2025',
    description:
      'Explored subtropical rainforest biodiversity, tea valleys, and native medicinal flora.',
    imageUrl: '/src/assets/images/lifestyle_travel_hills_1797109069270.jpg',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_person_1',
    widgetKey: 'favorite_persons',
    title: 'Sir Jagadish Chandra Bose',
    subtitle: 'Pioneer of Plant Physiology',
    description:
      'His invention of the crescograph and pioneering work proving plant responsiveness remain deeply inspiring.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_loving_1',
    widgetKey: 'loving_person',
    title: 'Parents & Family',
    subtitle: 'Unconditional Pillar of Strength',
    description:
      'Every milestone in my academic life is rooted in the patience, prayers, and encouragement of my parents.',
    imageUrl: '',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
  {
    id: 'demo_life_know_1',
    widgetKey: 'people_who_know_me',
    title: 'Lab Partners & College Circle',
    subtitle: 'Bogura & Dhaka Study Group',
    description:
      'Friends from late-night exam prep, field botany excursions, and campus tea stalls who know my real story.',
    imageUrl: '/src/assets/images/moment_campus_research_1797109069732.jpg',
    storagePath: '',
    colorHex: '',
    order: 1,
    isVisible: true,
    isDemo: true,
  },
];

const DEMO_LIFESTYLE_BN: Record<string, Partial<LifestyleEntry>> = {
  demo_life_dream_1: {
    title: 'মলিকুলার উদ্ভিদ বিজ্ঞানী ও শিক্ষক',
    subtitle: 'দীর্ঘমেয়াদী একাডেমিক লক্ষ্য',
    description:
      'বাংলাদেশের টেকসই শস্য গবেষণায় অবদান রাখা এবং সারাদেশের শিক্ষার্থীদের জন্য বিনামূল্যে ভিজ্যুয়াল জীববিজ্ঞান রিসোর্স তৈরি করা।',
  },
  demo_life_movie_1: {
    title: 'ইন্টারস্টেলার (Interstellar, ২০১৪)',
    subtitle: 'সায়েন্স-ফিকশন · ক্রিস্টোফার নোলান',
    description: 'মানুষের অসীম কৌতূহল, বৈজ্ঞানিক অধ্যবসায় এবং পৃথিবীর জীবমণ্ডলের গুরুত্ব মনে করিয়ে দেয়।',
  },
  demo_life_movie_2: {
    title: 'থ্রি ইডিয়টস (3 Idiots, ২০০৯)',
    subtitle: 'ড্রামা · রাজকুমার হিরানি',
    description: 'মুখস্থ বিদ্যার বদলে প্রকৃত জ্ঞান ও শেখার আনন্দ উদযাপন করে।',
  },
  demo_life_anime_1: {
    title: 'ডক্টর স্টোন (Dr. STONE)',
    subtitle: 'বিজ্ঞান ও অ্যাডভেঞ্চার',
    description: 'রসায়ন, জীববিজ্ঞান ও নিরলস পরীক্ষার মাধ্যমে ধাপে ধাপে মানব সভ্যতা পুনর্গঠনের গল্প।',
  },
  demo_life_anime_2: {
    title: 'সেলস অ্যাট ওয়ার্ক! (Cells at Work!)',
    subtitle: 'জীববিজ্ঞানভিত্তিক গল্প',
    description: 'মানবদেহের কোষীয় ইমিউনোলজি ও রক্ত সঞ্চালনকে দারুণ ভিজ্যুয়াল গল্পে রূপ দিয়েছে।',
  },
  demo_life_color_1: {
    title: 'থান্ডার অরেঞ্জ (Thunder Orange)',
    subtitle: '#FF5C00 · শক্তি ও মনোযোগ',
    description: 'ভোরের রোদের উজ্জ্বলতা, স্বচ্ছতা এবং ইতিবাচক গতির প্রতীক।',
  },
  demo_life_color_2: {
    title: 'বোটানিক্যাল এমারেল্ড (Botanical Emerald)',
    subtitle: '#0F766E · ক্লোরোফিল ও প্রশান্তি',
    description: 'সতেজ সবুজ পাতা ও ল্যাবরেটরি মাইক্রোস্কোপি থেকে অনুপ্রাণিত প্রাকৃতিক সবুজ রঙ।',
  },
  demo_life_drama_1: {
    title: 'হসপিটাল প্লেলিস্ট (Hospital Playlist)',
    subtitle: 'স্লাইস অফ লাইফ · মেডিকেল',
    description: 'আজীবন বন্ধুত্ব, চিকিৎসায় সহমর্মিতা ও নিবেদিতপ্রাণ কাজের উষ্ণ গল্প।',
  },
  demo_life_food_1: {
    title: 'কাচ্চি বিরিয়ানি ও ভুনা খিচুড়ি',
    subtitle: 'বাঙালির ঐতিহ্যবাহী প্রিয় খাবার',
    description: 'পরিবার ও প্রিয় বন্ধুদের সাথে আড্ডায় ধোঁয়া ওঠা কাচ্চি বা বৃষ্টির দিনের ভুনা খিচুড়ির কোনো তুলনা হয় না।',
  },
  demo_life_travel_1: {
    title: 'শ্রীমঙ্গল ও লাউয়াছড়া রেইনফরেস্ট',
    subtitle: 'সিলেট বিভাগ · ২০২৫',
    description: 'উপক্রান্তীয় বনাঞ্চলের জীববৈচিত্র্য, চা-বাগান ও দেশীয় ভেষজ উদ্ভিদ পর্যবেক্ষণ।',
  },
  demo_life_person_1: {
    title: 'স্যার জগদীশ চন্দ্র বসু',
    subtitle: 'উদ্ভিদ শারীরতত্ত্বের অগ্রদূত',
    description: 'ক্রেস্কোগ্রাফ যন্ত্র উদ্ভাবন এবং উদ্ভিদের প্রাণ ও সংবেদনশীলতা প্রমাণে তাঁর অবদান চিরন্তন অনুপ্রেরণা।',
  },
  demo_life_loving_1: {
    title: 'বাবা-মা ও পরিবার',
    subtitle: 'শক্তির নিঃশর্ত আশ্রয়',
    description: 'আমার শিক্ষাজীবনের প্রতিটি অর্জনের পেছনে রয়েছে বাবা-মায়ের ধৈর্য, দোয়া ও অনুপ্রেরণা।',
  },
  demo_life_know_1: {
    title: 'ল্যাব পার্টনার ও কলেজ সার্কেল',
    subtitle: 'বগুড়া ও ঢাকা স্টাডি গ্রুপ',
    description: 'রাত জেগে পরীক্ষার প্রস্তুতি, বোটানি ফিল্ড ট্রিপ ও ক্যাম্পাসের আড্ডার বন্ধুরা যারা আমাকে আসল রূপে চেনে।',
  },
};

export function localizePortfolioBundle(
  bundle: PublicPortfolioBundle,
  lang: Language
): PublicPortfolioBundle {
  if (lang === 'en') return bundle;

  return {
    ...bundle,
    profile: bundle.profile.isDemo
      ? { ...bundle.profile, ...DEMO_PROFILE_BN }
      : bundle.profile,
    education: bundle.education.map((item) =>
      item.isDemo && DEMO_EDUCATION_BN[item.id]
        ? { ...item, ...DEMO_EDUCATION_BN[item.id] }
        : item
    ),
    achievements: bundle.achievements.map((item) =>
      item.isDemo && DEMO_ACHIEVEMENTS_BN[item.id]
        ? { ...item, ...DEMO_ACHIEVEMENTS_BN[item.id] }
        : item
    ),
    projects: bundle.projects.map((item) =>
      item.isDemo && DEMO_PROJECTS_BN[item.id]
        ? { ...item, ...DEMO_PROJECTS_BN[item.id] }
        : item
    ),
    moments: bundle.moments.map((item) =>
      item.isDemo && DEMO_MOMENTS_BN[item.id]
        ? { ...item, ...DEMO_MOMENTS_BN[item.id] }
        : item
    ),
    lifestyleItems: bundle.lifestyleItems.map((item) =>
      item.isDemo && DEMO_LIFESTYLE_BN[item.id]
        ? { ...item, ...DEMO_LIFESTYLE_BN[item.id] }
        : item
    ),
  };
}
