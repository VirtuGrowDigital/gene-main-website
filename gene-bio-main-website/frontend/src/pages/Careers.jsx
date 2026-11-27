
import CareerHero from "../components/CareerHero";
import CareerValues from "../components/CareerValues";
import CultureSection from "../components/CultureSection";
import BenefitsSection from "../components/BenefitsSection";
import OpenRoles from "../components/OpenRoles";
import HiringJourney from "../components/HiringJourney";
import CareerGallery from "../components/CareerGallery";
import CareerCTA from "../components/CareerCTA";

import Footer from "../components/Footer";

import SEO from "../components/SEO";

export default function Career() {
  return (
    <>
      <SEO
        title="Careers at GeneBio Healthcare | Join Our Team"
        description="Explore career opportunities at GeneBio Healthcare. Discover our work culture, company values, employee benefits and current openings in the diagnostic healthcare industry."
        canonical="/careers"
        keywords="GeneBio Healthcare Careers, Healthcare Jobs, Diagnostic Industry Jobs, Medical Manufacturing Careers, Careers in IVD"
      />

      <CareerHero />

      <CareerValues />

      <CultureSection />

      <BenefitsSection />

      <OpenRoles />

      <HiringJourney />

      <CareerGallery />

      <CareerCTA />

      <Footer />
    </>
  );
}
