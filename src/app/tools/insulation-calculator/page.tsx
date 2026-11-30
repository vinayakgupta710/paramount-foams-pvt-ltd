import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { InsulationCalculator } from '@/components/tools/InsulationCalculator';
import { pageMetadata } from '@/lib/site';

const TITLE = 'Insulation Thickness & R-Value Calculator | Paramount Foams';
const DESCRIPTION =
  'Work out the XPE foam insulation thickness for a target R-value or U-value, and the material and rolls needed, for PEB metal roofs, HVAC ducts, RCC roofs, and walls.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  ...pageMetadata({ path: '/tools/insulation-calculator', title: TITLE, description: DESCRIPTION }),
};

export default function InsulationCalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering tools"
        title="Insulation thickness & R-value calculator"
        subtitle="Pick the application, enter your target R-value or U-value and the area, and get a starting thickness, material quantity, and roll count to send for a quote."
      />
      <section className="bg-surface py-16">
        <Container size="content">
          <InsulationCalculator />
        </Container>
      </section>
    </>
  );
}
