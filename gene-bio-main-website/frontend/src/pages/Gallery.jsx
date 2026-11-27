
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import GalleryHero from "../components/GalleryHero";
import GalleryTabs from "../components/GalleryTabs";
import GalleryStats from "../components/GalleryStats";
import ManufacturingInfrastructure from "../components/ManufacturingInfrastructure";
import ResearchInnovation from "../components/ResearchInnovation";
import QualityControl from "../components/QualityControl";
import GlobalInnovations from "../components/GlobalInnovations";
import GlobalSupply from "../components/GlobalSupply";
import GalleryCTA from "../components/GalleryCTA";

import SEO from "../components/SEO";

export default function Gallery() {
  return (
    <>
      <SEO
        title="Diagnostic Kit Manufacturing Facility | GeneBio Healthcare"
        description="Explore GeneBio Healthcare's diagnostic manufacturing infrastructure, production facilities, research laboratories and quality control processes for IVD products."
        canonical="/company/gallery"
        keywords="Diagnostic Kit Manufacturing Facility, IVD Manufacturing Facility, Diagnostic Kit Production, Diagnostic Quality Control, Medical Diagnostic Manufacturing"
      />

      <Navbar />

      <GalleryHero />

      <GalleryTabs />

      <GalleryStats />

      <ManufacturingInfrastructure />

      <ResearchInnovation />

      <QualityControl />

      <GlobalInnovations />

      <GlobalSupply />

      <GalleryCTA />

      <Footer />
    </>
  );
}
