export interface SiteProfile {
  id: number;
  name: string;
  siteTitle: string;
  metaDescription: string;
  metaKeywords: string;
  roleHeadline: string;
  tagline: string;
  bioHtml: string;
  typedItems: string[];
  profileImageUrl: string;
  location: string;
  resumeSummary: string;
  resumeHighlights: string[];
}

export interface AboutInfoItem {
  id: number;
  columnSide: "left" | "right";
  label: string;
  value: string;
  href: string | null;
  sortOrder: number;
  isVisible: boolean;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  iconClass: string;
  showInHeader: boolean;
  showInContact: boolean;
  sortOrder: number;
  isVisible: boolean;
}

export interface CounterItem {
  id: number;
  label: string;
  targetValue: number;
  iconClass: string;
  sortOrder: number;
  isVisible: boolean;
}

export interface SkillBarItem {
  id: number;
  name: string;
  percentage: number;
  columnSide: "left" | "right";
  sortOrder: number;
  isVisible: boolean;
}

export interface SkillGroupItem {
  id: number;
  category: string;
  itemsText: string;
  sortOrder: number;
  isVisible: boolean;
}

export interface TechFocusItem {
  id: number;
  title: string;
  iconClass: string;
  colorHex: string;
  sortOrder: number;
  isVisible: boolean;
}

export type ResumeSectionType =
  | "experience"
  | "education"
  | "leadership"
  | "certification"
  | "publication";

export interface ResumeEntry {
  id: number;
  sectionType: ResumeSectionType;
  title: string;
  organization: string;
  period: string | null;
  description: string | null;
  bullets: string[];
  sortOrder: number;
  isVisible: boolean;
}

export interface ProjectItem {
  id: number;
  title: string;
  meta: string;
  iconClass: string;
  url: string | null;
  openInNewTab: boolean;
  bullets: string[];
  sortOrder: number;
  isVisible: boolean;
}

export interface PortfolioData {
  profile: SiteProfile;
  aboutInfo: AboutInfoItem[];
  socialLinks: SocialLink[];
  counters: CounterItem[];
  skillBars: SkillBarItem[];
  skillGroups: SkillGroupItem[];
  techFocusItems: TechFocusItem[];
  resumeEntries: ResumeEntry[];
  projects: ProjectItem[];
}

export const getApiBaseUrl = (): string =>
  (process.env.API_BASE_URL ?? import.meta.env.API_BASE_URL ?? "http://127.0.0.1:3000").replace(
    /\/+$/,
    ""
  );

let lastSuccessfulSnapshot: PortfolioData | null = null;

/**
 * Fetches live portfolio data from the Express + PostgreSQL backend API.
 * Never caches stale data when the API responds normally, so edits in the
 * database appear immediately on refresh.
 * If the API is temporarily unreachable, serves the last successful snapshot.
 */
export async function fetchPortfolio(): Promise<{
  data: PortfolioData | null;
  source: "api" | "snapshot-fallback" | "unavailable";
  error?: string;
}> {
  const apiUrl = `${getApiBaseUrl()}/api/portfolio`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(apiUrl, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`Backend responded with HTTP ${response.status}`);
    }

    const data = (await response.json()) as PortfolioData;
    lastSuccessfulSnapshot = data;
    return { data, source: "api" };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[portfolio] Failed to fetch ${apiUrl}: ${message}`);

    if (lastSuccessfulSnapshot) {
      console.warn("[portfolio] Serving last successful in-memory snapshot.");
      return { data: lastSuccessfulSnapshot, source: "snapshot-fallback", error: message };
    }

    return { data: null, source: "unavailable", error: message };
  }
}
