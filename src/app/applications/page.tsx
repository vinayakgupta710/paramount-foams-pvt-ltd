import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ApplicationGrid } from '@/components/applications/ApplicationGrid';
import { ProseIntro } from '@/components/layout/ProseIntro';
import { applications } from '@/data/applications';
import { pageMetadata, SITE_NAME } from '@/lib/site';

const TITLE = 'Applications';
const DESCRIPTION =
  'Discover how Paramount Foams cross-linked PE foam is used across construction, automotive, HVAC, foam tape, ESD, packaging, and sports and leisure.';

const INTRO = [
  'The same closed-cell cross-linked polyethylene foam turns up in a warehouse roof, a car door panel, an electronics tray, and a swimming pool cover. That is not a marketing claim about versatility, it is a consequence of the material doing several things at once: insulating, blocking vapour, absorbing shock, and deadening noise. Which of those properties matters most is what changes from sector to sector, and it changes the grade we supply.',
  'In construction and pre-engineered metal buildings, the dominant load is radiant heat coming through the roof deck, so the answer is a foil-faced sheet fixed under or over the deck rather than simply a thicker foam. In HVAC, the problem is usually condensation on chilled surfaces, so vapour resistance and closed-cell integrity matter more than raw thickness. In automotive, weight and thin gauge dominate, which pushes the specification toward electron-beam cross-linked IXPE and away from the thicker chemical grades.',
  'Packaging and ESD work adds a different constraint again: the foam has to protect the part without generating or holding a charge, so conductive and anti-static grades replace the standard formulation. Foam tape converters care about surface consistency and die-cutting behaviour above all, because an inconsistent web wastes material on every run. Sports and leisure comes back to durability in water and cushioning that does not take a permanent set.',
  'Each application below sets out what the sector actually demands, which of our grades meets it, and where the material sits in the assembly. If your use case is not listed, it is very likely still within range: send us the operating conditions and the standard you are working to.',
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    path: '/applications',
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  }),
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Use Cases"
        title="Engineered for the way each sector works"
        subtitle="Across construction and HVAC, automotive interiors, foam tape, ESD packaging, and sport, our cross-linked PE foam is engineered to perform under real-world demands."
      />
      <section className="bg-surface py-16">
        <Container size="wide" className="space-y-10">
          <ProseIntro heading="How specification changes by sector" paragraphs={INTRO} />
          <ApplicationGrid applications={applications} />
        </Container>
      </section>
    </>
  );
}
