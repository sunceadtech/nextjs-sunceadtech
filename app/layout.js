// app/layout.js
import "./globals.css";
import Navbar from "./componnet/Navbar";
import Footer from "./componnet/Footer";
import ScrollToTop from "./componnet/ScrollToTop";

export const metadata = {
  title: {
    default: "Best Digital Marketing Agency In Delhi NCR | Best Digital Marketing Company In Delhi NCR",
    template: "%s | sunceadtech"
  },
  description:
    "Empowering brands with top-tier digital marketing strategies that drive growth and deliver results. Meet the expert minds behind Sunceadtech’s success in digital marketing.",
  authors: [
    { name: "sunceadtech" },
    { name: "sunceadtech", url: "https://www.sunceadtech.com" }
  ],
  keywords:
    "Best Digital Marketing Agency In Delhi NCR,Best Digital Marketing Company In Delhi NCR,The Best Digital Marketing Partner for You",
  icons: {
    icon: "/sun5.ico",         // default favicon
    shortcut: "/images/sun5.png",     // fallback
    apple: "/images/sun5.png",    // for Apple devices
  },
  metadataBase: new URL("https://www.sunceadtech.com"),
  alternates: {
    canonical: "https://www.sunceadtech.com"
  },
  openGraph: {
    title: "Best Digital Marketing Agency In Delhi NCR | Best Digital Marketing Company In Delhi NCR",
    description:
      "Discover the talented team that powers Sunceadtech’s award-winning digital marketing services.We specialize in delivering tailored digital marketing solutions that increase visibility, engage audiences, and drive measurable success. Accelerate Your Business Growth with Digital Power",
    url: "https://www.sunceadtech.com",
    siteName: "Sunceadtech",
    images: [
      {
        url: "https://www.sunceadtech.com/og-about.png",
        width: 1200,
        height: 630,
        alt: "Best Digital Marketing Agency In Delhi NCR",
      }
    ],
    locale: "en_IN",
    type: "profile"
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Digital Marketing Agency In Delhi NCR | Best Digital Marketing Company In Delhi NCR",
    description:
      "Get to know the team that drives Sunceadtech’s digital marketing success. Learn about our experience, vision, and client-first approach.",
    creator: "@sunceadtech",
    images: ["https://www.sunceadtech.com/og-about.png"]
  }
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ScrollToTop />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
