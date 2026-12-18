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
    // Animated gradient for highlighted words (e.g. @kaitomarukun). The first colour is repeated at the end so the sweep loops seamlessly.
    gradient: ["#FFD23F", "#FFF4B0", "#FFB52E"],
    gradientMs: 3000,
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace"
  },
  hero: {
    headline: "Hi, I'm *@kaitomarukun.*",
    sub: "Turning late-night ideas into things you can see, use, and experience.",
    // Typewriter under the headline: types a role, holds, deletes it, then types the next one.
    typeMs: 62, deleteMs: 30, holdMs: 2100,
    roles: [
      { line: "I build stuff for the web."},
      { line: "I do product management."},
      { line: "I bridge design, code, and users."},
    ],
    primaryCta: { label: "Latest work", href: "projects" },
    secondaryCta: { label: "Say hello", href: "#contact" },
    profileImage: "assets/verity.webp"
  },
  projects: {
    title: "Projects",
    intro: "Pick a project to see what it is, what it does, and how it's going.",
    // Add more entries here: they show up in the selector automatically.
    // Optional per-project styling:
    //   titleColor: solid title colour (omit for the animated gradient)
    //   categoryColor / categoryFont: colour and CSS font-family of the category text
    //   categoryFontUrl: stylesheet URL to load that font (e.g. a Google Fonts link)
    //   image: image or video (.mp4/.webm) used as the full-screen background of the slide
    items: [
      { id: "planegearanimation", title: "Gear Animation", titleColor: "#ffffff", image: "assets/PlaneGearAnimation.mp4", text: "A fully animated airplane landing gear system built in Roblox Studio, featuring realistic suspension, physics-based wheel movement, compression, and retraction.", stats: [{ value: "110,000+", label: "Visits Contributed" }, {value: 8.3, label: "hours taken"}]},
      { id: "parkourrunninggame", title: "Parkour System", titleColor: "#ffffff", image: "assets/ParkourRunningGame.mp4", text: "A dynamic parkour game featuring procedural map generation, fluid animations, advanced ledge mechanics, and seamless wall-running systems.", stats: [{ value: "5,000+", label: "Visits Contributed" }, {value: 3, label: "days taken"}]},
      { id: "squidgameOutfit", title: "Squid Game Outfit", titleColor: "#ffffff", image: "assets/SquidgameOutfit.mp4", text: "A custom-built Squid Game outfit and skin system developed from scratch, featuring original character models, custom-designed clothing, and fully self-created assets.", stats: [{ value: "250,000+", label: "Visits Contributed" }, {value: 1, label: "day taken"}]},
      { id: "baconai", title: "Bacon AI", titleColor: "#ffffff", image: "assets/BaconAI.mp4", text: "A fully scripted AI-style chatbot built from scratch, featuring an advanced trained guessing system to generate contextual responses without relying on external AI integrations.", stats: [{ value: "3,000+", label: "Generations completed" }, {value: 2, label: "weeks taken"}]},
      { id: "starwarsroleplayui", title: "Star Wars UI", titleColor: "#ffffff", image: "assets/StarWarsRoleplayUI.mp4", text: "A custom-built UI for a Star Wars-themed role-playing game, featuring immersive design elements, dynamic menus, and seamless integration with the game's core mechanics.", stats: [{ value: "4,000,000+", label: "Visits Contributed (Game discontinued)" }, {value: 1, label: "week taken"}]},
    ]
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
  },
  footer: { text: "" }
};
