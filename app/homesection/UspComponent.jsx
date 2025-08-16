"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const USPComponent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);

  // Cards Data
  const uspCards = [
    {
      id: 1,
      icon: "🚀",
      title: "Lightning Fast Results",
      subtitle: "See Growth in 30 Days",
      description:
        "Our proven strategies deliver measurable results within the first month. No waiting, no excuses.",
      image: "/images/share.avif",
      stats: { number: "300%", label: "Faster Growth" },
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      icon: "🎯",
      title: "Precision Targeting",
      subtitle: "Reach Your Ideal Customers",
      description:
        "Advanced AI-powered targeting ensures your message reaches exactly who needs to hear it.",
      image: "/images/laptop.avif",
      stats: { number: "95%", label: "Target Accuracy" },
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      icon: "💎",
      title: "Premium Quality",
      subtitle: "Enterprise-Level Solutions",
      description:
        "White-glove service with dedicated account managers and custom-built strategies for your brand.",
      image: "/images/mobile.avif",
      stats: { number: "100%", label: "Client Satisfaction" },
      color: "from-orange-500 to-red-500",
    },
  ];

  const mainFeatures = [
    { icon: "⚡", title: "Instant Setup", description: "Get started in minutes, not weeks" },
    { icon: "🔒", title: "Guaranteed", description: "guarantee on results" },
    { icon: "👥", title: "Expert Team", description: "15+ years combined experience" },
    { icon: "🌍", title: "Global Reach", description: "Worldwide campaign management" },
  ];

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto Rotate Cards
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % uspCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></span>
            <span className="text-blue-700 font-semibold text-sm uppercase tracking-wide">
              Why Choose SunceADTECH?
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="block">Award-Winning Digital Marketing</span>
            <span className="block bg-gradient-to-br from-orange-500 via-red-500 to-blue-900 bg-clip-text text-transparent">
              Services in Delhi NCR
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join 500+ businesses that have transformed their digital presence
            with our proven methodology and cutting-edge strategies. We Don't
            Just Promise, We Deliver Results.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center mb-16">
          {/* Card Display */}
          <div
            className={`relative transition-all duration-1000 delay-300 order-2 lg:order-1 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative min-h-[400px]">
              {uspCards.map((card, index) => (
                <div
                  key={card.id}
                  className={`absolute inset-0 transition-all duration-1000 ${
                    activeCard === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95"
                  }`}
                >
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 mx-auto max-w-lg">
                    <div className={`relative h-56 bg-gradient-to-br ${card.color} p-6 text-white`}>
                      <div className="absolute inset-0 opacity-20">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                          <div className="text-4xl mb-2">{card.icon}</div>
                          <p className="text-xl font-bold">{card.title}</p>
                          <p className="text-sm opacity-90">{card.subtitle}</p>
                        </div>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-lg p-2 text-center">
                        <div className="text-xl font-bold">{card.stats.number}</div>
                        <div className="text-xs">{card.stats.label}</div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-600 mb-4">{card.description}</p>
                      <Link
                        href="/contact"
                        className={`px-6 py-3 bg-gradient-to-r ${card.color} text-white font-semibold rounded-lg`}
                      >
                        Delhi NCR’s Most Trusted Digital Marketing Company
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {uspCards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCard(index)}
                  className={`h-3 rounded-full transition-all ${
                    activeCard === index ? "bg-blue-600 w-8" : "bg-gray-300 w-3"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Features List */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-500 order-1 lg:order-2 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <h3 className="text-3xl font-bold mb-8 text-center lg:text-left">
              What Sets Us Apart?
            </h3>
            {mainFeatures.map((feature, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`flex items-start space-x-4 p-6 rounded-xl transition-all cursor-pointer ${
                  hoveredCard === index ? "bg-white shadow-lg scale-105" : "bg-white/50"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-lg flex items-center justify-center text-2xl ${
                    hoveredCard === index
                      ? "bg-gradient-to-br from-orange-500 via-red-500 to-blue-900 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white/90 rounded-2xl p-8 border border-gray-200 shadow-lg">
            <p className="text-gray-700 mb-6 text-lg font-medium">
              Trusted by industry leaders and growing businesses worldwide
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {["Search Engine Marketing", "Web Designing", "Social Media Marketing", "Video Editing"].map(
                (text, idx) => (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    key={idx}
                    className="h-12 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg flex items-center justify-center shadow"
                  >
                    <span className="font-bold">{text}</span>
                  </motion.div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default USPComponent;
