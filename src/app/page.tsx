import React from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { UsualFixesSection } from "@/components/UsualFixesSection";
import { CaseMethodSection } from "@/components/CaseMethodSection";
import { OffersSection } from "@/components/OffersSection";
import { TimelineSection } from "@/components/TimelineSection";
import { ProofSection } from "@/components/ProofSection";
import { GuaranteeSection } from "@/components/GuaranteeSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { ScrollRibbon } from "@/components/ScrollRibbon";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="relative flex-1 overflow-x-clip">
        <ScrollRibbon />
        <Hero />
        <ProblemSection />
        <UsualFixesSection />
        <CaseMethodSection />
        <OffersSection />
        <TimelineSection />
        <ProofSection />
        <GuaranteeSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaAndFooter />
      </main>
    </>
  );
}
