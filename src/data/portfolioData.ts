export type ProjectCategory = 'All' | 'GIS & Research' | 'Surveying & CAD';

export interface EngineeringProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  tagLabel: string;
  location: string;
  role: string;
  summary: string;
  image?: string;
  blueprintVariant: 'gis-landfill' | 'topo-survey';
  methodMetric: string;
  dataStandard: string;
  doiUrl?: string;
  doiLabel?: string;
  deliverables: string[];
  tools: string[];
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gradeValue: string;
  gradeScale: string;
  eqfLevel: string;
  coursesLabel: string;
  courses: string[];
}

export interface SkillItem {
  index: string;
  label: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  category: string;
  registrationNo: string;
  issuer: string;
  date: string;
}

export interface RecommendationItem {
  name: string;
  role: string;
  quote: string;
  email: string;
  phone: string;
}

export interface KanyeAlbum {
  id: string;
  title: string;
  year: string;
  standout: string;
  linkedTrackId: string;
  note: string;
  accentHex: string;
}

export interface MessiMoment {
  id: string;
  title: string;
  year: string;
  venue: string;
  stat: string;
  linkedTrackId: string;
  note: string;
}

export type StreamCategory = 'All' | 'Football' | 'Chess' | 'Sports' | 'Music';

export interface StreamReplay {
  id: string;
  videoId: string;
  title: string;
  category: Exclude<StreamCategory, 'All'>;
  date: string;
  duration: string;
  views: string;
  thumbnailUrl: string;
  youtubeUrl: string;
}

export type TrackMood = 'All' | 'Ye Vibes' | 'Stadium' | 'Stream Chill' | 'My Uploads';

export interface TrackSynthRecipe {
  bpm: number;
  keyRootHz: number;
  chords: number[][]; // semitone offsets relative to keyRootHz
  bassPattern: number[]; // semitone offsets per bar
  drumStyle: 'boom-bap' | 'anthem' | 'minimal' | 'lofi' | 'orchestral';
  waveform: OscillatorType;
  filterCutoffHz: number;
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  albumOrContext: string;
  mood: Exclude<TrackMood, 'All'>;
  durationSec: number;
  palette: [string, string];
  inspirationNote: string;
  synth?: TrackSynthRecipe;
  audioUrl?: string; // populated for user-uploaded local files
  isUserUpload?: boolean;
}

export const PROFILE = {
  name: 'Nishan Shrestha',
  honorific: 'Er.',
  wordmark: 'Nishan Shrestha',
  role: 'Civil Engineer · Live Streamer · Creator',
  location: 'Kathmandu, Nepal',
  email: 'heynishanshrestha@gmail.com',
  phone: '(+977) 9827058150',
  twitterHandle: '@nisanmessi10',
  twitterUrl: 'https://x.com/nisanmessi10',
  discordUrl: 'https://discord.gg/gdCJCkXZ',
  discordLabel: 'discord.gg/gdCJCkXZ',
  youtubeName: 'nisanx',
  youtubeHandle: '@nisanx10',
  youtubeChannelId: 'UCYV0F3Za1sKOqwAa1QQQXVA',
  youtubeStats: '215 subscribers · 179 videos',
  youtubeUrl: 'https://www.youtube.com/@nisanx10',
  youtubeStreamsUrl: 'https://www.youtube.com/@nisanx10/streams',
  youtubeAvatar: '/src/assets/images/nisanx10_avatar.jpg',
  youtubeBio: 'Hi! I am Nishan Shrestha and I love streaming. I play chess, watch football, or any other sports.',
  stickerYe: '/src/assets/images/sticker_ye_clean.png',
  stickerMessi: '/src/assets/images/sticker_messi_clean.png',
  heroImage: '/src/assets/images/hero_engineer_portrait_1798229099138.jpg',
  kanyeImage: '/src/assets/images/iconic_ye_saintpablo.jpg',
  messiImage: '/src/assets/images/iconic_messi_argentina.jpg',
  studioImage: '/src/assets/images/youtube_studio_desk_1798229099830.jpg',
  summary:
    'Registered Civil Engineer (NEC Category "A") passionate about infrastructure development, geospatial analysis, and sustainable construction. After hours, I go live on YouTube (@nisanx10) for chess, football watchalongs, and hangouts.',
};

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'landfill-fahp-gis-mrf',
    index: '01',
    title: 'Landfill Site Selection using FAHP and GIS with Integration of MRF',
    category: 'GIS & Research',
    tagLabel: 'Case Study',
    location: 'Nepal · Research Publication',
    role: 'Team Lead & Researcher',
    summary:
      'A multi-criteria geospatial case study identifying suitable landfill sites with integrated Material Recovery Facility (MRF) planning, combining Fuzzy Analytic Hierarchy Process (FAHP) weighting with environmental, economic, and social map overlays.',
    blueprintVariant: 'gis-landfill',
    methodMetric: 'FAHP · GIS · MRF',
    dataStandard: 'USGS · National GeoPortal Nepal · Esri · Geofabrik',
    doiUrl: 'https://doi.org/10.3126/jhcoe.v2i1.91509',
    doiLabel: 'doi.org/10.3126/jhcoe.v2i1.91509',
    deliverables: [
      'Led a team to identify suitable landfill sites using GIS and FAHP.',
      'Utilized geospatial datasets from USGS, National GeoPortal Nepal, Esri, Geofabrik, and other sources.',
      'Conducted spatial analysis with GIS software.',
      'Applied FAHP for multi-criteria decision-making and criteria weighting, generating suitability maps by overlaying environmental, economic, and social factors.',
    ],
    tools: ['GIS / ArcGIS', 'FAHP Multi-Criteria Weighting', 'Geospatial Overlay', 'MRF Integration'],
    featured: true,
  },
  {
    id: 'topographic-survey-site-analysis',
    index: '02',
    title: 'Topographic Survey & Site Analysis',
    category: 'Surveying & CAD',
    tagLabel: 'Field Survey',
    location: 'Nepal · Site Mapping',
    role: 'Survey Team Lead',
    summary:
      'Field-to-drafting surveying campaign combining total station, theodolite, and GPS measurements to produce accurate topographic and contour maps in AutoCAD for downstream civil engineering site analysis.',
    blueprintVariant: 'topo-survey',
    methodMetric: 'Total Station · Theodolite · GPS',
    dataStandard: 'AutoCAD Topographic & Contour Drafting',
    deliverables: [
      'Led a team in conducting topographic surveys using total station, theodolite, and GPS.',
      'Managed field data collection and developed topographic and contour maps using AutoCAD for site analysis.',
    ],
    tools: ['Total Station', 'Theodolite', 'GPS', 'AutoCAD Drafting'],
    featured: true,
  },
];

export const CV_DATA = {
  honorific: 'Er.',
  fullName: 'Nishan Shrestha',
  headline: 'Registered General Engineer — Civil Engineer Category "A"',
  location: 'Lainchaur, Kathmandu, 44616, Nepal',
  nationality: 'Nepalese',
  phone: '(+977) 9827058150',
  email: 'heynishanshrestha@gmail.com',
  twitter: '@nisanmessi10',
  youtube: '@nisanx10',
  originalPdfUrl: '/assets/aistudio/Nishan_Shrestha_CV_f0c59c61.pdf',
  summary:
    'Civil Engineering graduate passionate about infrastructure development and sustainable construction practices. Experienced with AutoCAD and ArcGIS. Eager to contribute to real-world projects that challenge my analytical and creative thinking skill.',
  certification: {
    title: 'Registered General Engineer',
    category: 'Civil Engineer Category "A"',
    registrationNo: '93177',
    issuer: 'Nepal Engineering Council',
    date: '13 Nov 2025',
  } as CertificationItem,
  projects: ENGINEERING_PROJECTS,
  education: [
    {
      id: 'edu-1',
      degree: "Bachelor's Degree in Civil Engineering",
      institution: 'Himalaya College of Engineering, Tribhuvan University',
      location: 'Lalitpur, Nepal',
      period: '07 Apr 2021 – 14 Jul 2025',
      gradeValue: '71.42%',
      gradeScale: 'Final Grade',
      eqfLevel: 'EQF Level 6',
      coursesLabel: 'Key Courses',
      courses: [
        'Structural Analysis',
        'Geo-technical Engineering',
        'Transportation Engineering',
        'Environmental Sustainability',
        'Construction Management',
      ],
    },
    {
      id: 'edu-2',
      degree: 'Grade XI / XII (Science)',
      institution: "Little Angels' Secondary School",
      location: 'Lalitpur, Nepal',
      period: '03 Aug 2018 – 27 Nov 2020',
      gradeValue: '3.50',
      gradeScale: '/ 4.00 GPA',
      eqfLevel: 'EQF Level 4',
      coursesLabel: 'Core Subjects',
      courses: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
    },
  ] as EducationItem[],
  skills: [
    {
      index: '01',
      label: 'CAD & Drafting',
      detail: 'Drafting drawings using AutoCAD',
    },
    {
      index: '02',
      label: 'Geospatial Systems',
      detail: 'Geographic information systems (ArcGIS & GIS)',
    },
    {
      index: '03',
      label: 'Leadership',
      detail: 'Strong management and leadership',
    },
    {
      index: '04',
      label: 'Office Suite',
      detail: 'Microsoft Office',
    },
  ] as SkillItem[],
  recommendations: [
    {
      name: 'Dr. Shanti Kala Subedhi',
      role: 'Supervisor',
      quote:
        'Mr. Shrestha is a determined, motivated, and well-rounded personality. I had opportunity to work with him in a research project as a supervisor.',
      email: 'shantisubedhi@hceo.edu.np',
      phone: '(+977) 9865554967',
    },
  ] as RecommendationItem[],
};

export const KANYE_ALBUMS: KanyeAlbum[] = [
  {
    id: 'tcd',
    title: 'The College Dropout',
    year: '2004',
    standout: 'Spaceship / Through the Wire',
    linkedTrackId: 'track-ye-soul',
    note: 'Proof that you do not need permission from the blueprint already handed to you. Pure hunger, soul samples, and zero fear of betting on yourself.',
    accentHex: '#D99B38',
  },
  {
    id: 'graduation',
    title: 'Graduation',
    year: '2007',
    standout: 'Flashing Lights / Homecoming',
    linkedTrackId: 'track-ye-lights',
    note: 'Widescreen stadium ambition. Whenever a bridge model or late-night stream feels massive, this is the sonic energy playing in the background.',
    accentHex: '#C25DA0',
  },
  {
    id: 'mbdtf',
    title: 'My Beautiful Dark Twisted Fantasy',
    year: '2010',
    standout: 'Runaway / Power / Devil in a New Dress',
    linkedTrackId: 'track-ye-piano',
    note: 'Maximalist craftsmanship. Every horn stab, snare layer, and piano note is engineered like a load-bearing arch — obsessive detail at scale.',
    accentHex: '#C83B32',
  },
  {
    id: 'yeezus',
    title: 'Yeezus',
    year: '2013',
    standout: 'Hold My Liquor / Blood on the Leaves',
    linkedTrackId: 'track-ye-minimal',
    note: 'Brutalist concrete in audio form. Stripping everything decorative away until only raw tension, silhouette, and rhythm remain.',
    accentHex: '#E0DCD0',
  },
];

export const MESSI_MOMENTS: MessiMoment[] = [
  {
    id: 'lusail-2022',
    title: 'World Cup Final, Lusail',
    year: '2022',
    venue: 'Lusail Stadium · Qatar',
    stat: '2 goals · Golden Ball',
    linkedTrackId: 'track-messi-gold',
    note: 'The purest lesson in patience and inevitability. After every heartbreak and criticism, staying faithful to the craft until the final whistle delivered history.',
  },
  {
    id: 'bernabeu-2011',
    title: 'Champions League Semi-Final Solo',
    year: '2011',
    venue: 'Santiago Bernabéu · Madrid',
    stat: '88th min · 5 defenders beaten',
    linkedTrackId: 'track-messi-night',
    note: 'Zero wasted motion. The ball glued to his left foot while the pitch slowed down — the exact efficiency every structural engineer chases.',
  },
  {
    id: 'maracana-2021',
    title: 'Copa América Breakthrough',
    year: '2021',
    venue: 'Maracanã · Rio de Janeiro',
    stat: '4 goals · 5 assists',
    linkedTrackId: 'track-messi-gold',
    note: 'Seeing him finally drop to his knees in Rio meant everything to fans who watched him carry expectations for fifteen straight summers.',
  },
  {
    id: 'rome-2009',
    title: 'Champions League Final Header',
    year: '2009',
    venue: 'Stadio Olimpico · Rome',
    stat: '70th min · Unforgettable hangtime',
    linkedTrackId: 'track-messi-night',
    note: 'Defying geometry against a defense a foot taller. Balance, timing, and anticipation beating brute force every single time.',
  },
];

export const STREAM_REPLAYS: StreamReplay[] = [
  {
    id: 'stream-FfKb7dsoOQE',
    videoId: 'FfKb7dsoOQE',
    title: 'Working and vibing to my playlist.',
    category: 'Music',
    date: 'Aug 29, 2026',
    duration: '2:20:37',
    views: '64 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/FfKb7dsoOQE/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=FfKb7dsoOQE',
  },
  {
    id: 'stream-EY1jN_WiBNM',
    videoId: 'EY1jN_WiBNM',
    title: 'Rabindra Dhant vs Kasib Murdoch | Road to UFC, shanghai, China',
    category: 'Sports',
    date: 'Aug 28, 2026',
    duration: '2:08:24',
    views: '742 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/EY1jN_WiBNM/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=EY1jN_WiBNM',
  },
  {
    id: 'stream-fYp63eftOrk',
    videoId: 'fYp63eftOrk',
    title: 'Spain vs Argentina FINALE !',
    category: 'Football',
    date: 'Jul 19, 2026',
    duration: '5:06:07',
    views: '39 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/fYp63eftOrk/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=fYp63eftOrk',
  },
  {
    id: 'stream-zfsDQEs9eDs',
    videoId: 'zfsDQEs9eDs',
    title: 'Argentina vs Egypt Watchalong !',
    category: 'Football',
    date: 'Jul 8, 2026',
    duration: '1:35:32',
    views: '58 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/zfsDQEs9eDs/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=zfsDQEs9eDs',
  },
  {
    id: 'stream-4dpg3JgyoqY',
    videoId: '4dpg3JgyoqY',
    title: 'France vs Paraguay Watchalong Streams ! Live Reaction !',
    category: 'Football',
    date: 'Jul 5, 2026',
    duration: '1:23:54',
    views: '110 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/4dpg3JgyoqY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=4dpg3JgyoqY',
  },
  {
    id: 'stream-tnpbp5MnkII',
    videoId: 'tnpbp5MnkII',
    title: 'Chill chess stream before France vs Paraguay | Road to 1100 elo !',
    category: 'Chess',
    date: 'Jul 5, 2026',
    duration: '1:22:12',
    views: '35 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/tnpbp5MnkII/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=tnpbp5MnkII',
  },
  {
    id: 'stream-eI-9_hOclSY',
    videoId: 'eI-9_hOclSY',
    title: 'Argentina vs Capo Verde Watchalong Stream !',
    category: 'Football',
    date: 'Jul 4, 2026',
    duration: '1:14:28',
    views: '125 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/eI-9_hOclSY/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=eI-9_hOclSY',
  },
  {
    id: 'stream-v8ieHi6cgEk',
    videoId: 'v8ieHi6cgEk',
    title: 'Chill CHESS Stream before Argentina game !',
    category: 'Chess',
    date: 'Jul 4, 2026',
    duration: '31:17',
    views: '97 views',
    thumbnailUrl: 'https://i.ytimg.com/vi/v8ieHi6cgEk/hqdefault.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=v8ieHi6cgEk',
  },
];

export const INITIAL_TRACKS: MusicTrack[] = [
  {
    id: 'track-ye-piano',
    title: 'Single-Note Reverie (Ye Piano Study)',
    artist: 'Nishan Listening Deck',
    albumOrContext: 'Inspired by MBDTF Era · Minimal Piano Loop',
    mood: 'Ye Vibes',
    durationSec: 184,
    palette: ['#8C2520', '#1A1110'],
    inspirationNote: 'Sparse high-register minor piano motifs resolving into wide stadium chords.',
    synth: {
      bpm: 84,
      keyRootHz: 220, // A3
      chords: [
        [0, 3, 7, 10], // Am7
        [-4, 0, 3, 7], // Fmaj7
        [-5, -1, 2, 7], // Em7
        [-7, -3, 0, 5], // Dm7
      ],
      bassPattern: [-12, -16, -17, -19],
      drumStyle: 'orchestral',
      waveform: 'triangle',
      filterCutoffHz: 1150,
    },
  },
  {
    id: 'track-ye-soul',
    title: 'Chicago Soul Chop',
    artist: 'Nishan Listening Deck',
    albumOrContext: 'Inspired by The College Dropout · Warm Rhodes',
    mood: 'Ye Vibes',
    durationSec: 198,
    palette: ['#B37B22', '#211A11'],
    inspirationNote: 'Warm boom-bap swing with pitched soul electric-piano voicings.',
    synth: {
      bpm: 92,
      keyRootHz: 261.63, // C4
      chords: [
        [0, 4, 7, 11], // Cmaj7
        [-3, 0, 4, 7], // Am7
        [-7, -3, 0, 4], // Fmaj7
        [-5, -1, 2, 5], // G7
      ],
      bassPattern: [-12, -15, -19, -17],
      drumStyle: 'boom-bap',
      waveform: 'sine',
      filterCutoffHz: 1400,
    },
  },
  {
    id: 'track-ye-lights',
    title: 'Midnight Arena Lights',
    artist: 'Nishan Listening Deck',
    albumOrContext: 'Inspired by Graduation · Widescreen Synth',
    mood: 'Ye Vibes',
    durationSec: 212,
    palette: ['#7C3F8C', '#121324'],
    inspirationNote: 'Lush detuned synth pads built for late-night structural renders.',
    synth: {
      bpm: 98,
      keyRootHz: 196, // G3
      chords: [
        [0, 3, 7, 10], // Gm7
        [-4, 0, 3, 7], // Ebmaj7
        [-2, 2, 5, 10], // Fmaj7
        [-5, -2, 2, 5], // Dm7
      ],
      bassPattern: [-12, -16, -14, -17],
      drumStyle: 'anthem',
      waveform: 'sawtooth',
      filterCutoffHz: 850,
    },
  },
  {
    id: 'track-ye-minimal',
    title: 'Brutalist Concrete Pulse',
    artist: 'Nishan Listening Deck',
    albumOrContext: 'Inspired by Yeezus · Industrial Minimal',
    mood: 'Ye Vibes',
    durationSec: 170,
    palette: ['#3A3A36', '#0D0D0C'],
    inspirationNote: 'Stark architectural sub-bass and crisp minimal syncopation.',
    synth: {
      bpm: 106,
      keyRootHz: 146.83, // D3
      chords: [
        [0, 7, 12],
        [0, 6, 12],
        [0, 3, 7],
        [-2, 5, 10],
      ],
      bassPattern: [-12, -12, -9, -14],
      drumStyle: 'minimal',
      waveform: 'sawtooth',
      filterCutoffHz: 620,
    },
  },
  {
    id: 'track-messi-gold',
    title: 'Albiceleste Golden Hour',
    artist: 'Nishan Listening Deck',
    albumOrContext: 'Lusail 2022 Tribute · Uplifting Stadium Pulse',
    mood: 'Stadium',
    durationSec: 205,
    palette: ['#286BB0', '#101B29'],
    inspirationNote: 'Sky-blue harmonic shimmer honoring the greatest night in football history.',
    synth: {
      bpm: 108,
      keyRootHz: 293.66, // D4
      chords: [
        [0, 4, 7, 11], // Dmaj7
        [-5, -1, 2, 6], // A6
        [-3, 0, 4, 7], // Bm7
        [-7, -3, 0, 4], // Gmaj7
      ],
      bassPattern: [-12, -17, -15, -19],
      drumStyle: 'anthem',
      waveform: 'triangle',
      filterCutoffHz: 1600,
    },
  },
  {
    id: 'track-messi-night',
    title: 'Camp Nou Rain (Stream Chill)',
    artist: 'Nishan Listening Deck',
    albumOrContext: 'Late-Night CAD & Watchalong Loop',
    mood: 'Stream Chill',
    durationSec: 224,
    palette: ['#1E4F46', '#0F1716'],
    inspirationNote: 'Soft electric piano loop playing softly under live YouTube engineering streams.',
    synth: {
      bpm: 78,
      keyRootHz: 246.94, // B3
      chords: [
        [0, 3, 7, 10], // Bm7
        [-5, -2, 2, 5], // F#m7
        [-4, 0, 3, 7], // Gmaj7
        [-7, -3, 0, 4], // Em7
      ],
      bassPattern: [-12, -17, -16, -19],
      drumStyle: 'lofi',
      waveform: 'sine',
      filterCutoffHz: 980,
    },
  },
];
