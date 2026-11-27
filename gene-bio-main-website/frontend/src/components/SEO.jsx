
import { Helmet } from "react-helmet-async";

const SEO = ({
  title,
  description,
  canonical,
  keywords = "",
  image = "https://genebiohealthcare.com/genebio-logo.png",
  type = "website",
}) => {
  const siteUrl = "https://genebiohealthcare.com";

  const pageUrl = `${siteUrl}${canonical}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={pageUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="GeneBio Healthcare" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;
