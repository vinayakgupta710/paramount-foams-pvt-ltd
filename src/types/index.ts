export type CategorySlug =
  | 'sports-fitness'
  | 'agricultural'
  | 'kids-education'
  | 'insulation-thermal'
  | 'construction-waterproofing'
  | 'adhesives-coatings'
  | 'automotive-oem';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ParameterTableRow {
  label: string;
  values: string[];
}

export interface ParameterTable {
  title?: string;
  caption?: string;
  headers: string[];
  rows: ParameterTableRow[];
}

/** One question-and-answer pair shown on a product page. */
export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  /**
   * 'consumer' lists a retail product (mats, pool covers) apart from the
   * industrial range in the navigation and catalogue. Does not change the URL.
   */
  audience?: 'consumer';
  /** One short line of headline specs, shown in the mega-menu. */
  quickSpec?: string;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  parameterTable?: ParameterTable;
  features: string[];
  applicationSlugs: string[];
  cataloguePdf?: string;
  image: string;
  gallery?: string[];
  /**
   * Full <title>, replacing the layout template. Use it when `name` is
   * brand-first, so the title leads with the term buyers search. Keep it under
   * about 60 characters.
   */
  seoTitle?: string;
  /** Target search terms, for planning only; not rendered. See docs/seo-keywords.txt. */
  keywords?: string[];
  /** Buyer questions shown on the product page and emitted as FAQPage structured data. */
  faqs?: ProductFaq[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  /** Copy shown above the product grid. Each paragraph should help a buyer choose. */
  intro?: string[];
  /**
   * Full <title>, replacing the layout template. Use it when `name` is
   * brand-first, so the title leads with the term buyers search. Keep it under
   * about 60 characters.
   */
  seoTitle?: string;
  /** Target search terms, for planning only; not rendered. See docs/seo-keywords.txt. */
  keywords?: string[];
}

export interface ApplicationComparison {
  title: string;
  alternativeLabel: string;
  alternativePoints: string[];
  ourLabel: string;
  ourPoints: string[];
}

export interface Application {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Two-line summary for cards on the home page and industries grid. Keep under about 110 characters. */
  summary?: string;
  /** The foam property that matters most in this sector, shown on the application card. */
  dominantConstraint?: string;
  image: string;
  gallery?: string[];
  linkedProductSlugs: string[];
  useCases: string[];
  comparison?: ApplicationComparison;
  /** Target search terms, for planning only; not rendered. See docs/seo-keywords.txt. */
  keywords?: string[];
}

/** One titled block of prose inside a guide. */
export interface GuideSection {
  heading: string;
  paragraphs: string[];
  points?: string[];
}

/** A numbered "how to fix it" step on a problem guide. */
export interface GuideStep {
  label: string;
  title: string;
  body: string;
}

export interface GuideComparisonRow {
  label: string;
  ours: string;
  theirs: string;
}

/** The side-by-side table and "choose which when" lists on a comparison guide. */
export interface GuideComparison {
  ourLabel: string;
  theirLabel: string;
  rows: GuideComparisonRow[];
  chooseOurs: string[];
  chooseTheirs: string[];
}

/**
 * A plain-language guide under /guides, for buyers who search by problem or who
 * compare XLPE with another material. Stay honest about where the other
 * material is the better choice.
 */
export interface Guide {
  slug: string;
  kind: 'problem' | 'comparison';
  /** H1, card title, and breadcrumb label. */
  title: string;
  /** Complete <title>, replacing the layout template. Keep under ~60 chars. */
  seoTitle: string;
  /** Meta description, hero subtitle, and card summary. */
  description: string;
  image: string;
  /** Three or four bullets answering the question outright, shown first. */
  shortAnswer: string[];
  intro: string[];
  steps?: GuideStep[];
  comparison?: GuideComparison;
  sections: GuideSection[];
  productSlugs: string[];
  /** Applications pages that should link back to this guide. */
  applicationSlugs: string[];
  relatedSlugs: string[];
  faqs: ProductFaq[];
  /** Target search terms, for planning only; not rendered. */
  keywords?: string[];
}

export interface QualityStandard {
  code: string;
  name: string;
  description: string;
  type: 'in-house' | 'third-party';
  /** Verified outcome from an accredited test report, e.g. "PASS" or "Class 0". */
  result?: string;
  /** True when the result comes from a NABL-accredited laboratory report. */
  accredited?: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}
