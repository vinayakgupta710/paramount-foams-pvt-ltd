import type { Metadata } from 'next';
import { BRAND_KEYWORDS, buildKeywords } from '@/lib/site';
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
  keywords: buildKeywords(
    [
      'XPE foam',
      'XLPE foam',
      'IXPE foam',
      'ultra thin IXPE foam',
      'thermal and duct insulation foam',
      'pipe insulation foam',
      'open cell polyolefin foam',
      'oxide acetate foam',
      'oxide-acetate foam',
      'camping mat',
      'floating mat',
      'shock pad',
      'pool cover',
      'play mat',
      'foam tape',
      'ESD foam',
      'packaging foam',
      'HVAC insulation foam',
      'PEB roof insulation',
      'automotive NVH foam',
    ],
    BRAND_KEYWORDS,
  ),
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
