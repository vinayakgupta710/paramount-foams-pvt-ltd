import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ProductsCatalogue } from '@/components/products/ProductsCatalogue';
import { GradeGuide } from '@/components/products/GradeGuide';
import { SpecMatrix } from '@/components/products/SpecMatrix';
import { SectionHeading } from '@/components/ui/SectionHeading';
// import { ProductRecommender } from '@/components/products/ProductRecommender';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Products';
const DESCRIPTION =
  'Browse our complete range of XPE, XLPE and IXPE cross-linked PE foam products for HVAC, PEB and construction, automotive, packaging, and sport, plus our consumer mats.';


export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/products',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Catalogue"
        title="Foam products, engineered to spec"
        subtitle="Browse by category or filter to match a precision-engineered foam to the demands of your application."
      />
      <GradeGuide />

      <section className="bg-surface pt-16" aria-label="Engineering spec matrix">
        <Container size="wide">
          <SectionHeading
            eyebrow="Spec matrix"
            title="Filter the industrial range by specification"
            subtitle="Narrow the grades by density, thickness, temperature, fire rating, cell structure, and lamination, then tick up to three to compare side by side."
            align="left"
            className="mb-8"
          />
          <SpecMatrix />
        </Container>
      </section>

      <section className="bg-surface py-16">
        <Container size="wide" className="space-y-10">
          {/* <ProductRecommender /> */}
          <ProductsCatalogue />
        </Container>
      </section>
    </>
  );
}
