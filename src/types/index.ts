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
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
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
  image: string;
  gallery?: string[];
  linkedProductSlugs: string[];
  useCases: string[];
  comparison?: ApplicationComparison;
}

export interface QualityStandard {
  code: string;
  name: string;
  description: string;
  type: 'in-house' | 'third-party';
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}
