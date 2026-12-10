export type ProjectStatus = "ongoing" | "upcoming" | "completed";

/** The three commercial sales stages shown as a badge row instead of the
 * generic construction status, since "Upcoming" alone doesn't tell a buyer
 * what action is actually available (EOI vs. a formal booking). */
export type SalesStage = "pre-launch" | "eoi-open" | "bookings-open";

export type ReraStatus = "registered" | "awaited";

export interface ProjectConfiguration {
  /** e.g. "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK" */
  label: string;
  carpetAreaSqftMin: number;
  carpetAreaSqftMax: number;
  /** Leave both price fields undefined when no confirmed price list exists — the UI shows "Price on request" instead of a guess. */
  priceMinInr?: number;
  priceMaxInr?: number;
}

export interface FloorPlan {
  label: string;
  /** One or more layout variants for this configuration (e.g. different unit
   * orientations within the same "2 BHK") — always at least one image. */
  images: string[];
}

export interface ProjectImages {
  hero: string;
  gallery: string[];
  /** Optional, index-aligned captions for `gallery` (e.g. "Clubhouse"). */
  galleryLabels?: string[];
}

export interface ProjectLocation {
  address: string;
  locality: string;
  city: string;
  pincode: string;
  lat: number;
  lng: number;
}

export interface AmenityGroup {
  category: string;
  items: string[];
}

export type LandmarkCategory =
  | "IT Park"
  | "Metro"
  | "Railway"
  | "Hospital"
  | "School"
  | "Road"
  | "Shopping"
  | "Upcoming";

export interface NearbyLandmark {
  category: LandmarkCategory;
  name: string;
  /** Human-readable distance, e.g. "6 km" — never a fabricated drive-time minute figure. */
  distance: string;
}

export interface SpecificationGroup {
  category: string;
  /** Empty until confirmed with the builder — components render a "pending" state, not an invented spec. */
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BuilderInfo {
  overview?: string;
  yearsInBusiness?: number;
  completedProjects?: number;
  ongoingProjects?: number;
  awards?: string[];
}

export interface InvestReason {
  title: string;
  body: string;
}

export interface ConstructionUpdate {
  percentComplete?: number;
  milestones?: string[];
  lastUpdated?: string;
}

export interface Project {
  slug: string;
  name: string;
  builder: string;
  status: ProjectStatus;
  tagline: string;
  description: string;
  reraStatus: ReraStatus;
  /** Only populate once confirmed directly with the builder; leave undefined while reraStatus is "awaited". */
  reraId?: string;
  /** RERA acknowledgement number issued on application (before/alongside registration). */
  reraAckId?: string;
  /** Link to the state RERA portal where buyers can verify the registration. */
  reraUrl?: string;
  configurations: ProjectConfiguration[];
  totalAreaAcres: number;
  totalUnits: number;
  totalTowers: number;
  /** Undefined unless a specific open-space percentage has been confirmed — components skip the pull-stat rather than guessing. */
  openSpacePercent?: number;
  /** Undefined unless a specific clubhouse size has been confirmed — components skip the pull-stat rather than guessing. */
  clubhouseAreaSqft?: number;
  /** Undefined unless a specific amenities count has been confirmed — components skip the pull-stat rather than guessing. */
  amenitiesCount?: number;
  possessionDate: string;
  possessionConfirmed: boolean;
  amenities: AmenityGroup[];
  images: ProjectImages;
  floorPlans: FloorPlan[];
  location: ProjectLocation;
  nearbyLandmarks: NearbyLandmark[];
  specifications: SpecificationGroup[];
  faqs: FaqItem[];
  /** Undefined until real builder credentials are confirmed — components show a "pending" state. */
  builderInfo?: BuilderInfo;
  /** Undefined for pre-construction projects — components skip rendering the section entirely. */
  constructionUpdate?: ConstructionUpdate;
  /** Highlight-card values; undefined renders a "Pending" card rather than a guess. */
  floors?: string;
  parking?: string;
  security?: string;
  powerBackup?: string;
  /** Overview section heading; falls back to a generic one. */
  overviewTitle?: string;
  /** Amenities section intro; falls back to a generic one built from the counts. */
  amenitiesIntro?: string;
  /** Project-specific "Why Invest" points — the section is hidden when empty. */
  whyInvest?: InvestReason[];
  /** Search-snippet overrides; buildProjectSeoMeta builds them from the data when undefined. */
  seoTitle?: string;
  seoDescription?: string;
  featured: boolean;
}
