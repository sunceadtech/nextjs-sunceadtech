/** @type {import('next-sitemap').IConfig} */
const navItems = [
    { name: "Home", path: "/" },
    {
        name: "Services",
        path: "/services",
        dropdown: [
            {
                category: "Next Gen",
                items: [
                    { name: "Search Engine Marketing", path: "/services/search-engine-marketing" },
                    { name: "Social Media", path: "/services/social-media-marketing" },
                    { name: "PPC Advertising", path: "/services/ppc-advertising" },
                    { name: "Content Marketing", path: "/services/content-marketing" },
                    { name: "Analytics & Reporting", path: "/services/analytics-and-reporting" },
                    { name: "Digital strategy consultant", path: "/services/digital-strategy-consultant" },
                    { name: "Online Reputation Management", path: "/services/online-reputation-management" },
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
                    { name: "Website Maintenance & Security", path: "/services/website-maintanence-and-security" },
                    { name: "Digital Marketing Agency In Delhi", path: "/services/best-digital-marketing-agency" },
                ],
            },
        ],
    },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
];

// Function to flatten all paths
const getAllPaths = () => {
    let paths = [];

    navItems.forEach((item) => {
        if (item.path) paths.push(item.path);

        if (item.dropdown) {
            item.dropdown.forEach((cat) => {
                cat.items.forEach((sub) => paths.push(sub.path));
            });
        }
    });

    return paths;
};

module.exports = {
    siteUrl: "https://www.sunceadtech.com",
    generateRobotsTxt: true, // robots.txt bhi generate karega
    sitemapSize: 5000,
    changefreq: "daily",
    priority: 0.7,
    exclude: [],
    additionalPaths: async (config) => {
        return getAllPaths().map((url) => ({ loc: url }));
    },
    outDir: "./out", // next export ke liye
};
