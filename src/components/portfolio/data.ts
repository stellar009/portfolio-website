export const operative = {
  first: "DHEERAJ",
  last: "VISHWAKARMA",
  role: "UNITY GAME DEVELOPER",
  handle: "STELLAR009",
  status: "OPEN TO WORK — ENTRY-LEVEL UNITY ROLES",
  email: "dheeraj32vi@gmail.com",
  phoneDisplay: "+91 91378 90170",
  phoneHref: "tel:+919137890170",
  resumePdf: "/Dheeraj_Vishwakarma_Resume_GameDeveloper.pdf",
  links: [
    {
      id: "gh",
      label: "GITHUB",
      value: "@stellar009",
      href: "https://github.com/stellar009",
    },
    {
      id: "li",
      label: "LINKEDIN",
      value: "dheeraj-vishwakarma",
      href: "https://www.linkedin.com/in/dheeraj-vishwakarma-4a5b76351",
    },
    {
      id: "it",
      label: "ITCH.IO",
      value: "stellar009.itch.io",
      href: "https://stellar009.itch.io",
    },
    {
      id: "v1",
      label: "PORTFOLIO V1",
      value: "stellar009-portfolio.netlify.app",
      href: "https://stellar009-portfolio.netlify.app",
    },
  ],
};

export const heroReadouts = [
  { k: "TITLES SHIPPED", v: "04" },
  { k: "PRIMARY STACK", v: "UNITY 6 · C# · URP/HDRP" },
  { k: "CERTIFICATION", v: "UNITY JUNIOR PROGRAMMER" },
  { k: "SPECIALIZATION", v: "PERF / TECHNICAL ART" },
];

export const aboutStats = [
  {
    value: "04",
    label: "SHIPPED TITLES",
    note: "3D PUZZLE · 2D PLATFORMER · CARD · SURVIVAL FPS",
  },
  {
    value: "58%",
    label: "PEAK VRAM REDUCTION",
    note: "HORIZON RISE — 512 → 216 MB",
  },
  {
    value: "8.40",
    label: "CGPA / 10",
    note: "B.SC. INFORMATION TECHNOLOGY",
  },
  {
    value: "CERT",
    label: "JUNIOR PROGRAMMER",
    note: "UNITY — ISSUED 13 OCT 2026",
  },
];

export const specializations = [
  "PERFORMANCE OPTIMIZATION",
  "TECHNICAL ART",
  "RENDERING PIPELINES — URP / HDRP",
  "MATERIAL & PBR WORKFLOWS",
  "VRAM OPTIMIZATION",
  "WEBGL — DESKTOP & MOBILE",
];

export interface Ranking {
  criteria: string;
  rank: string;
  adj: string;
  raw: string;
  kind?: "best" | "overall";
}

export interface Project {
  fileId: string;
  name: string;
  subtitle: string;
  role: string;
  date: string;
  event: string;
  status: string;
  summary: string;
  stats: { value: string; label: string; note: string }[];
  debrief: string[];
  tech: string[];
  playUrl: string;
  playLabel: string;
  sourceUrl?: string;
  secondPlayUrl?: string;
  secondPlayLabel?: string;
  closedSource?: boolean;
  rankings?: Ranking[];
  rankingsNote?: string;
}

/* Sorted alphabetically: HORIZON RISE → LOOK ME → RECOLLECTION → XECUTE */
export const projects: Project[] = [
  {
    fileId: "M-01",
    name: "HORIZON RISE",
    subtitle: "3D SCI-FI PUZZLE — UNITY (URP)",
    role: "GAME DEVELOPER / DESIGNER",
    date: "OCT 2025 — FEB 2026",
    event: "SOLO PROJECT — SHIPPED",
    status: "SHIPPED",
    summary:
      "A 3D sci-fi puzzle game built in Unity (URP), focused on performance optimization and player experience.",
    stats: [
      {
        value: "58%",
        label: "VRAM REDUCTION",
        note: "512 MB → 216 MB",
      },
      {
        value: "10",
        label: "DEVICE CONFIGS",
        note: "VRAM CRASHES ELIMINATED",
      },
      {
        value: "10 MIN",
        label: "CORE MISSION",
        note: "TIMED — DEACTIVATE THE CORE",
      },
      {
        value: "DYNAMIC",
        label: "QUALITY SCALING",
        note: "VRAM-INDEXED AT LAUNCH",
      },
    ],
    debrief: [
      "Engineered a dynamic graphics optimization system that scales quality settings (frame-rate cap and texture quality) based on device VRAM at launch, ensuring smooth gameplay across multiple hardware configurations.",
      "Diagnosed VRAM exhaustion crashes across 10 device configurations and eliminated them by rebuilding the material library and enabling GPU instancing — cutting VRAM consumption from 512 MB to 216 MB (a 58% reduction) and delivering stable gameplay on low-end hardware.",
      "Developed the core gameplay loop featuring a 10-minute timed mission: \u201cDeactivate the Core.\u201d",
    ],
    tech: ["Unity (URP)", "C#", "Git"],
    playUrl: "https://stellar009.itch.io/horizon-rise",
    playLabel: "DOWNLOAD ON ITCH.IO",
    sourceUrl: "https://github.com/stellar009/Horizon-Rise",
  },
  {
    fileId: "M-02",
    name: "LOOK ME",
    subtitle: "3D SURVIVAL FPS — UNITY · WEBGL + WINDOWS",
    role: "GAME DEVELOPER",
    date: "04 — 13 DEC 2026",
    event: "7DFPS 2026 GAME JAM",
    status: "JAM BUILD",
    summary:
      "A 90-second survival FPS where every Cubie enemy runs its own attacking brain — watch them, adapt, and stay alive. Built for the 7DFPS 2026 jam and shipped as a browser build and a native Windows build.",
    stats: [
      {
        value: "90 SEC",
        label: "SURVIVAL WINDOW",
        note: "OUTLAST THE CUBIES",
      },
      {
        value: "02",
        label: "SHIPPED BUILDS",
        note: "WEBGL BROWSER + WINDOWS PC",
      },
      {
        value: "3D",
        label: "FIRST-PERSON",
        note: "SURVIVAL — 7DFPS 2026",
      },
      {
        value: "00",
        label: "GEN-AI ASSETS",
        note: "JAM RULE — NO GEN AI",
      },
    ],
    debrief: [
      "Built the core loop around watching and adapting: survive 90 seconds against Cubies that each carry their own attack brain, so every enemy hunts the player differently instead of following one shared routine.",
      "Shipped two builds from one Unity project — an HTML5 WebGL build playable straight in the browser and a native Windows build — published as separate itch.io pages under the same title for the jam.",
      "Kept the entire build gen-AI-free per 7DFPS rules, with freesound.org background music and Google Fonts typography for the UI.",
    ],
    tech: ["Unity", "C#", "WebGL", "Windows Build"],
    playUrl: "https://stellar009.itch.io/look-me",
    playLabel: "PLAY IN BROWSER",
    secondPlayUrl: "https://stellar009.itch.io/look-me-pc",
    secondPlayLabel: "DOWNLOAD FOR PC",
    closedSource: true,
  },
  {
    fileId: "M-03",
    name: "RECOLLECTION",
    subtitle: "2D PUZZLE-PLATFORMER — UNITY (URP 2D)",
    role: "GAME DEVELOPER",
    date: "25 SEP — 05 OCT 2026",
    event: "TANTRA FIESTA GAME JAM · IIIT NAGPUR",
    status: "JAM BUILD",
    summary:
      "Gravity and player controls invert independently, forcing players to re-solve the same spaces under opposing rules. Built with a two-person team in 11 days for the \u201cPlot Twist\u201d theme.",
    stats: [
      {
        value: "11",
        label: "DAYS TO SHIP",
        note: "FULL JAM CYCLE",
      },
      {
        value: "02",
        label: "OPERATIVE TEAM",
        note: "TWO-PERSON BUILD",
      },
      {
        value: "02",
        label: "FLIP MECHANICS",
        note: "GRAVITY + CONTROL INVERSION",
      },
      {
        value: "2\u00D7",
        label: "CONTENT DEPTH",
        note: "LEVELS REUSED — INVERTED PASSES",
      },
    ],
    debrief: [
      "Designed two independent flip mechanics (gravity inversion and control inversion) that combine into distinct puzzle states, with levels reused across normal and inverted passes to double content depth.",
      "Built custom Shader Graph effects — including an emissive glow/bloom visual language and a reality-inversion reveal effect — within a 2D URP pipeline.",
      "Diagnosed and resolved physics-based bugs (collider tunneling, high fall-velocity instability) and optimized rendering with the SRP Batcher and async scene loading.",
    ],
    tech: ["Unity (URP 2D)", "C#", "Shader Graph", "Git"],
    playUrl: "https://stellar009.itch.io/recollection",
    playLabel: "DOWNLOAD ON ITCH.IO",
    sourceUrl: "https://github.com/stellar009/ReCollection",
  },
  {
    fileId: "M-04",
    name: "XECUTE",
    subtitle: "BROWSER 2D CARD GAME — UNITY 6.6 · WEBGL",
    role: "GAME DEVELOPER",
    date: "06 — 14 NOV 2026",
    event: "OFFICIAL 2026 UNITY GAME JAM",
    status: "JAM BUILD",
    summary:
      "Browser-based 2D card game shipped for the Official 2026 Unity Game Jam; play-tested and verified on desktop and Android mobile browsers.",
    stats: [
      {
        value: "09",
        label: "DAY JAM WINDOW",
        note: "06 — 14 NOV 2026",
      },
      {
        value: "02",
        label: "PLATFORMS VERIFIED",
        note: "DESKTOP + ANDROID BROWSERS",
      },
      {
        value: "100%",
        label: "DATA-TUNABLE",
        note: "SCRIPTABLEOBJECT CONFIG",
      },
      {
        value: "00",
        label: "UI \u2194 LOGIC COUPLING",
        note: "STATIC EVENT BUS DECOUPLING",
      },
    ],
    debrief: [
      "Designed an event-driven architecture using a static event bus to fully decouple UI from core game logic, centered on a state-machine round manager.",
      "Architected gameplay fully data-tunable via ScriptableObject configuration, with a TextMeshPro UI, color-coded game-state feedback, and a complete audio pass (CC0 assets).",
      "Ranked across all six judging criteria of the Official 2026 Unity Game Jam — strongest finish in Sound Design (#511), based on 8 community ratings with median-adjusted scoring.",
    ],
    tech: [
      "Unity 6.6 (2D URP)",
      "C#",
      "ScriptableObjects",
      "WebGL",
      "Git",
    ],
    playUrl: "https://stellar009.itch.io/xecute",
    playLabel: "PLAY IN BROWSER",
    sourceUrl: "https://github.com/stellar009/XeCute",
    rankings: [
      {
        criteria: "SOUND DESIGN",
        rank: "511",
        adj: "2.454",
        raw: "2.833",
        kind: "best",
      },
      {
        criteria: "UNIQUENESS / CREATIVITY",
        rank: "680",
        adj: "2.165",
        raw: "2.500",
      },
      {
        criteria: "FUN FACTOR",
        rank: "702",
        adj: "1.876",
        raw: "2.167",
      },
      {
        criteria: "OVERALL",
        rank: "736",
        adj: "1.876",
        raw: "2.167",
        kind: "overall",
      },
      {
        criteria: "NARRATIVE DESIGN",
        rank: "741",
        adj: "1.443",
        raw: "1.667",
      },
      {
        criteria: "VISUAL DESIGN",
        rank: "835",
        adj: "1.443",
        raw: "1.667",
      },
    ],
    rankingsNote:
      "RANKS BASED ON 8 RATINGS — SCORES ADJUSTED BY JAM MEDIAN",
  },
];

export const skillGroups = [
  {
    id: "001",
    title: "GAME ENGINES & RENDERING",
    items: ["Unity 6 (URP & HDRP)", "Unity Shader Graph", "Material & PBR Workflows"],
  },
  {
    id: "002",
    title: "PROGRAMMING",
    items: ["C#", "OOP & SOLID Principles", "Design Patterns"],
  },
  {
    id: "003",
    title: "UNITY SYSTEMS",
    items: [
      "ScriptableObjects",
      "async / await",
      "2D / 3D Physics",
      "Profiler & Frame Debugger",
      "WebGL — Desktop & Mobile Browsers",
    ],
  },
  {
    id: "004",
    title: "TOOLS",
    items: ["Blender 3D", "Git / GitHub", "Visual Studio"],
  },
  {
    id: "005",
    title: "ENGINEERING PRACTICES",
    items: [
      "Performance Profiling & Optimization",
      "Build Optimization",
      "Version Control Workflows",
      "Playtesting & QA",
    ],
  },
];

export const education = {
  degree: "B.SC. INFORMATION TECHNOLOGY",
  school: "VIKAS COLLEGE OF ARTS, SCIENCE & COMMERCE",
  place: "MUMBAI, INDIA",
  period: "2023 — 2026",
  score: "8.40 / 10",
};

export const certification = {
  title: "UNITY JUNIOR PROGRAMMER",
  issuer: "UNITY TECHNOLOGIES",
  issued: "13 OCT 2026",
  verifyUrl: "https://www.credly.com/go/2IOM2UCN",
};

export const navItems = [
  { id: "profile", index: "01", label: "PROFILE" },
  { id: "missions", index: "02", label: "MISSION LOG" },
  { id: "arsenal", index: "03", label: "ARSENAL" },
  { id: "training", index: "04", label: "TRAINING" },
  { id: "comms", index: "05", label: "COMMS" },
];

export const bootLines = [
  "> BOOTING STELLAR009 TERMINAL — BUILD 2.1.0",
  "> LOADING RENDER PIPELINES ... URP / HDRP",
  "> THEME PROFILE LOADED — CRYO / AZURE R6",
  "> CALIBRATING HUD ELEMENTS",
  "> RETRIEVING MISSION LOG [4 FILES]",
  "> ACCESS GRANTED — WELCOME, OPERATOR",
];
