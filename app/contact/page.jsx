import ContactClient from "../componnet/ContactClient";

export const metadata = {
  title:
    "Contact To Best Digital Marketing Company In Delhi | Talk to the Best Digital Marketing Experts in Delhi NCR",
  description:
    "Get in touch with Sunceadtech today. Let’s discuss how our digital marketing solutions can accelerate your business growth.",
  keywords:
    "Contact To Best Digital Marketing Company In Delhi ,Talk to the Best Digital Marketing Experts in Delhi NCR",
  robots: "index, follow",
  canonical: "https://www.sunceadtech.com/contact",
  alternates: {
    canonical: "https://www.sunceadtech.com/contact",
  },
  openGraph: {
    title:
      "Contact To Best Digital Marketing Company In Delhi | Talk to the Best Digital Marketing Experts in Delhi NCR",
    description:
      "Get in touch with Sunceadtech today. Let’s discuss how our digital marketing solutions can accelerate your business growth.",
    url: "https://www.sunceadtech.com/contact",
    siteName: "Sunceadtech",
    images: [
      {
        url: "https://www.sunceadtech.com/og-image-contact.png",
        width: 1200,
        height: 630,
        alt: "Contact To Best Digital Marketing Company In Delhi",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Contact To Best Digital Marketing Company In Delhi | Talk to the Best Digital Marketing Experts in Delhi NCR",
    description:
      "Get in touch with Sunceadtech today. Let’s discuss how our digital marketing solutions can accelerate your business growth.",
    images: ["https://www.sunceadtech.com/og-image-contact.png"],
  },
  icons: {
    icon: "/images/sun5.png",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
