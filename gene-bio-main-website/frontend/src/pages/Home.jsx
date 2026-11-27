import AwardsCollage from "../components/AwardsCollage";
import ContactSection from "../components/ContactSection";
import DistributorCTA from "../components/DistributorCTA";
import Footer from "../components/Footer";
import GeneBioAdvantage from "../components/GeneBioAdvantage";
import GlobalDiagnostics from "../components/GlobalDiagnostics";
import GlobalPartners from "../components/GlobalPartners";
import HeroSection from "../components/HeroSection";
import ManufacturingExcellence from "../components/ManufacturingExcellence";
import ResearchDevelopment from "../components/ResearchDevelopment";
import TrustBar from "../components/TrustBar";
import TrustCompliance from "../components/TrustCompliance";

// SEO Component
import SEO from "../components/SEO";

const Home = () => {
  return (
    <>
      <SEO
        title="GeneBio Healthcare | IVD & Diagnostic Kit Manufacturer India"
        description="GeneBio Healthcare is an Indian IVD manufacturer offering rapid diagnostic test kits, ELISA assays, biochemistry reagents and diagnostic solutions for hospitals and laboratories."
        canonical="/"
      />

      <main>
        <HeroSection />
        <TrustBar />
        <GeneBioAdvantage />
        <AwardsCollage />
        {/* <InnovationSpotlight /> */}
        <ManufacturingExcellence />
        <ResearchDevelopment />
        <GlobalDiagnostics />
        <TrustCompliance />
        <GlobalPartners />
        <DistributorCTA />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
};

export default Home;