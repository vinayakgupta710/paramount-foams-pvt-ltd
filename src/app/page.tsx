import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
// import { StatsBar } from '@/components/home/StatsBar';
// import { TrustedBySection } from '@/components/home/TrustedBySection';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { WhyUsSection } from '@/components/home/WhyUsSection';
import { CTAStrip } from '@/components/home/CTAStrip';

export const metadata: Metadata = {
  title: 'Paramount Foams Pvt Ltd - Engineering Excellence in XLPE Foam',
  description:
    "One of India's first homegrown XPE insulation manufacturers, incorporated in 2000. Precision-engineered cross-linked PE foam for HVAC, construction, automotive, packaging, and sport, with bulk B2B supply.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* <TrustedBySection /> */}
      {/* <StatsBar /> */}
      <FeaturedCategories />
      <WhyUsSection />
      <CTAStrip />
    </>
  );
}
