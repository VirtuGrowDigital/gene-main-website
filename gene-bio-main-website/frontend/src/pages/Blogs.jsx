
import BlogHero from "../components/BlogHero";
import FeaturedArticle from "../components/FeaturedArticle";
import BlogCategories from "../components/BlogCategories";
import BlogGrid from "../components/BlogGrid";
import Footer from "../components/Footer";

import SEO from "../components/SEO";

export default function Blog() {
  return (
    <>
      <SEO
        title="Healthcare & Diagnostic Industry Blogs | GeneBio Healthcare"
        description="Explore GeneBio Healthcare blogs covering diagnostic testing, infectious diseases, medical technology, IVD products and healthcare industry insights."
        canonical="/resources/blogs"
        keywords="Healthcare Blogs, Diagnostic Industry News, IVD Articles, Medical Diagnostics, Diagnostic Testing, Healthcare Technology"
      />

      <BlogHero />

      <FeaturedArticle />

      <BlogCategories />

      <BlogGrid />

      <Footer />
    </>
  );
}
