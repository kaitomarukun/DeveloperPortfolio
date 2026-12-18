window.SITE = {
  name: "kaitomarukun",
  brand: "kaitomarukun",
  skills: {
    color: "ffffff",
    items: [
      { name: "HTML5", icon: "html5", color: "E34F26" },
      { name: "CSS", icon: "css3", color: "1572B6" },
      { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
      { name: "TypeScript", icon: "typescript", color: "3178C6" },
      { name: "React", icon: "react", color: "61DAFB" },
      { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
      { name: "Vite", icon: "vite", color: "646CFF" },
      { name: "Figma", icon: "figma", color: "F24E1E" },
      { name: "Roblox", icon: "roblox", color: "E2231A" },
      { name: "Blender", icon: "blender", color: "E87D0D" },
      { name: "Git", icon: "git", color: "F05032" },
      { name: "GitHub", icon: "github", color: "FFFFFF" }
    ]
  },
  title: "kaitomarukun — Developer Portfolio",
  description: "Portfolio of Your Name: websites, bots and other things I build.",
  favicon: "",
  theme: {
    bg: "#07080c", fg: "#eceef5", accent: "#7c5cff", accent2: "#2ee6c5", accent3: "#ff6b9a",
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace"
  },
  hero: {
    headline: "Hi, I'm *@kaitomarukun.*",
    // Rotates automatically under the headline. Wrap words in *stars* to highlight them.
    sub: "Turning late-night ideas into things you can see, use, and experience.",
    rotateMs: 5000,
    roles: [
      { line: "I build stuff for the web."},
      { line: "I do product management."},
      { line: "I bridge design, code, and users."},
    ],
    primaryCta: { label: "Take a look", href: "#about" },
    secondaryCta: { label: "Say hello", href: "#contact" },
    profileImage: "assets/verity.webp"
  },
  about: {
    title: "A bit about me",
    paragraphs: [
      "I'm drawn to the space between design and development, where an idea slowly becomes something real. I enjoy creating interfaces, experimenting with interactions and animations, and building things for the web that feel just as good to use as they do to look at.",
      "Lately, I've been pushing myself to build more ambitious projects, learning new technologies, and paying attention to the little details that make a difference"
    ],
    stats: [{ value: "3+", label: "Years coding" }, { value: "15+", label: "Projects built" }, { value: "UTC-8", label: "Local timezone" }],
    now: {
      label: "Working on",
      items: [
        { title: "AirNet", subtitle: "a live tracker designated for Flight Master", color: "#2ee6c5", image: "assets/fm.webp", text: "AirNet is Flight Master's aviation tracking platform, featuring real-time aircraft monitoring, interactive radar, ATC tools, and custom aviation charts.", stats: [{ value: "75.3M+", label: "Visits" }], link: "", linkLabel: "Check it out" }
      ]
    },
  },
  contact: {
    title: "Let's talk",
    text: "Email or Discord is the fastest way to reach me. I usually reply within a day.",
    email: "kaitomarukun@gmail.com",
    discord: "kaitomarukun",
    github: "https://github.com/kaitomarukun",
    note: "Want to see my work in detail? Contact me and I'll walk you through it.",
  },
  footer: { text: "" }
};
