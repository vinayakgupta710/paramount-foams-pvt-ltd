import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import { HeroSection } from '@/components/home/HeroSection';
// import { StatsBar } from '@/components/home/StatsBar';
// import { TrustedBySection } from '@/components/home/TrustedBySection';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { MaterialExplainer } from '@/components/home/MaterialExplainer';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { CTAStrip } from '@/components/home/CTAStrip';
import { TrustStrip } from '@/components/home/TrustStrip';
import { EngineeringFaq } from '@/components/home/EngineeringFaq';
import { IndustryExplorer } from '@/components/home/IndustryExplorer';

const TITLE = 'Paramount Foams Pvt Ltd - Engineering Excellence in XLPE Foam';
const DESCRIPTION =
  "One of India's first homegrown XPE insulation manufacturers, incorporated in 2000. Precision-engineered cross-linked PE foam for HVAC, construction, automotive, packaging, and sport, with bulk B2B supply.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({ path: '', title: TITLE, description: DESCRIPTION }),
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      {/* <TrustedBySection /> unverified placeholder logos, see TrustStrip */}
      {/* <StatsBar /> unverified figures, see TrustStrip */}
      <FeaturedCategories />
      <IndustryExplorer />
      <WhyUsSection />
      <MaterialExplainer />
      <EngineeringFaq />
      <CTAStrip />
    </>
  );
}
