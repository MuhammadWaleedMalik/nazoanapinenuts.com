import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-orange': '#f59a11',
        'primary-blue': '#094793',
        'menu-yellow': '#ffde00',
        'bg-topbar': '#f8f8f8',
        'border-color': '#eaeaea',
      },
    },
  },
  plugins: [],
} satisfies Config;
