const { error } = require("console");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/page-sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/constants/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
    },
    screens: {
      mbl: "425px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      xxl: "1440px",
    },
    extend: {
      backgroundImage: {
        "hero-image": "url('/images/hero-image.webp')",
        "hero-image-mobile": "url('/images/hero-image-mobile.jpg')",
        "services-aperture": "url('/images/services-aperture.png')",
        "content-banner": "url('/images/content-banner/content-banner.png')",
      },
      fontSize: {
        h1: [
          "61px",
          {
            lineHeight: "73.2px",
            fontWeight: "700",
          },
        ],
        h2: [
          "49px",
          {
            lineHeight: "58.8px",
            fontWeight: "500",
          },
        ],
        h3: [
          "39px",
          {
            lineHeight: "46.8px",
            fontWeight: "700",
          },
        ],
        h4: [
          "31px",
          {
            lineHeight: "37.2px",
            fontWeight: "500",
          },
        ],
        h5: [
          "25px",
          {
            lineHeight: "30px",
            fontWeight: "600",
          },
        ],
        h6: [
          "20px",
          {
            lineHeight: "24px",
            fontWeight: "500",
          },
        ],
        "body-light": [
          "16px",
          {
            lineHeight: "20.8px",
            fontWeight: "300",
          },
        ],
        "body-bold": [
          "16px",
          {
            lineHeight: "19.2px",
            fontWeight: "700",
          },
        ],
        "body-medium": [
          "16px",
          {
            lineHeight: "19.2px",
            fontWeight: "500",
          },
        ],
        body: [
          "16px",
          {
            lineHeight: "20.8px",
            fontWeight: "400",
          },
        ],
        subtext: [
          "13px",
          {
            lineHeight: "15.6px",
            fontWeight: "300",
            letterSpacing: "0.26px",
          },
        ],
        description: [
          "10px",
          {
            lineHeight: "12px",
            fontWeight: "700",
          },
        ],
        error: [
          "12px",
          {
            lineHeight: "14px",
            fontWeight: "400",
          },
        ],
      },
      colors: {
        primary: "#2C3E50", // Deep navy blue
        secondary: "#D4AF37", // Rich gold
        555555: "#555555",
        FFFFF0: "#FFFFF0",
        "2ECC71": "#2ECC71",
        C0392B: "#C0392B",
        "5480A3": "#5480A3",
        BFBFBF: "#BFBFBF",
        141414: "#141414",
        "8C8C8C": "#8C8C8C",
        D9D9D9: "#D9D9D9",
        595959: "#595959",
        888888: "#888888",
        262626: "#262626",
        202020: "#202020",
        416788: "#416788",
        F5F7FA: "#F5F7FA",
        "35526F": "#35526F",
        "1F1F1F": "#1F1F1F",
        686868: "#686868",
        BC930E: "#BC930E",
        EAEFF4: "#EAEFF4",
        CFDCE8: "#CFDCE8",
      },
      padding: {
        "py-60": "60px",
        "pt-60": "60px",
        60: "60px",
        "px-10": "10px",
        4.5: "18px;",
      },
      gridTemplateColumns: {
        "contact-title": "160px 1fr",
        "contact-des": "269px 1fr",
      },
      minWidth: {
        330: "330px",
      },
    },
  },
};
