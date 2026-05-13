/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        iphone14pro: "430px",
        smal: "640px",
        sm: "800px",
        smmmm: "840",
        smmm: "850px",
        smm: "900px",
        ssm: "920px",
        // => @media (min-width: 640px) { ... }

        md: "932px",
        // => @media (min-width: 768px) { ... }

        lg: "1024px",
        // => @media (min-width: 1024px) { ... }

        laptop: "1280px",
        laptops: "1290px",
        // => @media (min-width: 1280px) { ... }
        laptop1: "1300px",
        laptop2: "1400px",
        laptop3: "1450px",
        laptop4: "1550px",
        laptop5: "1600px",

        destop: "1920px",
        // => @media (min-width: 1536px) { ... }
      },
      keyframes: {
        "pulse-color": {
          "0%, 100%": { backgroundColor: "#ef4444" },
          "50%": { backgroundColor: "#facc15" },
        },
      },
      animation: {
        "pulse-color": "pulse-color 1s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
