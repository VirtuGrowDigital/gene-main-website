
import EventsHero from "../components/EventsHero";
import EventCategories from "../components/EventCategories";
import EventRoadmap from "../components/EventRoadmap";
import FeaturedEvent from "../components/FeaturedEvent";
import GallerySection from "../components/GallerySection";
import EventStats from "../components/EventStats";
import ConnectExperts from "../components/ConnectExperts";
import Footer from "../components/Footer";
import AwardsCollage from "../components/AwardsCollage";

import SEO from "../components/SEO";

export default function Events() {
  return (
    <>
      <SEO
        title="Healthcare Events & Exhibitions | GeneBio Healthcare"
        description="Explore GeneBio Healthcare's participation in healthcare exhibitions, diagnostic industry events, professional networking programmes and medical conferences."
        canonical="/events"
        keywords="GeneBio Healthcare Events, Diagnostic Industry Exhibitions, Healthcare Conferences, Medical Diagnostic Events, IVD Exhibitions"
      />

      <EventsHero />

      <EventCategories />

      <EventRoadmap />

      <AwardsCollage />

      <FeaturedEvent />

      <GallerySection />

      <EventStats />

      {/* <PastEventInsights /> */}

      <ConnectExperts />

      <Footer />
    </>
  );
}
