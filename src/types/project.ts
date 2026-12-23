export type ProjectFeature = readonly [title: string, body: string];

export interface ProjectRepository {
  readonly label: string;
  readonly url: `https://${string}`;
}

/** Identifiers supported by the architecture component, independent of route slugs. */
export type ArchitectureDiagram =
  'bookverse' | 'easy-buy' | 'swiftchat' | 'masa2o-ta7ady' | 'heimdall';

export interface ProjectScreenshot {
  readonly src: `/images/${string}`;
  readonly alt: string;
  readonly caption: string;
  readonly width: number;
  readonly height: number;
  /** Takes the full row; the others share a row at equal height. */
  readonly wide?: boolean;
}

export interface ProjectScreenshots {
  readonly source: `https://${string}`;
  readonly items: readonly ProjectScreenshot[];
}

export interface Project {
  readonly slug: string;
  readonly name: string;
  readonly category: string;
  readonly summary: string;
  readonly tech: readonly string[];
  readonly role: string;
  readonly scope: string;
  readonly status: string;
  readonly intro: string;
  readonly features: readonly ProjectFeature[];
  readonly architecture: string;
  readonly diagram: ArchitectureDiagram;
  readonly repos: readonly ProjectRepository[];
  /** Optional public demo, kept separate from the source repositories. */
  readonly demo?: ProjectRepository;
  readonly screenshots: ProjectScreenshots | null;
}
