import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { FoamGrid } from '@/components/foams/FoamGrid';
import { foams } from '@/data/foams';

export const metadata: Metadata = {
  title: 'Raw Materials',
  description:
    'The range of cross-linked polyolefin foams Paramount Foams manufactures: XPE, IXPE, IXPP, ESD, thermal and acoustic insulation grades.',
};

export default function RawMaterialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Foam Types"
        title="Cross-Linked Polyolefin Foams"
        subtitle="The range of foam materials we manufacture, from general-purpose XPE to ultra-thin films, conductive grades, and laminated insulation systems."
      />
      <section className="bg-surface py-16">
        <Container size="wide">
          <FoamGrid foams={foams} />
        </Container>
      </section>
    </>
  );
}
