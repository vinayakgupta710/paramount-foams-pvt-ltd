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

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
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
  isInsulogy?: boolean;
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
}

export interface FoamSpec {
  label: string;
  value: string;
}

export interface FoamApplication {
  label: string;
  applicationSlug?: string;
}

export interface Foam {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  specs: FoamSpec[];
  features: string[];
  properties: string[];
  applications: FoamApplication[];
  image?: string;
  gallery?: string[];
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
