import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ProductsCatalogue } from '@/components/products/ProductsCatalogue';
import { GradeGuide } from '@/components/products/GradeGuide';
// import { ProductRecommender } from '@/components/products/ProductRecommender';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Solutions';
const DESCRIPTION =
  'Browse our complete range of cross-linked PE foam solutions across construction, automotive, HVAC, packaging, and sports and leisure applications.';


export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/solutions',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Catalogue"
        title="Foam solutions, engineered to spec"
        subtitle="Browse by category or filter to match a precision-engineered foam to the demands of your application."
      />
      <GradeGuide />

      <section className="bg-surface py-16">
        <Container size="wide" className="space-y-10">
          {/* <ProductRecommender /> */}
          <ProductsCatalogue />
        </Container>
      </section>
    </>
  );
}
