export const site = {
  name: "Samra Arshad",
  line: "Digital marketing, reels and content",
  url: "https://protfolio-s.vercel.app", // the live Vercel address until a domain exists
  whatsapp: {
    number: "+92 320 4138296",
    href: "https://wa.me/923204138296?text=Hi%20Samra%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20talk%20about%20my%20page.",
  },
  email: "samra29810@gmail.com",
  linkedin: "https://www.linkedin.com/in/samra-arshad-bb190839b",
  experienceYears: 2, // owner: "write 2 year for nwo ,we can chane later"
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services", children: true },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;
