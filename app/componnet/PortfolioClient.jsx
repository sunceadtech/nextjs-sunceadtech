// app/portfolio/page.jsx  (if using App Router)
// or pages/portfolio.jsx (if using Pages Router)

"use client";
import React, { useState } from "react";
import { Award, Globe, Search, Users, TrendingUp } from "lucide-react";

const projects = [
  {
    images: [
      "/random/jrpc.webp",
      "/random/jrpc1.webp",
      "/random/jrpc2.webp",
      "/random/jrpc3.webp",
      "/random/jrpc6.webp",
      "/random/jrpc7.webp",
      "/random/jrpc8.webp",
    ],
  },
  {
    images: [
      "/random/daisy.webp",
      "/random/daisy2.webp",
      "/random/daisy3.webp",
      "/random/daisy4.webp",
      "/random/daisy5.webp",
      "/random/daisy6.webp",
      "/random/daisy1.webp",
    ],
  },
  {
    images: [
      "/random/cmg1.webp",
      "/random/cmg2.webp",
      "/random/cmg3.webp",
      "/random/cmg4.webp",
      "/random/cmg5.webp",
    ],
  },
  {
    images: [
      "/random/bigboss.webp",
      "/random/biggboss3.webp",
      "/random/biggboss4.webp",
      "/random/biggboss5.webp",
      "/random/biggboss6.webp",
      "/random/biggboss7.webp",
    ],
  },
  {
    images: [
      "/random/mittal1.webp",
      "/random/mittal2.webp",
      "/random/mittal3.webp",
      "/random/mittal5.webp",
      "/random/mittal4.webp",
    ],
  },
  {
    images: [
      "/random/beauty1.webp",
      "/random/beauty2.webp",
      "/random/beauty3.webp",
      "/random/beauty4.webp",
      "/random/beauty5.webp",
      "/random/beauty7.webp",
    ],
  },
  {
    images: [
      "/random/law1.webp",
      "/random/law2.webp",
      "/random/law4.webp",
      "/random/law5.webp",
      "/random/law6.webp",
      "/random/law7.webp",
    ],
  },
  {
    images: [
      "/random/fys1.webp",
      "/random/fys2.webp",
      "/random/fys3.webp",
      "/random/fys4.webp",
      "/random/fys5.webp",
      "/random/fys6.webp",
    ],
  },
  {
    images: [
      "/random/sd.webp",
      "/random/sd2.webp",
      "/random/sd3.webp",
      "/random/sd4.webp",
    ],
  },
  {
    images: [
      "/random/merrage.webp",
      "/random/merrage2.webp",
      "/random/merrage3.webp",
      "/random/merrage4.webp",
    ],
  },
  {
    images: [
      "/random/groomify.webp",
      "/random/groomify2.webp",
      "/random/groomify3.webp",
      "/random/groomify4.webp",
    ],
  },
];

// PortfolioCard Component inside same file
const PortfolioCard = ({ images }) => {
  const [isHovered, setIsHovered] = useState(false);
  const scrollDistance = (images.length - 1) * 13;

  return (
    <div
      className="bg-white border border-orange-200 rounded-lg shadow overflow-hidden group transition hover:shadow-xl max-w-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-52 w-full overflow-hidden">
        <div
          className="flex flex-col w-full transition-transform duration-[8000ms] ease-linear"
          style={{
            transform: isHovered
              ? `translateY(-${scrollDistance}rem)`
              : "translateY(0)",
          }}
        >
          {images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`project-${idx}`}
              className="w-full h-52 object-cover"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Page Component
function PortfoliClient() {
  return (
    <>
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-[#fefefe] to-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 mt-6 bg-[aliceblue]/20 rounded-full border border-[orange]/30 mb-8 backdrop-blur-sm">
            <Award className="w-5 h-5 mr-2 text-[orange]" />
            <h2 className="text-[orange] font-medium">
              Award-Winning Campaigns
            </h2>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
            <span className="text-blue-900">Success Stories</span>
            <br />
            <span className="bg-gradient-to-r from-[orange] to-[red] bg-clip-text text-transparent">
              That Inspire
            </span>
          </h1>
          <p className="text-xl text-[darkblue] mb-8 max-w-3xl mx-auto">
            Discover how SunceADTECH helped brands grow digitally with SEO, paid
            ads, and creative marketing campaigns.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            {[
              {
                icon: <TrendingUp />,
                number: "500%",
                label: "Avg Growth Rate",
              },
              { icon: <Users />, number: "200+", label: "Success Stories" },
              { icon: <Globe />, number: "15M+", label: "Leads Generated" },
              { icon: <Search />, number: "98%", label: "Client Retention" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-1 text-[orange]">
                  {item.icon}
                </div>
                <div className="text-xl font-bold text-[orange]">
                  {item.number}
                </div>
                <div className="text-sm text-[darkblue]">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-2">
            {projects.map((project, idx) => (
              <PortfolioCard key={idx} {...project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default PortfoliClient;
