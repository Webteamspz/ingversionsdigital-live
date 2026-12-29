import { useState } from "react";
import PricingHero from "../../components/PricingHero/PricingHero";
import PricingPlans from "../../components/PricingPlans/PricingPlans";
import PricingFAQ from "../../components/PricingFAQ/PricingFAQ";

import Layout from "../../layouts/Layout";
import PricingCompare from "../../components/Pricing/Pricing";
import PricingAI from "../../components/PricingAI/PricingAI";
import PricingBottomCta from "../../components/PricingBottomCta/PricingBottomCta";
import CaseResults from "../../components/CaseResults/CaseResults";
import ToolsMarquee from "../../components/ToolsMarquee/ToolsMarquee";
import SEO from "../../components/SEO/SEO";
import seo from "../../data/seoData";

const Pricing = () => {
  const [track, setTrack] = useState("brands");

  return (
    <>
      <SEO {...seo.pricing} />
      <Layout header={1} footer={1}>
        <div className="pricingPage">
          <PricingHero track={track} setTrack={setTrack} />
          <PricingPlans track={track} />
          <ToolsMarquee />
          <CaseResults ctaLoc="Pricing Results" />
          <PricingCompare track={track} />
          <PricingAI />
          <PricingFAQ />
          <PricingBottomCta />
        </div>
      </Layout>
    </>
  );
};

export default Pricing;
