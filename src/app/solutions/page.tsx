import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ProductsCatalogue } from '@/components/products/ProductsCatalogue';
import { ProseIntro } from '@/components/layout/ProseIntro';
// import { ProductRecommender } from '@/components/products/ProductRecommender';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Solutions';
const DESCRIPTION =
  'Browse our complete range of cross-linked PE foam solutions across construction, automotive, HVAC, packaging, and sports and leisure applications.';

const INTRO = [
  'Everything we make starts from the same base material, a closed-cell cross-linked polyethylene foam, and is then tuned to a duty. That is why the catalogue is organised by what the foam has to do rather than by product name: thermal and sound insulation for building services and industry, sports and fitness for cushioning and water leisure, and kids and education for safe play surfaces.',
  'Three questions decide the grade in almost every enquiry. First, how thick can it be, because that rules between chemically cross-linked XPE at 2 to 12 mm single layer and electron-beam cross-linked IXPE which starts at 0.15 mm. Second, what temperature and fire rating does the specification demand, since the grades carrying BS 476 Part 7 Class 1 and BS 476 Part 6 Class O are a subset of the range. Third, does it need a facing: bare foam for concealed work, aluminium foil where radiant heat or vapour is the problem, and a UV barrier film for anything left exposed outdoors.',
  'Density follows from those answers rather than leading them. Foaming ratio sets density, and density moves hardness, tensile strength, and thermal conductivity together, from a soft 28 kg/m3 duct wrap through to a 125 kg/m3 gasketing grade. If you tell us the application, the operating temperature, and the standard you are being held to, we will name the grade rather than asking you to work back from a spec sheet.',
  'Sheets, rolls, tubes, and finished products all ship from our Sonipat plant, and every grade is tested in house and validated by NABL-accredited third-party laboratories before it leaves. Custom widths, colours, thicknesses, and laminations are standard work for us rather than exceptions.',
];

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
      <section className="bg-surface py-16">
        <Container size="wide" className="space-y-10">
          <ProseIntro heading="How to choose a foam grade" paragraphs={INTRO} />
          {/* <ProductRecommender /> */}
          <ProductsCatalogue />
        </Container>
      </section>
    </>
  );
}
