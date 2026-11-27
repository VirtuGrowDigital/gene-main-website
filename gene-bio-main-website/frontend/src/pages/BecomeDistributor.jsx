
import Navbar from "../components/Navbar";
import DistributorHero from "../components/DistributorHero";
import WhyPartner from "../components/WhyPartner";
import DistributorApplicationForm from "../components/DistributorApplicationForm";
import Footer from "../components/Footer";

import SEO from "../components/SEO";

export default function BecomeDistributor() {
  return (
    <>
      <SEO
        title="Become a Diagnostic Kit Distributor | GeneBio Healthcare"
        description="Partner with GeneBio Healthcare as a diagnostic product distributor. Connect with our team to discuss IVD products, distribution opportunities and business enquiries."
        canonical="/become-distributor"
        keywords="Diagnostic Kit Distributor, IVD Product Distributor, Diagnostic Products Distribution, Healthcare Distribution Partner"
      />

      <Navbar />

      <DistributorHero />

      <WhyPartner />

      <DistributorApplicationForm />

      <Footer />
    </>
  );
}
