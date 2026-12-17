window.SITE = {
  name: "kaitomarukun",
  brand: "kaitomarukun",
  tagline: "UX Designer & Front-end Developer",
  title: "kaitomarukun — Developer Portfolio",
  description: "Portfolio of Your Name: websites, bots and other things I build.",
  favicon: "◆",
  theme: {
    bg: "#07080c", fg: "#eceef5", accent: "#7c5cff", accent2: "#2ee6c5", accent3: "#ff6b9a",
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    googleFontsUrl: ""
  },
  hero: {
    headline: "Hi, I'm *@kaitomarukun.* I build stuff for the web.",
    sub: "Turning late-night ideas into things you can see, use, and experience.",
    primaryCta: { label: "Take a look", href: "#work" },
    secondaryCta: { label: "Say hello", href: "#contact" },
    profileImage: "assets/verity.webp"
  },
  about: {
    enabled: true,
    title: "A bit about me",
    paragraphs: [
      "I'm drawn to the space between design and development, where an idea slowly becomes something real. I enjoy creating interfaces, experimenting with interactions and animations, and building things for the web that feel just as good to use as they do to look at.",
      "Lately, I've been pushing myself to build more ambitious projects, learning new technologies, and paying attention to the little details that make a difference"
    ],
    stats: [{ value: "3+", label: "Years coding" }, { value: "10", label: "Projects shipped" }, { value: "100%", label: "Coffee powered" }],
    now: {
      label: "Contributing right now",
      items: [
        { title: "AirNet", subtitle: "for Flight Masters", status: "wip", color: "#2ee6c5", image: "assets/airnet.webp", text: "Describe what AirNet does and what you are building next.", stats: [{ value: "0", label: "Visits" }], link: "", linkLabel: "Visit" }
      ]
    },
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js", "Discord.js", "Git"]
  },
  services: {
    enabled: true,
    title: "What I can do for you",
    items: [
      { title: "Websites", text: "Fast, responsive sites with clean animations, built from scratch." },
      { title: "Custom Discord bots", text: "Moderation, utilities, games and anything your server needs." },
      { title: "Personal projects", text: "Tools and experiments I build for fun and for learning." }
    ]
  },
  work: {
    enabled: true,
    title: "Selected work",
    statusLabels: { live: "Live", wip: "In progress", soon: "Coming soon", archived: "Archived" },
    projects: [
      { title: "Project One", status: "live", year: "2026", description: "One or two sentences about what it does and why you built it.", tech: ["React", "Vercel"], image: "", color: "#7c5cff", link: "https://example.com", linkLabel: "Visit site", repo: "https://github.com/" },
      { title: "Project Two", status: "wip", year: "2026", description: "Something you are still working on. Shows an 'In progress' badge.", tech: ["Node.js", "Discord.js"], image: "", color: "#2ee6c5" },
      { title: "Project Three", status: "soon", description: "A teaser for something upcoming.", tech: ["TypeScript"], color: "#ff6b9a" }
    ]
  },
  contact: {
    enabled: true,
    title: "Let's talk",
    text: "Email or Discord is the fastest way to reach me. I usually reply within a day.",
    email: "you@example.com",
    discord: { handle: "yourname", url: "" },
    github: "https://github.com/yourname",
    socials: []
  },
  footer: { text: "Built by hand with HTML, CSS and JS.", links: [] }
};
