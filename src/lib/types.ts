import type { PortableTextBlock } from "next-sanity";

export type CTA = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "dark" | "text";
};

export type FAQ = {
  question: string;
  answer: string;
};

export type RichMedia =
  | {
      type: "video";
      provider: "youtube" | "vimeo" | "upload";
      title: string;
      url?: string;
      description?: string;
      thumbnail?: string;
      thumbnailAlt?: string;
      captionsUrl?: string;
      transcript?: string;
    }
  | {
      type: "image";
      title: string;
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: "gallery";
      title: string;
      items: Array<{ src: string; alt: string; caption?: string }>;
    };

export type LinkedInRecommendation = {
  name: string;
  role: string;
  date: string;
  excerpt: string;
  proofPoint: string;
  serviceSlugs: string[];
};

export type ClientProofQuote = {
  name: string;
  role: string;
  company: string;
  companyUrl: string;
  quote: string;
  proofPoint: string;
  personImage: string;
  personImageAlt: string;
  brandLogo: string;
  brandLogoAlt: string;
};

export type Service = {
  title: string;
  slug: string;
  status?: "published" | "draft";
  noIndex?: boolean;
  shortDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  audience: string[];
  problemsSolved: string[];
  whenToUse: string[];
  howEssentialWorks: string[];
  mistakes: string[];
  processEyebrow?: string;
  processHeading?: string;
  processIntro?: string;
  processSteps?: Array<{ title: string; description: string }>;
  leadershipStages?: Array<{
    title: string;
    label: string;
    paragraphs: string[];
  }>;
  evidenceAreas?: Array<{ title: string; description: string }>;
  advisoryAreas?: Array<{ title: string; description: string }>;
  marketFitEyebrow?: string;
  marketFitHeading?: string;
  judgementEyebrow?: string;
  judgementHeading?: string;
  faqs: FAQ[];
  relatedServiceSlugs: string[];
  relatedInsightSlugs: string[];
  relatedCaseStudySlugs: string[];
  cta: CTA;
  ctaHeading?: string;
  ctaText?: string;
  searchSummary: string;
  searchPhrases: string[];
  seoTitle: string;
  metaDescription: string;
  updatedDate?: string;
};

export type Insight = {
  title: string;
  slug: string;
  status: "published" | "draft";
  noIndex?: boolean;
  category: string;
  cardCategory?: string;
  excerpt: string;
  cardExcerpt?: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  author: string;
  body: Array<{ heading: string; content: string[] }>;
  portableBody?: PortableTextBlock[];
  pullQuote?: string;
  faqs: FAQ[];
  relatedServiceSlugs: string[];
  relatedInsightSlugs: string[];
  media?: RichMedia;
  ctaHeading?: string;
  ctaText?: string;
  seoTitle: string;
  metaDescription: string;
};

export type CaseStudy = {
  searchStory?: import("./havas-search-story").CaseStudySearchStory;
  title: string;
  slug: string;
  status: "published" | "draft";
  noIndex?: boolean;
  clientType: string;
  sector: string;
  roleHired: string;
  serviceSlug: string;
  challengeSummary: string;
  clientContext: string;
  hiringChallenge: string;
  whyHard: string;
  businessProblem: string;
  whyHireMattered: string;
  whatMadeItTricky: string;
  whatKindOfPerson: string;
  approach: string[];
  process: string;
  outcome: string;
  whatChangedHeading?: string;
  whatChanged: string;
  impactHeading?: string;
  impact: string;
  quote?: string;
  essentialView?: string[];
  ctaHeading?: string;
  ctaText?: string;
  ctaLabel?: string;
  proofLogo?: string;
  proofLogoAlt?: string;
  proofLinkedInUrl?: string;
  proofLinkedInLabel?: string;
  externalSourceUrl?: string;
  externalSourceLabel?: string;
  featured: boolean;
  seoTitle: string;
  metaDescription: string;
  updatedDate?: string;
};

export type SalarySnapshot = {
  title: string;
  slug: string;
  status: "published" | "draft";
  noIndex?: boolean;
  contentFormat?: "snapshot" | "guide_landing_page";
  quarter: string;
  market: string;
  intro: string;
  commentary: string[];
  rows: Array<{
    role: string;
    low: string;
    mid: string;
    high: string;
    notes: string;
  }>;
  hiringNotes: string[];
  candidateAvailability: string[];
  takeaways: string[];
  seoTitle: string;
  metaDescription: string;
  updatedDate?: string;
};

export type Job = {
  externalJobId?: string;
  title: string;
  slug: string;
  status: "draft" | "live" | "closed";
  noIndex?: boolean;
  salaryRange: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  salaryPeriod: "annual" | "daily" | "hourly" | "fixed" | "to_be_confirmed";
  salaryVisibility:
    "public_range" | "indicative_range" | "confidential" | "to_be_confirmed";
  rateMin?: number;
  rateMax?: number;
  ratePeriod:
    "daily" | "hourly" | "weekly" | "monthly" | "fixed" | "to_be_confirmed";
  salary: string;
  salaryStatus: "verified" | "indicative" | "unverified";
  salaryTransparencyNote: string;
  hiringOrganizationName?: string;
  postingRepresentation?: "recruiter" | "employer";
  location: string;
  locationRegion?: string;
  locationStreetAddress?: string;
  locationPostalCode?: string;
  officeLocation: string;
  workingPattern: string;
  hybridPattern: string;
  remotePossible: "yes" | "limited" | "no" | "to_be_confirmed";
  hybrid: string;
  hybridReality: string;
  locationExpectation: string;
  travelExpectation: string;
  employmentType: string;
  sector: string;
  specialism: string;
  roleType: string;
  seniority: string;
  agencyOrClientSide: "agency" | "client-side" | "either" | "to_be_confirmed";
  whyRoleExists: string;
  whyThisRoleMatters: string;
  successInThreeMonths: string;
  successInSixMonths: string;
  successInTwelveMonths: string;
  summary: string;
  description: string[];
  davidsTake: string[];
  responsibilities: string[];
  mustHaves: string[];
  niceToHaves: string[];
  whatGoodLooksLike: string[];
  requirements: string[];
  benefits: string[];
  interviewSteps: string[];
  interviewProcessConfirmed: "confirmed" | "indicative" | "to_be_confirmed";
  interviewProcess: string[];
  processOverview: string;
  processSteps: string[];
  expectedTimeline: string;
  taskRequired: "yes" | "no" | "possible" | "to_be_confirmed";
  presentationRequired: "yes" | "no" | "possible" | "to_be_confirmed";
  firstStageFormat: string;
  finalStageFormat: string;
  feedbackExpectation: string;
  applicationReviewTimeframe: string;
  applicationProcess: string[];
  applicationProcessNotes: string;
  applicationNotes: string;
  candidatePrivacyNote: string;
  candidateDataHandling: string;
  quickQuestionEnabled: boolean;
  whatsappQuestionEnabled: boolean;
  quickQuestionRoute: string;
  applicationCta: CTA;
  applicationEmail: string;
  applicationFormEnabled?: boolean;
  postedDate: string;
  publishedDate: string;
  updatedDate: string;
  closingDate?: string;
  seoTitle: string;
  metaDescription: string;
};
