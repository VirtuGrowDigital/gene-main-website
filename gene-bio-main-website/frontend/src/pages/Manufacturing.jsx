import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ManufacturingHero from "../components/ManufacturingHero";
import PrecisionScale from "../components/PrecisionScale";
import ManufacturingFeatures from "../components/ManufacturingFeatures";
import ComplianceSection from "../components/ComplianceSection";
import ManufacturingCTA from "../components/ManufacturingCTA";

import SEO from "../components/SEO";

export default function Manufacturing() {
  return (
    <>
      <SEO
        title="IVD Diagnostic Kit Manufacturing | GeneBio Healthcare"
        description="Explore GeneBio Healthcare's IVD manufacturing capabilities, diagnostic kit production infrastructure, precision processes and quality compliance standards."
        canonical="/company/manufacturing"
      />

      <Navbar />

      <ManufacturingHero />

      <PrecisionScale />

      <ManufacturingFeatures />

      <ComplianceSection />

      <ManufacturingCTA />

      <Footer />
    </>
  );
}