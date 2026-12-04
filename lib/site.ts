export const site = {
  name: "Josh Wade",
  url: "https://joshwade.site",
  role: "Co-Founder and Chief AI Officer",
  company: { name: "McCarthy’s AI", url: "https://mccarthys.ai/" },
  location: "Toronto, Canada",
  description:
    "Josh Wade is Co-Founder and Chief AI Officer at McCarthy’s AI, based in Toronto. This is his portfolio: products, research, games and art.",
  // Leave empty to hide the email link in the footer.
  email: "",
  links: {
    github: "https://github.com/JoshW-dev",
    medium: "https://medium.com/@wadan",
  },
} as const;

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: site.company.url, label: "Company" },
] as const;
