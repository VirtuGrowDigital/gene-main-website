
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TrustBar from "../components/TrustBar";

import CertificationsHero from "../components/CertificationsHero";
import QualityCredentials from "../components/QualityCredentials";
import ValidationProtocols from "../components/ValidationProtocols";
import RegulatoryVault from "../components/RegulatoryVault";

import SEO from "../components/SEO";

export default function Certifications() {
  return (
    <>
      <SEO
        title="Quality Certifications & Compliance | GeneBio Healthcare"
        description="Explore GeneBio Healthcare's quality credentials, manufacturing compliance, validation protocols and regulatory documentation for diagnostic healthcare products."
        canonical="/company/certifications"
        keywords="GeneBio Healthcare Certifications, Diagnostic Quality Control, IVD Quality Standards, Diagnostic Manufacturing Compliance, Quality Assurance"
      />

      <Navbar />

      <CertificationsHero />

      <QualityCredentials />

      <ValidationProtocols />

      <RegulatoryVault />

      <TrustBar />

      <Footer />
    </>
  );
}
