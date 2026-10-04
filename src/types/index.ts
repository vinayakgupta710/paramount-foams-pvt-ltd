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
   * Complete <title> for this page, replacing the `%s | Paramount Foams Pvt Ltd`
   * template rather than feeding it. Set it when the display `name` is
   * brand-first, because a title has to lead with the term a buyer actually
   * types. `name` stays the display string for the H1, breadcrumbs, cards, and
   * Product JSON-LD, so changing this does not touch the visible page.
   *
   * Keep the whole string under about 60 characters. Google truncates past
   * that, and the part it cuts is the end.
   */
  seoTitle?: string;
  /**
   * Target search terms for this entity. No longer rendered anywhere: the
   * meta keywords tag was removed on 21 Aug 2026 because search engines ignore
   * it. Kept as content-planning input, since these terms still need to be
   * worked into the title, H1, and body copy of the matching page, which is
   * what actually ranks. Full inventory in docs/seo-keywords.txt.
   */
  keywords?: string[];
  /**
   * Buyer questions answered on the product page and emitted as FAQPage
   * structured data. These exist mainly to match the long-tail, question-shaped
   * queries a specifier actually types, which is where a new domain can realistically
   * compete. Note that Google restricted FAQ rich results to authoritative
   * health and government sites in 2023, so treat the markup as a bonus and
   * the on-page answers as the real value.
   */
  faqs?: ProductFaq[];
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  /**
   * Long-form copy shown above the product grid. Category pages were a hero
   * plus a grid of cards, which gave a crawler almost nothing to rank: the
   * only text was product names already covered better by the product pages
   * themselves. Each paragraph here should help a buyer actually choose.
   */
  intro?: string[];
  /**
   * Complete <title> for this page, replacing the `%s | Paramount Foams Pvt Ltd`
   * template rather than feeding it. Set it when the display `name` is
   * brand-first, because a title has to lead with the term a buyer actually
   * types. `name` stays the display string for the H1, breadcrumbs, cards, and
   * Product JSON-LD, so changing this does not touch the visible page.
   *
   * Keep the whole string under about 60 characters. Google truncates past
   * that, and the part it cuts is the end.
   */
  seoTitle?: string;
  /**
   * Target search terms for this entity. No longer rendered anywhere: the
   * meta keywords tag was removed on 21 Aug 2026 because search engines ignore
   * it. Kept as content-planning input, since these terms still need to be
   * worked into the title, H1, and body copy of the matching page, which is
   * what actually ranks. Full inventory in docs/seo-keywords.txt.
   */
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
  /**
   * The one property that dominates in this sector, shown on the application
   * card. Every sector uses the same base foam, so what actually differs is
   * which of its properties the job leans on, and that is the useful thing to
   * tell a buyer scanning the grid.
   */
  dominantConstraint?: string;
  image: string;
  gallery?: string[];
  linkedProductSlugs: string[];
  useCases: string[];
  comparison?: ApplicationComparison;
  /**
   * Target search terms for this entity. No longer rendered anywhere: the
   * meta keywords tag was removed on 21 Aug 2026 because search engines ignore
   * it. Kept as content-planning input, since these terms still need to be
   * worked into the title, H1, and body copy of the matching page, which is
   * what actually ranks. Full inventory in docs/seo-keywords.txt.
   */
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
