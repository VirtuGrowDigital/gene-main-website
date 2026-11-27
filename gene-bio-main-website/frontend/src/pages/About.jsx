
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import AboutHero from "../components/AboutHero";
import CompanyIntro from "../components/CompanyIntro";
import MissionVision from "../components/MissionVision";
import InnovationTimeline from "../components/InnovationTimeline";
import GlobalNetworkCTA from "../components/GlobalNetworkCTA";

import SEO from "../components/SEO";

export default function About() {
  return (
    <>
      <SEO
        title="About GeneBio Healthcare | IVD Manufacturing Company India"
        description="Learn about GeneBio Healthcare, an Indian IVD company based in Lucknow, developing rapid diagnostic kits, ELISA assays and diagnostic solutions through research and manufacturing."
        canonical="/company/about"
        keywords="IVD Manufacturing Company in India, About GeneBio Healthcare, Diagnostic Manufacturing Company, IVD Company in Lucknow, Diagnostic Research and Development"
      />

      <Navbar />

      <AboutHero />

      <CompanyIntro />

      <MissionVision />

      <InnovationTimeline />

      <GlobalNetworkCTA />

      <Footer />
    </>
  );
}
