import AboutClient from "../componnet/AboutClient";

export const metadata = {
  title: "Best Digital Marketing Minds Behind Your Online Success | Leading Digital Marketing Agency in Delhi NCR",
  description:
    "Empowering brands with top-tier digital marketing strategies that drive growth and deliver results.",
  keywords:
    "Best Digital Marketing Minds Behind Your Online Success, The Best Digital Marketing Partner for You",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.sunceadtech.com/about",
  },
  openGraph: {
    title: "Best Digital Marketing Minds Behind Your Online Success | Leading Digital Marketing Agency in Delhi NCR",
    description:
      "Empowering brands with top-tier digital marketing strategies that drive growth and deliver results.",
    url: "https://www.sunceadtech.com/about",
    siteName: "Sunceadtech",
    images: [
      {
        url: "https://www.sunceadtech.com/og-image-about.png",
        width: 1200,
        height: 630,
        alt: "Best Digital Marketing Company In Delhi",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Digital Marketing Minds Behind Your Online Success |  Leading Digital Marketing Agency in Delhi NCR",
    description:
      "Empowering brands with top-tier digital marketing strategies that drive growth and deliver results.",
    images: ["https://www.sunceadtech.com/og-image-about.png"],
  },
};
export default function AboutPage() {
  return <AboutClient />;
}
