import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#FAF6F0",
          200: "#F4EDE2",
          300: "#ECE2D0",
          400: "#DFD0BA",
          500: "#C9B496",
        },
        terracotta: {
          50: "#FBF4F0",
          100: "#F5E5DC",
          200: "#ECCAB9",
          300: "#DEAA90",
          400: "#CA7956",
          500: "#9E4B2F", // Brand clay rust
          600: "#873C22",
          700: "#6F2F19",
          800: "#572412",
          900: "#3E180B",
        },
        espresso: {
          50: "#F5F3F2",
          100: "#E7E2DF",
          200: "#CCC3BC",
          300: "#B0A298",
          400: "#7D685C",
          500: "#5A4538",
          600: "#423228",
          700: "#33251D",
          800: "#251A13",
          850: "#1E140E",
          900: "#1A110B",
          950: "#120B08",
        },
        spice: {
          100: "#FBF3E4",
          200: "#F4E2C0",
          300: "#E6C58D",
          400: "#CFA76E",
          500: "#BA8F4D",
          600: "#9C7335",
          700: "#7C5824",
          800: "#5C4018",
        },
        bar: {
          obsidian: "#100C09",
          espresso: "#19110C",
          mahogany: "#211710",
          amber: "#D99A43",
          brass: "#B88A46",
          parchment: "#F3E8D5",
          muted: "#B8A897",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        "luxury": "0 20px 40px -15px rgba(158, 75, 47, 0.12), 0 0 1px 1px rgba(158, 75, 47, 0.08)",
        "card-hover": "0 25px 50px -12px rgba(42, 24, 16, 0.12), 0 0 0 1px rgba(158, 75, 47, 0.25)",
        "book-left": "inset -25px 0 35px -15px rgba(42, 24, 16, 0.15), -15px 25px 40px -10px rgba(42, 24, 16, 0.18)",
        "book-right": "inset 25px 0 35px -15px rgba(42, 24, 16, 0.15), 15px 25px 40px -10px rgba(42, 24, 16, 0.18)",
        "book-spine": "0 0 40px 10px rgba(42, 24, 16, 0.25)",
      },
      letterSpacing: {
        luxury: "0.2em",
        widestPlus: "0.3em",
      },
    },
  },
  plugins: [],
};

export default config;
