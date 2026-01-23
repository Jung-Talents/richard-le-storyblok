/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_URL || "example.com",
  generateIndexSitemap: false,
  generateRobotsTxt: true,
  exclude: ["/page-sections/*"],
  changefreq: "monthly",
  priority: 0.8,
};
