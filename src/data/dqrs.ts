export const SITE_INFO = {
  shortName: "DQRS",
  fullName: "Department of Qur’an and Related Sciences",
  collegeName: "Darul Hidaya Da’wa College (DHDC)",
  locationShort: "Manoor, Edappal, Kerala, India",
  universityAffiliation: "Darul Huda Islamic University, Chemmad",
  tagline: "QUR’AN • KNOWLEDGE • RESEARCH",
  email: "qurandepartmentdhdc@gmail.com",
  instagramHandle: "@deptquran_dhdc",
  instagramUrl: "https://www.instagram.com/deptquran_dhdc/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Darul+Hidaya+Da%27wa+College+Manoor+Edappal+Kerala",
  academicYear: "2026–27",
  emblem: "/images/branding/dqrs-emblem-gold.webp",
  emblemAlt:
    "Official Emblem of the Department of Qur’an and Related Sciences (DQRS)",
};

export const IDENTITY_STATEMENTS = {
  primary: "Revelation. Research. Relevance.",
  centralIdea:
    "Connecting Qur’anic Revelation with Contemporary Knowledge and Society.",
  supporting:
    "Preserving the intellectual heritage of the Qur’an while exploring its relevance to the contemporary world.",
};

export const DEPARTMENT_INTRODUCTION = {
  lead: "The Department of Qur’an and Related Sciences (DQRS) at Darul Hidaya Da’wa College, Manoor, is an academic centre dedicated to the study, teaching, research and dissemination of Qur’anic knowledge.",
  body: "Integrating classical Qur’anic scholarship with contemporary academic approaches, the department engages students in interpretation, recitation, textual studies, Qur’anic sciences and translation—cultivating critical thinking, research skills and a deeper appreciation of revelation in contemporary life.",
};

export const VISION_MISSION = {
  vision: {
    eyebrow: "OUR VISION",
    headingPrefix: "Rooted in",
    headingHighlight: "Revelation.",
    text: "To emerge as a distinguished centre of Qur’anic learning and research, fostering a deeper understanding of divine revelation while contributing meaningfully to contemporary intellectual, educational and social discourses.",
    mobileText:
      "A distinguished centre of Qur’anic learning and research, connecting divine revelation with contemporary thought and education.",
  },
  mission: {
    eyebrow: "OUR MISSION",
    headingPrefix: "Knowledge with",
    headingHighlight: "purpose.",
    text: "To promote comprehensive Qur’anic education, nurture competent researchers and educators, preserve classical Islamic intellectual heritage, and explore the relevance of Qur’anic teachings to contemporary challenges through academic excellence, research, innovation and community engagement.",
    mobileText:
      "To advance Qur’anic education, nurture researchers and educators, preserve classical heritage, and engage contemporary questions with scholarly rigour.",
  },
};

export interface HeroSlide {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "inaugural-ceremony",
    title: "Inaugural Ceremony",
    image: "/images/hero/inaugural-ceremony-wide.png",
    imageAlt:
      "Department of Qur’an and Related Sciences 2026–27 Inaugural Ceremony banner at Darul Hidaya Da’wa College, Manoor",
    objectPosition: "object-center",
  },
  {
    id: "grand-finale",
    title: "Grand Finale",
    image: "/images/hero/grand-finale-wide.png",
    imageAlt:
      "Al-Suyuthi Emerging Qur’anic Scholar Grand Finale banner at Darul Hidaya Da’wa College, Manoor, Edappal",
    objectPosition: "object-center",
  },
  {
    id: "core-committee",
    title: "Core Committee 2026–27",
    image: "/images/hero/core-committee-2026-27-wide.webp",
    imageAlt:
      "Department of Qur’an and Related Sciences Core Committee 2026–27 official banner",
    objectPosition: "object-center",
  },
];

export const ABOUT_STATS = [
  { value: "DQRS", label: "Academic Department" },
  { value: "8–10", label: "Degree Classes" },
  { value: "80–90", label: "Degree Students (approx.)" },
];

export interface DepartmentObjective {
  index: string;
  title: string;
  description: string;
}

export const DEPARTMENT_OBJECTIVES: DepartmentObjective[] = [
  {
    index: "01",
    title: "Qur’anic Scholarship",
    description:
      "Promote a comprehensive understanding of the Qur’an and its various disciplines.",
  },
  {
    index: "02",
    title: "Academic Excellence",
    description:
      "Develop strong foundations in classical and contemporary Qur’anic studies.",
  },
  {
    index: "03",
    title: "Research and Innovation",
    description:
      "Encourage original research and critical academic engagement in Qur’anic sciences.",
  },
  {
    index: "04",
    title: "Preservation of Heritage",
    description:
      "Document, preserve and promote traditional Qur’anic scholarship and intellectual contributions.",
  },
  {
    index: "05",
    title: "Contemporary Relevance",
    description:
      "Explore Qur’anic perspectives on modern social, cultural, ethical and intellectual challenges.",
  },
  {
    index: "06",
    title: "Translation and Interpretation",
    description:
      "Promote quality Qur’anic translation, interpretation and accessible dissemination.",
  },
  {
    index: "07",
    title: "Leadership Development",
    description:
      "Nurture capable Qur’anic educators, researchers, communicators and community leaders.",
  },
  {
    index: "08",
    title: "Community Engagement",
    description:
      "Extend Qur’anic knowledge beyond classrooms through public programmes and educational initiatives.",
  },
];

export const ACADEMIC_COMMITMENTS = DEPARTMENT_OBJECTIVES.map(
  (objective) => objective.title
);

export const ACADEMIC_DISCIPLINES = [
  {
    index: "01",
    title: "Tafsir & Qur’anic Exegesis",
    kicker: "INTERPRETATION",
    description:
      "The study of Qur’anic interpretation, classical commentaries, methodologies and contemporary approaches to understanding the Qur’an.",
  },
  {
    index: "02",
    title: "Ulum al-Qur’an",
    kicker: "QUR’ANIC SCIENCES",
    description:
      "Exploring revelation, compilation, occasions of revelation, Makki and Madani verses, abrogation and other Qur’anic sciences.",
  },
  {
    index: "03",
    title: "Qira’at & Tajweed",
    kicker: "RECITATION",
    description:
      "Studying Qur’anic recitation traditions, transmission methods, modes of recitation and the science of Tajweed.",
  },
  {
    index: "04",
    title: "Qur’anic Translation & Linguistics",
    kicker: "LANGUAGE",
    description:
      "Examining translation methodologies, Arabic language, linguistic features and the communication of Qur’anic meanings.",
  },
  {
    index: "05",
    title: "Contemporary Qur’anic Studies",
    kicker: "CONTEMPORARY INQUIRY",
    description:
      "Investigating Qur’anic perspectives on modern intellectual, ethical, social and cultural questions.",
  },
];

export const RESEARCH_INTRO = {
  lead: "Research is an integral part of the department’s academic identity, encouraging scholarly investigation into Qur’anic sciences, interpretative traditions, translation studies and the contemporary relevance of revelation.",
  dissemination:
    "Its research initiatives aim to contribute to the wider academic community through publications, seminars, conferences, research presentations and collaborative scholarly activities.",
};

export interface ResearchTheme {
  index: string;
  title: string;
  kicker: string;
  description: string;
}

export const RESEARCH_THEMES: ResearchTheme[] = [
  {
    index: "01",
    title: "Qur’anic Interpretation",
    kicker: "TAFSIR & EXEGESIS",
    description: "Qur’anic interpretation and exegesis.",
  },
  {
    index: "02",
    title: "Translation Studies",
    kicker: "HISTORY & METHODOLOGY",
    description: "History and methodology of Qur’anic translations.",
  },
  {
    index: "03",
    title: "Classical Islamic Scholarship",
    kicker: "TRADITIONS & TEXTS",
    description: "Classical Islamic scholarship and contemporary research.",
  },
  {
    index: "04",
    title: "Qur’an & Contemporary Questions",
    kicker: "QUR’AN & SOCIETY",
    description: "Qur’anic approaches to modern challenges.",
  },
  {
    index: "05",
    title: "Regional Intellectual Heritage",
    kicker: "DOCUMENTATION & PRESERVATION",
    description: "Documentation of regional Qur’anic intellectual heritage.",
  },
];

export const FEATURED_RESEARCH = [
  {
    eyebrow: "FEATURED ACADEMIC CONTRIBUTION",
    title: "Qur’an Translations in",
    highlight: "Malayalam",
    subtitle: "Methodology, Narration and Legacy · 2022",
    description:
      "An academic conference and research theme examining the history, methods and intellectual contribution of Malayalam Qur’an translations.",
  },
  {
    eyebrow: "SCHOLARLY HERITAGE",
    title: "Fath-hu-Rahman fi Tafsir",
    highlight: "al-Qur’an",
    subtitle: "Regional Interpretative Heritage",
    description:
      "A significant Malayalam Qur’anic tafsir associated with the department’s academic and heritage interests. Its study contributes to documenting regional Qur’anic interpretative traditions.",
    mobileDescription:
      "A landmark Malayalam Qur’anic tafsir closely linked to DQRS’s work in documenting regional interpretative scholarship.",
  },
];

export interface ProgrammePillar {
  index: string;
  title: string;
  description: string;
}

export const PROGRAMME_PILLARS: ProgrammePillar[] = [
  {
    index: "01",
    title: "Conferences and Seminars",
    description: "Academic conferences, symposiums and research presentations.",
  },
  {
    index: "02",
    title: "Qur’anic Competitions",
    description: "Recitation, memorisation and Qur’anic knowledge competitions.",
  },
  {
    index: "03",
    title: "Academic Discussions",
    description: "Interactive discussions, lectures and intellectual forums.",
  },
  {
    index: "04",
    title: "Heritage Programmes",
    description:
      "Exploring Qur’anic heritage, manuscripts and scholarly traditions.",
  },
  {
    index: "05",
    title: "Digital Initiatives",
    description:
      "Educational videos, digital learning and online knowledge-sharing.",
  },
  {
    index: "06",
    title: "Talent Development",
    description:
      "Activities that nurture academic ability, creativity and leadership.",
  },
];

export interface DepartmentalInitiative {
  index: string;
  name: string;
  subtitle: string;
}

export const DEPARTMENTAL_INITIATIVES: DepartmentalInitiative[] = [
  {
    index: "01",
    name: "Al-Suyuthi",
    subtitle: "Emerging Qur’anic Scholar Award",
  },
  {
    index: "02",
    name: "Al-Shathibi",
    subtitle: "Qur’anic Recitation Competition",
  },
  {
    index: "03",
    name: "Al-Ithqan",
    subtitle: "Academic Competition",
  },
  {
    index: "04",
    name: "Q-TALKS",
    subtitle: "Qur’anic Intellectual Discussions",
  },
  {
    index: "05",
    name: "QTOPIA",
    subtitle: "Where Revelation Meets Reality",
  },
  {
    index: "06",
    name: "Rihlatul Qari",
    subtitle: "Exploring Qur’anic Recitation and Teaching Traditions",
  },
  {
    index: "07",
    name: "Kalam Cast",
    subtitle: "Qur’anic Knowledge and Discussion Series",
  },
  {
    index: "08",
    name: "Ulul Albab",
    subtitle: "Qur’anic Talent Development",
  },
  {
    index: "09",
    name: "Hizb",
    subtitle: "Qur’an Recitation and Completion Programme",
  },
];

export const ACADEMIC_ACHIEVEMENTS = [
  {
    index: "01",
    year: "Institutional",
    title: "Departmental Recognition",
    kicker: "FIVE-DEPARTMENT INSTITUTIONAL EVALUATION",
    description:
      "Recognised within the five-department institutional evaluation framework at Darul Hidaya Da’wa College.",
  },
  {
    index: "02",
    year: "2022",
    title: "Qur’an Translations in Malayalam",
    kicker: "ACADEMIC CONFERENCE · 2022",
    description:
      "Departmental academic conference examining the methodology, narration and legacy of Malayalam Qur’an translations.",
  },
  {
    index: "03",
    year: "2023",
    title: "Fathurahman Seminar",
    kicker: "SEMINAR · 2023",
    description:
      "Scholarly seminar engaging with regional Qur’anic tafsir traditions and heritage preservation.",
  },
  {
    index: "04",
    year: "2024",
    title: "Islam and Blackness",
    kicker: "ACADEMIC CONFERENCE · 2024",
    description:
      "Interdisciplinary academic conference exploring historical and contemporary themes in Islamic thought.",
  },
];

export const ONGOING_INSTITUTIONAL_IMPACT = [
  {
    index: "01",
    label: "ONGOING ACADEMIC DEVELOPMENT",
    title: "Qur’anic Academic Competitions and Research Initiatives",
    description:
      "Development of Qur’anic academic competitions and research initiatives supporting structured scholarly engagement across degree classes.",
  },
  {
    index: "02",
    label: "CONTEMPORARY DISCOURSE",
    title: "Platforms for Contemporary Qur’anic Discussions",
    description:
      "Establishment of platforms for discussions on contemporary Qur’anic issues connecting classical scholarship with modern intellectual questions.",
  },
];

export interface AcademicLeader {
  id: string;
  designation: string;
  name?: string;
  image?: string;
  alt?: string;
  placeholderText?: string;
  isFeatured?: boolean;
}

export const ACADEMIC_LEADERSHIP: AcademicLeader[] = [
  {
    id: "principal",
    designation: "PRINCIPAL",
    placeholderText: "Profile to be announced.",
  },
  {
    id: "head-of-department",
    designation: "HEAD OF DEPARTMENT",
    name: "Hafiz Sabeeh Hudawi Neerolpalam",
    image: "/images/leadership/MEET-OUR-HOD.png",
    alt: "Portrait of Hafiz Sabeeh Hudawi Neerolpalam, Head of Department, DQRS",
    isFeatured: true,
  },
  {
    id: "vice-principal",
    designation: "VICE PRINCIPAL",
    placeholderText: "Profile to be announced.",
  },
];

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export const CORE_COMMITTEE: CommitteeMember[] = [
  {
    id: "01",
    name: "Anas Konnallur",
    role: "CHAIRMAN",
    image: "/images/leadership/01-anas-konnallur.webp",
    alt: "Portrait of Anas Konnallur",
  },
  {
    id: "02",
    name: "Ziyad Velimukku",
    role: "GENERAL CONVENER",
    image: "/images/leadership/02-ziyad-velimukku.webp",
    alt: "Portrait of Ziyad Velimukku",
  },
  {
    id: "03",
    name: "Alsabith Karekkad",
    role: "FINANCE MANAGER",
    image: "/images/leadership/03-ashiq-muvattupuzha.webp",
    alt: "Portrait of Alsabith Karekkad",
  },
  {
    id: "04",
    name: "Safad Mannarkkad",
    role: "VICE CHAIRMAN",
    image: "/images/leadership/04-safad-mannarkkad.webp",
    alt: "Portrait of Safad Mannarkkad",
  },
  {
    id: "05",
    name: "Arafath Koodalloor",
    role: "VICE CHAIRMAN",
    image: "/images/leadership/05-alsabith-karekkad.webp",
    alt: "Portrait of Arafath Koodalloor",
  },
  {
    id: "06",
    name: "Jivad Vengad",
    role: "CONVENER",
    image: "/images/leadership/06-arafath-koodalloor.webp",
    alt: "Portrait of Jivad Vengad",
  },
  {
    id: "07",
    name: "Ashiq Muvattupuzha",
    role: "CONVENER",
    image: "/images/leadership/07-jivad-vengad.webp",
    alt: "Portrait of Ashiq Muvattupuzha",
  },
  {
    id: "08",
    name: "Nihal Kottakkal",
    role: "PROGRAMME DESIGNER",
    image: "/images/leadership/08-nihal-kottakkal.webp",
    alt: "Portrait of Nihal Kottakkal",
  },
  {
    id: "09",
    name: "Mishal Kondotty",
    role: "MEDIA HEAD",
    image: "/images/leadership/09-mishal-kondotty.webp",
    alt: "Portrait of Mishal Kondotty",
  },
  {
    id: "10",
    name: "Savad Irimbiliyam",
    role: "PRO",
    image: "/images/leadership/10-savad-irimbiliyam.webp",
    alt: "Portrait of Savad Irimbiliyam",
  },
];

export interface EventItem {
  id: string;
  label: string;
  title: string;
  description: string;
  mobileDescription?: string;
  dateNote: string;
  category: "symposium" | "session" | "gathering";
  image: string;
  alt: string;
  isPoster: boolean;
  galleryProgramSlug?: string;
  galleryItemIds?: string[];
}

export const FEATURED_EVENTS: EventItem[] = [
  {
    id: "international-symposium",
    label: "FEATURED ACADEMIC EVENT",
    title: "International Symposium on Contemporary Qur’anic Studies",
    description:
      "A departmental academic gathering focused on contemporary questions and scholarly engagement in Qur’anic studies.",
    mobileDescription:
      "Departmental symposium examining contemporary questions in Qur’anic studies.",
    dateNote: "Academic Symposium",
    category: "symposium",
    image: "/images/events/international-symposium-quranic-studies.webp",
    alt: "International Symposium on Contemporary Qur’anic Studies event poster",
    isPoster: true,
  },
  {
    id: "rihlatul-qari",
    label: "QUR’ANIC LEARNING SESSION",
    title: "Rihlatul Qari",
    description:
      "An interactive session with Qari Ismail Hudawi Ezhur, exploring Qur’anic recitation, teaching traditions and scholarly experience. The supplied poster lists 15 October 2026.",
    mobileDescription:
      "Interactive session with Qari Ismail Hudawi Ezhur on Qur’anic recitation and teaching traditions.",
    dateNote: "Poster date: 15 October 2026",
    category: "session",
    image: "/images/events/rihlatul-qari-interactive-session.webp",
    alt: "Rihlatul Qari interactive Qur’anic session poster",
    isPoster: true,
  },
  {
    id: "inaugural-ceremony",
    label: "SCHOLARLY GATHERING",
    title: "Inaugural Ceremony",
    description:
      "A visual record of an academic gathering featuring the participation of a senior scholar at Darul Hidaya Da’wa College.",
    mobileDescription:
      "Departmental inaugural gathering with a senior scholar at Darul Hidaya Da’wa College.",
    dateNote: "Departmental Gathering",
    category: "gathering",
    image: "/images/events/inaugural-ceremony-elder-scholar.webp",
    alt: "Elder scholar speaking at an inaugural ceremony",
    isPoster: false,
    galleryProgramSlug: "inaugural-gathering",
    galleryItemIds: ["inaugural-gathering"],
  },
];

export const PROGRAMME_SPOTLIGHTS = [
  {
    kicker: "RESEARCH & DISCUSSION",
    title: "Q-TALKS",
    description:
      "Qur’anic intellectual discussions and contemporary scholarly dialogue.",
  },
  {
    kicker: "ACADEMIC COMPETITION",
    title: "Al-Ithqan",
    description:
      "Academic engagement, mastery and structured student development.",
  },
  {
    kicker: "RECITATION & TRADITION",
    title: "Rihlatul Qari",
    description:
      "Interactive sessions exploring Qur’anic recitation and teaching traditions.",
  },
];

export const GALLERY_CATEGORY_TAXONOMY = [
  "Academic Events",
  "Conferences and Seminars",
  "Qur’anic Competitions",
  "Student Activities",
  "Heritage Visits",
  "Awards and Achievements",
  "Campus",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORY_TAXONOMY)[number];

export interface GalleryItem {
  id: string;
  programSlug: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  alt: string;
  orientation: "landscape" | "portrait";
  aspectRatio?: "4/3" | "16/9" | "3/4" | "4/5";
  objectPosition: string;
}

export interface GalleryProgram {
  slug: string;
  title: string;
  category: GalleryCategory;
  itemIds: string[];
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "inaugural-gathering",
    programSlug: "inaugural-gathering",
    title: "Inaugural Academic Gathering",
    category: "Conferences and Seminars",
    caption:
      "Senior scholar addressing an academic gathering at Darul Hidaya Da’wa College.",
    image: "/images/events/inaugural-ceremony-elder-scholar.webp",
    alt: "Elder scholar speaking at an inaugural ceremony",
    orientation: "landscape",
    aspectRatio: "4/3",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "quranic-lecture",
    programSlug: "quranic-lecture",
    title: "Departmental Qur’anic Lecture",
    category: "Academic Events",
    caption:
      "A Qur’anic scholar delivering a lecture during a departmental academic programme.",
    image: "/images/gallery/quranic-lecture.webp",
    alt: "Qur’anic lecture and academic presentation",
    orientation: "portrait",
    aspectRatio: "3/4",
    objectPosition: "object-top",
  },
  {
    id: "recitation-festival",
    programSlug: "recitation-festival",
    title: "Qur’anic Recitation Festival",
    category: "Qur’anic Competitions",
    caption:
      "Students participating in Qur’anic recitation and departmental academic programmes.",
    image: "/images/gallery/quran-recitation-festival.webp",
    alt: "Qur’anic recitation festival and student performances",
    orientation: "portrait",
    aspectRatio: "4/5",
    objectPosition: "object-[center_18%]",
  },
  {
    id: "degree-block",
    programSlug: "degree-block",
    title: "Siyyid Muhammadali Degree Block",
    category: "Campus",
    caption:
      "Siyyid Muhammadali Degree Block at Darul Hidaya Da’wa College, Manoor.",
    image: "/images/campus/siyyid-muhammadali-degree-block.webp",
    alt: "Siyyid Muhammadali Degree Block at Darul Hidaya Da’wa College",
    orientation: "landscape",
    aspectRatio: "16/9",
    objectPosition: "object-center",
  },
];

export const GALLERY_PROGRAMS: GalleryProgram[] = [
  {
    slug: "inaugural-gathering",
    title: "Inaugural Academic Gathering",
    category: "Conferences and Seminars",
    itemIds: ["inaugural-gathering"],
  },
  {
    slug: "quranic-lecture",
    title: "Departmental Qur’anic Lecture",
    category: "Academic Events",
    itemIds: ["quranic-lecture"],
  },
  {
    slug: "recitation-festival",
    title: "Qur’anic Recitation Festival",
    category: "Qur’anic Competitions",
    itemIds: ["recitation-festival"],
  },
  {
    slug: "degree-block",
    title: "Siyyid Muhammadali Degree Block",
    category: "Campus",
    itemIds: ["degree-block"],
  },
];

export interface NavLinkItem {
  label: string;
  href: string;
  externalArrow?: boolean;
}

// Primary desktop navigation links (fitting cleanly from 1024px+)
export const NAV_LINKS: NavLinkItem[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "EVENTS", href: "/events" },
  { label: "GALLERY", href: "/gallery", externalArrow: true },
  { label: "CONTACT", href: "/contact" },
];

// Full navigation in mobile drawer (preserving direct anchor access to Academics & Research too)
export const MOBILE_NAV_LINKS: NavLinkItem[] = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "ACADEMICS", href: "/#academics" },
  { label: "RESEARCH", href: "/#research" },
  { label: "EVENTS", href: "/events" },
  { label: "GALLERY", href: "/gallery", externalArrow: true },
  { label: "CONTACT", href: "/contact" },
];

export interface ContactTabItem {
  id: "main" | "location" | "social";
  label: string;
  heading: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  primaryExternal?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
  secondaryExternal?: boolean;
}

export const CONTACT_TABS: ContactTabItem[] = [
  {
    id: "main",
    label: "Department",
    heading: "Department of Qur’an and Related Sciences",
    description:
      "Darul Hidaya Da’wa College (DHDC), Manoor, Edappal, Kerala, India. For departmental information, academic enquiries and programme-related communication.",
    primaryHref: `mailto:${SITE_INFO.email}`,
    primaryLabel: SITE_INFO.email,
    secondaryHref: SITE_INFO.instagramUrl,
    secondaryLabel: SITE_INFO.instagramHandle,
    secondaryExternal: true,
  },
  {
    id: "location",
    label: "Location",
    heading: "Darul Hidaya Da’wa College",
    description:
      "Manoor, Edappal, Kerala, India. Affiliated with Darul Huda Islamic University, Chemmad.",
    primaryHref: SITE_INFO.mapsUrl,
    primaryLabel: "View location in Google Maps",
    primaryExternal: true,
    secondaryHref: `mailto:${SITE_INFO.email}`,
    secondaryLabel: "Contact the department via email",
  },
  {
    id: "social",
    label: "Social Media",
    heading: "DQRS on Instagram",
    description:
      "Follow departmental announcements, academic activities, programmes and event updates.",
    primaryHref: SITE_INFO.instagramUrl,
    primaryLabel: SITE_INFO.instagramHandle,
    primaryExternal: true,
  },
];
