import PortfoliClient from "../componnet/PortfolioClient";

export const metadata = {
  title:
    "Best Success Stories That Inspire | sunceadtech Portfolio of SEO, Ads & Creative Campaigns",
  description:
    "Discover how sunceadtech transformed brands with SEO, paid ads, and creative marketing campaigns. Explore our portfolio of websites, marketing success stories, and client reviews that prove our digital expertise.",
  keywords:
    "Best success stories digital Markrting In Delhi, Digital Marketing Case Studies, SEO Success Stories, Paid Ads Campaigns, Client Reviews, Website Design Portfolio, Creative Marketing Delhi NCR",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.sunceadtech.com/portfolio",
  },
  openGraph: {
    title:
      "Success Stories That Inspire | sunceadtech Portfolio of SEO, Ads & Creative Campaigns",
    description:
      "See how sunceadtech helped businesses grow digitally with SEO, paid ads, and creative marketing campaigns. Our portfolio highlights client success stories, websites, and 5-star reviews.",
    url: "https://www.sunceadtech.com/portfolio",
    siteName: "sunceadtech",
    images: [
      {
        url: "https://www.sunceadtech.com/og-image-portfolio.png", // replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "sunceadtech Portfolio - Digital Marketing Success Stories",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Success Stories That Inspire | sunceadtech Portfolio of SEO, Ads & Creative Campaigns",
    description:
      "Discover sunceadtech’s portfolio of SEO, paid ads, and creative marketing campaigns. Real client success stories and reviews that showcase our expertise.",
    images: ["https://www.sunceadtech.com/og-image-portfolio.png"], // same as OG image
  },
  icons: {
    icon: "/images/sun5.png", // your logo in public folder
  },
};

export default function PortfolioPage() {
  return <PortfoliClient />;
}
