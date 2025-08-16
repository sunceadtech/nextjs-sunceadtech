"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    // Close menu + dropdown on route change
    setIsOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    {
      name: "Services",
      path: "/services",
      dropdown: [
        {
          category: "Next Gen",
          items: [
            {
              name: "Search Engine Marketing",
              path: "/services/search-engine-marketing",
            },
            { name: "Social Media", path: "/services/social-media-marketing" },
            { name: "PPC Advertising", path: "/services/ppc-advertising" },
            { name: "Content Marketing", path: "/services/content-marketing" },
            {
              name: "Analytics & Reporting",
              path: "/services/analytics-and-reporting",
            },
            {
              name: "Digital strategy consultant",
              path: "/services/digital-strategy-consultant",
            },
            {
              name: "Online Reputation Management",
              path: "/services/online-reputation-management",
            },
            { name: "Influencer Marketing", path: "/services/best-influencer-marketing" },
          ],
        },
        {
          category: "Design",
          items: [
            { name: "Website Designing", path: "/services/website-designing" },
            { name: "Branding", path: "/services/website-branding" },
            { name: "Graphic Designing", path: "/services/graphic-designing" },
            { name: "Photography & Video", path: "/services/photography-and-videoshooting" },
            { name: "Logo Design", path: "/services/logo-design" },
          ],
        },
        {
          category: "Development",
          items: [
            { name: "Web Development", path: "/services/web-development" },
            { name: "Mobile App Development", path: "/services/mobile-app-development" },
            { name: "Software Development", path: "/services/software-development" },
            {
              name: "Website Maintenance & Security",
              path: "/services/website-maintanence-and-security",
            },
            {
              name: "Digital Marketing Agency In Delhi",
              path: "/services/best-digital-marketing-agency",
            },
          ],
        },
      ],
    },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white backdrop-blur-md shadow-lg border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 group flex items-center space-x-2"
          >
            <img
              src="/images/sun4.png"
              alt="Sunceadtech"
              className="w-32 h-14 p-1 object-contain transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, idx) => (
              <div key={idx} className="relative group">
                {item.dropdown ? (
                  <div
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      aria-haspopup="true"
                      aria-expanded={activeDropdown === item.name}
                      className="flex items-center space-x-1 text-gray-800 hover:text-blue-600 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 cursor-pointer"
                    >
                      <span>
                        {item.name === "Services" ? "Our Expertise" : item.name}
                      </span>
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          activeDropdown === item.name ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    <div
                      className={`absolute top-full left-0 mt-2 w-[750px] bg-white rounded-xl shadow-2xl border border-gray-100 transform transition-all duration-500 delay-150 ${
                        activeDropdown === item.name
                          ? "opacity-100 translate-y-0 visible"
                          : "opacity-0 -translate-y-2 invisible"
                      }`}
                    >
                      <div className="py-6 px-6 grid grid-cols-3 gap-6">
                        {item.dropdown.map((group, i) => (
                          <div key={i}>
                            <h4 className="text-orange-500 text-lg font-semibold mb-4">
                              {group.category}
                            </h4>
                            <div className="flex flex-col space-y-2">
                              {group.items.map((sub, i2) => (
                                <Link
                                  key={i2}
                                  href={sub.path}
                                  className="px-4 py-2 text-gray-800 hover:text-blue-600 hover:bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg text-sm font-medium"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.path}
                    className="text-gray-800 hover:text-blue-600 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 cursor-pointer"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger & Contact */}
          <div className="flex items-center space-x-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-blue-900 hover:to-blue-800 transform hover:scale-105"
            >
              Contact Us
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-800 hover:text-blue-600 hover:bg-blue-50 cursor-pointer"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              <div className="w-6 h-6 relative">
                <span
                  className={`absolute block w-full h-0.5 bg-current ${
                    isOpen ? "rotate-45 top-2.5" : "top-1"
                  }`}
                ></span>
                <span
                  className={`absolute block w-full h-0.5 bg-current top-2.5 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`absolute block w-full h-0.5 bg-current ${
                    isOpen ? "-rotate-45 top-2.5" : "top-4"
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white shadow-md border-t border-gray-200 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 flex flex-col space-y-4">
            {navItems.map((item, idx) => (
              <div key={idx}>
                {item.dropdown ? (
                  <div className="border-b border-gray-100 pb-2">
                    <button
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.name ? null : item.name
                        )
                      }
                      className="w-full flex justify-between items-center text-gray-800 font-semibold py-2 px-2 rounded-md hover:bg-blue-50"
                    >
                      <span className="w-full text-center block">
                        {item.name === "Services" ? "Our Expertise" : item.name}
                      </span>
                      <svg
                        className={`w-4 h-4 transform transition-transform ${
                          activeDropdown === item.name ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {activeDropdown === item.name && (
                      <div className="pl-3 mt-2 space-y-3">
                        {item.dropdown.map((group, i) => (
                          <div key={i} className="mb-3">
                            <h5 className="text-orange-500 font-semibold text-sm mb-2">
                              {group.category}
                            </h5>
                            <div className="flex flex-col space-y-2">
                              {group.items.map((sub, i2) => (
                                <Link
                                  key={i2}
                                  href={sub.path}
                                  className="text-sm font-medium text-gray-800 hover:text-blue-600 px-3 py-2 rounded hover:bg-blue-50 border-l-2 border-blue-100"
                                  onClick={() => {
                                    setIsOpen(false);
                                    setActiveDropdown(null);
                                    window.scrollTo({
                                      top: 0,
                                      behavior: "smooth",
                                    });
                                  }}
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.path}
                    className="block text-gray-800 px-2 py-3 rounded hover:bg-blue-50 font-medium border-b border-gray-100"
                    onClick={() => {
                      setIsOpen(false);
                      setActiveDropdown(null);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="mt-4 w-full text-center py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl"
              onClick={() => {
                setIsOpen(false);
                setActiveDropdown(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
