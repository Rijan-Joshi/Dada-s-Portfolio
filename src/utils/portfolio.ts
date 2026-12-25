import {
  EngineeringProject,
  MusicTrack,
  ProjectCategory,
  StreamCategory,
  StreamReplay,
  TrackMood,
} from '../data/portfolioData';

export type PageRoute = 'home' | 'work' | 'cv' | 'streams' | 'music';

const VALID_ROUTES: readonly PageRoute[] = ['home', 'work', 'cv', 'streams', 'music'];

export function parseRouteFromHash(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === '' || cleaned === 'top' || cleaned === 'home') return 'home';
  if ((VALID_ROUTES as readonly string[]).includes(cleaned)) {
    return cleaned as PageRoute;
  }
  return 'home';
}

export function formatRouteHash(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function isDarkPage(route: PageRoute): boolean {
  return route === 'home' || route === 'music';
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const rounded = Math.floor(seconds);
  const hrs = Math.floor(rounded / 3600);
  const mins = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;
  const paddedSecs = String(secs).padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${paddedSecs}`;
  }
  return `${mins}:${paddedSecs}`;
}

export function safeClampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0.7;
  return Math.min(1, Math.max(0, Number(value.toFixed(2))));
}

export function filterProjects(
  projects: EngineeringProject[],
  category: ProjectCategory
): EngineeringProject[] {
  if (category === 'All') return projects;
  return projects.filter((p) => p.category === category);
}

export function filterStreams(
  streams: StreamReplay[],
  category: StreamCategory
): StreamReplay[] {
  if (category === 'All') return streams;
  return streams.filter((s) => s.category === category);
}

export function filterTracks(
  tracks: MusicTrack[],
  mood: TrackMood
): MusicTrack[] {
  if (mood === 'All') return tracks;
  return tracks.filter((t) => t.mood === mood);
}

export function getNextTrackIndex(
  currentIndex: number,
  total: number,
  shuffle: boolean,
  direction: 1 | -1,
  randomValue = Math.random()
): number {
  if (total <= 0) return 0;
  if (total === 1) return 0;
  if (shuffle && direction === 1) {
    const safeRand = Math.min(0.999999, Math.max(0, randomValue));
    const offset = 1 + Math.floor(safeRand * (total - 1));
    return (currentIndex + offset) % total;
  }
  const next = (currentIndex + direction) % total;
  return next < 0 ? next + total : next;
}

export interface CvExportInput {
  honorific: string;
  fullName: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  twitter: string;
  youtube: string;
  summary: string;
  certification: {
    title: string;
    category: string;
    registrationNo: string;
    issuer: string;
    date: string;
  };
  projects: {
    title: string;
    role: string;
    doiUrl?: string;
    deliverables: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    gradeValue: string;
    gradeScale: string;
    eqfLevel: string;
    coursesLabel: string;
    courses: string[];
  }[];
  skills: { label: string; detail: string }[];
  recommendations: {
    name: string;
    role: string;
    quote: string;
    email: string;
    phone: string;
  }[];
}

export function buildCvPlainText(cv: CvExportInput): string {
  const lines: string[] = [];
  lines.push(`${cv.honorific} ${cv.fullName}`.toUpperCase());
  lines.push(cv.headline);
  lines.push(`${cv.location} | ${cv.phone} | ${cv.email}`);
  lines.push(`YouTube: ${cv.youtube} | X: ${cv.twitter}`);
  lines.push('');
  lines.push('ABOUT ME');
  lines.push(cv.summary);
  lines.push('');
  lines.push('LICENSE & REGISTRATION');
  lines.push(`${cv.certification.title} — ${cv.certification.category}`);
  lines.push(`${cv.certification.issuer} | Registration No: ${cv.certification.registrationNo} | ${cv.certification.date}`);
  lines.push('');
  lines.push('PROJECTS');
  for (const project of cv.projects) {
    lines.push(`${project.title} (${project.role})`);
    for (const d of project.deliverables) {
      lines.push(`- ${d}`);
    }
    if (project.doiUrl) {
      lines.push(`Link: ${project.doiUrl}`);
    }
    lines.push('');
  }
  lines.push('EDUCATION AND TRAINING');
  for (const edu of cv.education) {
    lines.push(`${edu.degree} (${edu.period})`);
    lines.push(`${edu.institution}, ${edu.location}`);
    lines.push(`${edu.coursesLabel}: ${edu.courses.join(', ')}`);
    lines.push(`Grade: ${edu.gradeValue} ${edu.gradeScale} | ${edu.eqfLevel}`);
    lines.push('');
  }
  lines.push('SKILLS');
  for (const skill of cv.skills) {
    lines.push(`- ${skill.detail}`);
  }
  lines.push('');
  lines.push('RECOMMENDATIONS');
  for (const rec of cv.recommendations) {
    lines.push(`${rec.name} (${rec.role})`);
    lines.push(`"${rec.quote}"`);
    lines.push(`Email: ${rec.email} | Phone: ${rec.phone}`);
  }
  return lines.join('\n');
}

export function safeReadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function safeWriteStringArray(key: string, values: string[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(values));
  } catch {
    // Ignore storage quota or private-browsing failures.
  }
}
