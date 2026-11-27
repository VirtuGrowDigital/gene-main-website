
import { useEffect } from "react";

import BulkPricingHero from "../components/BulkPricingHero";
import BenefitsGrid from "../components/BenefitsGrid";
import BulkInquirySection from "../components/BulkInquirySection";
import ManufacturingHighlight from "../components/ManufacturingHighlight";
import CertificationStrip from "../components/CertificationStrip";
import DistributionMap from "../components/DistributionMap";
import BulkFAQ from "../components/BulkFAQ";
import BulkCTA from "../components/BulkCTA";
import Footer from "../components/Footer";

import SEO from "../components/SEO";

export default function GetBulkPricing() {
  useEffect(() => {
    if (window.location.hash === "#bulk-inquiry") {
      const element = document.getElementById("bulk-inquiry");

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });

          window.history.replaceState(
            null,
            "",
            window.location.pathname
          );
        }, 100);
      }
    }
  }, []);

  return (
    <>
      <SEO
        title="Bulk Diagnostic Kit Pricing & Enquiries | GeneBio Healthcare"
        description="Contact GeneBio Healthcare for bulk diagnostic kit pricing, product requirements, institutional enquiries and diagnostic product supply opportunities."
        canonical="/get-bulk-pricing"
        keywords="Bulk Diagnostic Kit Pricing, Diagnostic Kit Bulk Orders, IVD Products Supplier India, Diagnostic Products Supplier, Medical Diagnostic Products"
      />

      <BulkPricingHero />

      <BenefitsGrid />

      <BulkInquirySection />

      <ManufacturingHighlight />

      <CertificationStrip />

      <DistributionMap />

      <BulkFAQ />

      <BulkCTA />

      <Footer />
    </>
  );
}
