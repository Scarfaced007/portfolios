/**
 * Site-level identity: one place to change the name, the copy, the links.
 * Nothing here is duplicated in components.
 */
export const site = {
  name: "Shashank Kumar Gautam",
  shortName: "Shashank Gautam",
  role: "Engineer · AI & real-time interfaces",
  url: "https://shashankgautam.dev",
  description:
    "Shashank Kumar Gautam — M.Tech AR/VR at IIT Jodhpur. Built safety-critical HMI alerts at Toyota Industries, Japan; compresses multilingual AI for low-resource languages.",
  email: "shashankgautam520@gmail.com",
  emailAcademic: "m25air007@iitj.ac.in",
  phone: "+91-8787023542",
  location: "Jodhpur, India",
  links: {
    github: "https://github.com/Scarfaced007",
    linkedin: "https://www.linkedin.com/in/shashank-k-gautam",
  },
  hero: {
    eyebrow: "M.Tech AR/VR · IIT Jodhpur",
    headline: ["When an autonomous vehicle faults,", "operators get two seconds.", "I build those seconds."],
    sub: "At Toyota Industries in Japan I designed the safety-critical HMI alerts that make those two seconds count. Now I'm compressing multilingual AI 6× for low-resource languages at IIT Jodhpur.",
  },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Research", href: "#research" },
    { label: "Stack", href: "#stack" },
    { label: "Notes", href: "/notes" },
    { label: "Uses", href: "/uses" },
    { label: "About", href: "#about" },
  ],
} as const;

export const sections = {
  work: {
    kicker: "Work",
    title: "How do you stop a self-driving forklift in time?",
    sub: "Two internships, one question: what does a person need to see, and how fast? Safety-critical systems in Japan. Consumer interfaces in India.",
  },
  research: {
    kicker: "Research",
    title: "We shrunk a Sanskrit model 6× — without losing the poems.",
    sub: "Low-resource languages deserve models that run anywhere. Here's how much you can remove before the meaning leaves.",
  },
  stack: {
    kicker: "Stack",
    title: "Two years, one toolkit that ships.",
    sub: "Grouped by where it runs, not by buzzword.",
  },
  about: {
    kicker: "Credentials",
    title: "The paper trail.",
    sub: "Degrees, certifications, and the work beyond work.",
  },
  contact: {
    kicker: "Contact",
    title: "Two seconds, one message away.",
    sub: "Open to internships, research collaborations and full-time roles.",
  },
} as const;
