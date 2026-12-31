// Public display order is the catalog order. Preserve older record numbers and IDs.
window.PortfolioProjectCatalog = [
    {
        id: "echoworks-training-platform",
        number: "03",
        category: "Web / Interactive Training",
        title: "EchoWorks",
        description: "A browser-based workplace feedback training platform built for a Singapore Red Cross multidisciplinary capstone. It pairs Employee (CARE) and Manager (REAL) pulse surveys with visual-novel scenarios, MindAR physical card scanning, local-first progress syncing and an authorised analytics dashboard.",
        role: "Web application development, Firebase Authentication and Firestore data sync, MindAR card scanning, technical integration and troubleshooting.",
        credits: "Team capstone with Kai Ming (scenario content and scenario-system work) and Gracie (UI/visual design, physical card artwork and 3D character models); integrated into the responsive web app and AR experience by Liu GuangXuan.",
        tools: ["HTML", "CSS", "JavaScript", "Firebase Auth", "Firestore", "MindAR", "Three.js", "GSAP"],
        tags: ["Web", "Firebase", "MindAR", "Interactive Training"],
        featured: true,
        link: "https://echoworks-e3b4d.web.app/",
        liveUrl: "https://echoworks-e3b4d.web.app/",
        githubUrl: "https://github.com/liuguangxuan1230/EchoWorks",
        imageUrl: "imgs/Projects/EchoWorks/EchoWorks_HomePage.jpg",
        caseStudyUrl: "projects.html#case-study-echoworks",
    },
    {
        id: "empire-ai-teacher-hub",
        number: "22",
        category: "Web / Education",
        title: "Empire AI Teacher Hub",
        description: "An internal web workspace built during my Empire AI teaching internship to organise class schedules and run browser-based Python lessons. Designed for instructors to prepare classes, open worksheets and teach coding smoothly.",
        role: "Design, development and ongoing iteration during the Empire AI teaching internship.",
        tools: ["Web", "Python", "Education", "Vercel"],
        tags: ["Web", "Python", "Education", "Vercel"],
        featured: true,
        link: "https://empire-ai-teacher-hub.vercel.app/schedule",
        liveUrl: "https://empire-ai-teacher-hub.vercel.app/schedule",
        githubUrl: "",
        imageUrl: "imgs/Projects/EmpireAI-TeacherHub/empire-ai-teacher-hub.jpg",
    },
    {
        id: "gridding-factors",
        number: "23",
        category: "Unity 6 / Game Development",
        title: "Gridding Factors",
        description: "A hand-drawn bingo deckbuilder built in Unity 6 for the Official Unity Game Jam 2026 around the theme \"Lucky Numbers.\" Marking number-rule cells on a 5x5 board triggers combat buffs and charges Ultimates across a five-encounter run.",
        role: "Gameplay programmer, systems designer and producer — built the Bingo engine, card combat loop, shop system, UI, audio integration, WebGL builds and testing.",
        credits: "Built with Ang Weiyi (Main Artist & Game Tinker: hand-drawn cards, frames, visual identity and game feel). Discloses temporary AI placeholder character/enemy art planned for hand-drawn replacement.",
        tools: ["Unity 6", "C#", "URP 2D", "TextMeshPro", "WebGL"],
        tags: ["Unity", "C#", "Game Dev", "Game Jam", "WebGL"],
        featured: true,
        link: "https://longmai2128.itch.io/gridding-factors",
        liveUrl: "https://longmai2128.itch.io/gridding-factors",
        githubUrl: "https://github.com/liuguangxuan1230/GriddingFactors",
        imageUrl: "imgs/Projects/GriddingFactors/combat_minimal_1920x1080.png",
    },
    {
        id: "pindou-3d-bead-studio",
        number: "24",
        category: "3D Web App / Creative Tech",
        title: "PinDou",
        description: "A playful, local-first 3D fuse-bead studio in the browser built with Next.js, TypeScript and Three.js. Users can paint on WebGL pegboards up to 48x48, collaborate in shared LAN co-op rooms, convert photos into bead patterns with LAB colour matching and export production briefs.",
        role: "Solo product engineering, 3D WebGL editor, co-op room sync, image-to-bead conversion, pricing estimate engine and automated Playwright testing.",
        tools: ["Next.js", "TypeScript", "Three.js", "WebGL", "Tailwind CSS", "Playwright"],
        tags: ["Next.js", "TypeScript", "Three.js", "3D", "Web App"],
        featured: true,
        link: "https://github.com/liuguangxuan1230/pindou",
        githubUrl: "https://github.com/liuguangxuan1230/pindou",
        liveUrl: "",
        imageUrl: "imgs/Projects/PinDou/pindou-banner.png",
        initials: "PD",
    },
    {
        id: "stickar-ar-firebase",
        number: "01",
        category: "Unity AR / Web App",
        title: "StickAR",
        description: "A cross-platform AR sticky-note social platform pairing an Android Unity AR app with a real-time web companion dashboard. Users scan physical markers to unlock 3D virtual boards, post custom sticky notes and earn XP and tokens synced through Firebase.",
        role: "Co-developer of the Unity AR application, Firebase Realtime Database/Auth integration and companion web dashboard.",
        credits: "Built collaboratively by Liu GuangXuan and Ng Kiang Hwee.",
        tools: ["Unity", "C#", "AR", "HTML", "JavaScript", "Tailwind CSS", "Firebase"],
        tags: ["Unity", "AR", "Firebase", "JavaScript", "Web App"],
        featured: false,
        link: "https://stickar-36faf.web.app/",
        liveUrl: "https://stickar-36faf.web.app/",
        githubUrl: "https://github.com/liuguangxuan1230/StickAR",
        imageUrl: "imgs/Projects/StickAR/stickar-webapp.png",
        initials: "SA",
    },
    {
        id: "labrats-vr-learning-concept",
        number: "02",
        category: "Unity VR / Data Dashboard",
        title: "LabRats & LabStats",
        description: "A VR science education experience built in Unity with the XR Interaction Toolkit, paired with LabStats, a real-time Firebase web dashboard for reviewing experiment results. Students test gravity and drop-height parameters in VR while attempts sync immediately to their web profile.",
        role: "Main ITD coder and core game-flow programming; built Gravity Lab mechanics and scene setup, partial VFX, Firebase database architecture and documentation, and LabStats authentication and web UI.",
        credits: "Developed by G2KM Studio: Keagan (Ng Kiang Hwee), Arai Mio Ashley and Gracie Arianne Peh. Companion dashboard repo: https://github.com/liuguangxuan1230/LabStats",
        tools: ["Unity", "C#", "XR Interaction Toolkit", "HTML", "JavaScript", "Firebase"],
        tags: ["Unity", "VR", "Firebase", "Education", "Web App"],
        featured: false,
        link: "https://labrats-ee791.firebaseapp.com/",
        liveUrl: "https://labrats-ee791.firebaseapp.com/",
        githubUrl: "https://github.com/liuguangxuan1230/LabRats",
        imageUrl: "imgs/Projects/LabRats/labstats-preview.png",
        initials: "LR",
    },
    {
        id: "politeload-course-download-utility",
        number: "21",
        category: "Python / Productivity",
        title: "CourseCarry",
        description: "An experimental local-first Python utility (v0.6.3-alpha) for archiving personal assignment submissions from POLITEMall/Brightspace. Currently undergoing updates.",
        role: "Personal Python automation project",
        tools: ["Python", "PySide6", "Playwright", "SQLite"],
        tags: ["Python", "Automation", "Productivity"],
        featured: false,
        link: "",
        githubUrl: "https://github.com/liuguangxuan1230/CourseCarry",
        imageUrl: "imgs/Projects/CourseCarry/coursecarry-dashboard.png",
        initials: "CC",
        caseStudyUrl: "projects.html#case-study-coursecarry",
    },
    {
        id: "zicraft",
        number: "25",
        category: "Web / Education",
        title: "ZiCraft (字工坊)",
        description: "Children build Chinese characters and trace them by hand. ZiCraft pairs Mandarin audio with illustrated scenes from Singapore, word quizzes and spelling practice for Primary 1 to 6. Parents can save weekly word lists in their browser.",
        role: "Designed and built the guided activities, touch writing pad and Parent Hub for managing weekly spelling practice.",
        tools: ["JavaScript", "HTML", "CSS", "Canvas", "Web Speech API", "SVG"],
        tags: ["Web", "Education", "Chinese", "Open Source"],
        featured: false,
        link: "https://liuguangxuan1230.github.io/ZiCraft/",
        liveUrl: "https://liuguangxuan1230.github.io/ZiCraft/",
        githubUrl: "https://github.com/liuguangxuan1230/ZiCraft",
        imageUrl: "imgs/Projects/ZiCraft/zicraft.png",
    },
    {
        id: "burnt-cones-website-revamp",
        number: "18",
        category: "Web Design",
        title: "Burnt Cones Website Revamp",
        description: "A five-page gelato and coffee website covering the brand story, flavours, outlets and contact details, built with responsive layouts and interactive sections.",
        role: "Built the website; teammates created the logo, promotional graphics and project documentation.",
        tools: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        featured: false,
        link: "https://liuguangxuan1230.github.io/BurntConesRevamp/",
        liveUrl: "https://liuguangxuan1230.github.io/BurntConesRevamp/",
        githubUrl: "https://github.com/liuguangxuan1230/BurntConesRevamp",
        imageUrl: "imgs/Projects/BurntConesRevamp/BurntConesRevamp_HomePage.jpg",
    },
    {
        id: "carbon-creative-website",
        number: "19",
        category: "Web / UI",
        title: "Carbon Creative Website",
        description: "A multi-page creative studio website presenting services, sample work, studio background and contact pages with lightweight page transitions.",
        tools: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
        tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
        featured: false,
        link: "https://liuguangxuan1230.github.io/Carbon-Creative/",
        liveUrl: "https://liuguangxuan1230.github.io/Carbon-Creative/",
        githubUrl: "https://github.com/liuguangxuan1230/Carbon-Creative",
        imageUrl: "imgs/Projects/CarbonCreative/CarbonCreative_HomePage.jpg",
    },
    {
        id: "personal-portfolio-website",
        number: "04",
        category: "Frontend / Portfolio",
        title: "Past Portfolio",
        description: "An earlier personal portfolio site featuring project, blog and background pages, animated navigation and a Swiper carousel.",
        tools: ["HTML", "CSS", "JavaScript", "jQuery", "Swiper"],
        tags: ["HTML", "CSS", "JavaScript", "jQuery", "Swiper"],
        featured: false,
        link: "https://liuguangxuan1230.github.io/NP-FED/",
        liveUrl: "https://liuguangxuan1230.github.io/NP-FED/",
        githubUrl: "https://github.com/liuguangxuan1230/NP-FED",
        imageUrl: "imgs/Projects/PastPortfolio/past-portfolio-preview.png",
        initials: "PP",
    },
    {
        id: "yl-clothes-tailor-website",
        number: "05",
        category: "Web Design",
        title: "YL Clothes",
        description: "Professional tailor shop website focused on showcasing services and improving customer engagement.",
        tags: ["HTML", "CSS", "JavaScript", "UI Design"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "3d-environment-walkthrough",
        number: "06",
        category: "3D Environment Art",
        title: "3D Environment Walkthrough",
        description: "Real-time 3D walkthrough focused on environment composition using Unity and Maya.",
        tags: ["Unity", "Maya", "Shader Graph", "Environment Design"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "music-video-motion-graphics",
        number: "07",
        category: "Motion Graphics",
        title: "Music Video Motion Graphic",
        description: "Motion graphics piece edited with After Effects and Premiere Pro for rhythmic visual storytelling.",
        tags: ["After Effects", "Premiere Pro", "Motion Graphics", "Video Editing"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "interactive-3d-gameplay",
        number: "08",
        category: "Game / Interactive 3D",
        title: "Interactive 3D Gameplay Prototype",
        description: "Unity gameplay prototype built with C# interaction logic and playable 3D scene flow.",
        tags: ["Unity", "C#", "3D Interaction", "Gameplay"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "spatial-level-design-gameplay",
        number: "09",
        category: "Level Design",
        title: "Spatial Level Design Gameplay",
        description: "Playable level-design study focused on spatial flow, pacing, and readable navigation.",
        tags: ["Level Design", "Gameplay", "Whiteboxing", "Spatial Planning"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "ux-kiosk-usability-study",
        number: "10",
        category: "UI/UX Research",
        title: "Kiosk UX Testing Study",
        description: "Kiosk interface study using Figma, personas, and usability testing to improve user flow.",
        tags: ["Figma", "Persona", "Usability Testing", "UX Research"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "mcdonald-logo-animation-study",
        number: "11",
        category: "Motion Branding",
        title: "McDonald Logo Animation Study",
        description: "Logo animation study created in After Effects with timing, shape motion, and brand polish.",
        tags: ["Logo Animation", "After Effects", "Branding", "Motion"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "3d-pyramid-bluray-menu",
        number: "12",
        category: "Motion Design",
        title: "3D Pyramid Blu-ray Menu",
        description: "Animated Blu-ray menu concept built in After Effects with 3D composition and interface motion.",
        tags: ["After Effects", "3D Composition", "Menu Design", "Visual Effects"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "set-extension-green-screen",
        number: "13",
        category: "Video Compositing",
        title: "Green Screen Composite",
        description: "Video compositing piece using After Effects for keying, set extension, and scene integration.",
        tags: ["Compositing", "Green Screen", "Set Extension", "After Effects"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "carboncreative-branding-campaign",
        number: "14",
        category: "Branding & Social Media",
        title: "CarbonCreative Branding Campaign",
        description: "Visual identity and social campaign concept shaped through branding and content design.",
        tags: ["Branding", "Campaign", "Newsletter", "Social Media"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "experiential-design-g2km",
        number: "15",
        category: "Experiential Design",
        title: "G2KM Experiential Design",
        description: "Experience-design concept combining VR prototyping, audience journey planning, and storytelling.",
        tags: ["Experiential Design", "VR Prototype", "Figma", "Storytelling"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "realtime-3d-modular-study",
        number: "16",
        category: "3D Real-Time",
        title: "Real-Time 3D Modular Assets",
        description: "Modular 3D asset study focused on trim sheets, whiteboxing, and real-time environment planning.",
        tags: ["Modular Assets", "Trim Sheet", "PureRef", "Whitebox"],
        featured: false,
        link: "",
        imageUrl: "",
    },
    {
        id: "editorial-portfolio-experience",
        number: "17",
        category: "Creative Web / Interaction Design",
        title: "Editorial Portfolio Experience",
        description: "Alternate portfolio website exploring bold typography, responsive editorial layouts, lightweight motion, and Firebase-connected project storytelling.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Interaction Design"],
        featured: false,
        link: "",
        imageUrl: "",
    },
];

// Display policy only: archived projects remain in the catalog and in Firestore.
// Explicit visibility saves can restore a project without changing this file.
window.PortfolioProjectPolicy = (() => {
    const normalize = (value) => String(value || "").trim().replace(/\s+/g, " ").toLowerCase();
    const archivedIds = new Set([
        "yl-clothes-tailor-website", "3d-environment-walkthrough", "music-video-motion-graphics",
        "interactive-3d-gameplay", "spatial-level-design-gameplay", "ux-kiosk-usability-study",
        "mcdonald-logo-animation-study", "3d-pyramid-bluray-menu", "set-extension-green-screen",
        "carboncreative-branding-campaign", "experiential-design-g2km", "realtime-3d-modular-study",
        "editorial-portfolio-experience",
    ]);
    const catalog = new Map(window.PortfolioProjectCatalog.map((project) => [project.id, project]));
    // Both sites use the same copy, order and aliases, even for older Firestore IDs.
    const titles = new Map(window.PortfolioProjectCatalog.map((project) => [normalize(project.title), project]));
    const aliases = new Map([
        ["echo works", "echoworks-training-platform"],
        ["labrats", "labrats-vr-learning-concept"], ["lab rats", "labrats-vr-learning-concept"],
        ["politeload", "politeload-course-download-utility"], ["course carry", "politeload-course-download-utility"],
        ["teacher hub", "empire-ai-teacher-hub"], ["empireai", "empire-ai-teacher-hub"],
        ["personal portfolio", "personal-portfolio-website"], ["tailor", "yl-clothes-tailor-website"],
    ]);
    function profile(project) {
        const title = normalize(project.title);
        return catalog.get(project.id) || titles.get(title) || catalog.get(aliases.get(title));
    }
    function rank(project) {
        const entry = profile(project);
        return entry ? window.PortfolioProjectCatalog.indexOf(entry) : catalog.size;
    }
    function summary(project) {
        const text = String(project.description || profile(project)?.description || "").replace(/\s+/g, " ").trim();
        return text.match(/^.*?[.!?]["”]?(?=\s|$)/)?.[0] || text || "Creative media project focused on clear interaction and visual execution.";
    }
    const archivedTitles = new Set(window.PortfolioProjectCatalog.filter((project) => archivedIds.has(project.id)).map((project) => normalize(project.title)));
    const approvedIds = new Set(["personal-portfolio-website", "burnt-cones-website-revamp", "carbon-creative-website", "echoworks-training-platform"]);
    const legacyDescriptions = new Set([
        "Responsive portfolio website built with modern web technologies and interactive animations.",
        "Responsive portfolio website built with JavaScript, Firebase, and interactive animations.",
        "Multi-page gelato and coffee website with flavour, location, and contact pages.",
        "An earlier portfolio website with projects, blog and background pages, animated navigation, and a carousel.",
        "Unity training platform for Singapore Red Cross workplace communication scenarios.",
    ]);
    function isListed(project) {
        if (!project || project.publicationState === "draft" || project.state === "draft") return false;
        if (typeof project.portfolioVisible === "boolean") return project.portfolioVisible;
        return !archivedIds.has(project.id) && !archivedTitles.has(normalize(project.title));
    }
    function prepare(project) {
        const result = { ...project };
        const approved = profile(project);
        if (!approved) return result;
        // Fill old blank previews without replacing an editor's custom image or cover.
        if (!result.imageUrl && !result.coverImage && approved.imageUrl) result.imageUrl = approved.imageUrl;
        if (!approvedIds.has(approved.id)) return result;
        // Keep the document ID and custom fields; only the approved identity/links are authoritative.
        ["title", "link", "githubUrl", "liveUrl"].forEach((key) => { result[key] = approved[key]; });
        const legacyCopy = !result.description || legacyDescriptions.has(result.description)
            || (approved.id === "echoworks-training-platform" && /^currently working on it[.!]?$/i.test(result.description.trim()));
        if (legacyCopy) result.description = approved.description;
        if (!result.category || legacyCopy) result.category = approved.category;
        if (!result.tools?.length || legacyCopy) result.tools = [...approved.tools];
        if (!result.tags?.length || legacyCopy) result.tags = [...approved.tags];
        ["role", "credits"].forEach((key) => {
            if (!result[key] && approved[key]) result[key] = approved[key];
        });
        return result;
    }
    function imageURL(value) {
        const path = String(value || "");
        const local = path.replace(/^(?:\.\/|\.\.\/)?imgs\//, "imgs/");
        return local.startsWith("imgs/") ? local : path;
    }
    return Object.freeze({ isListed, prepare, imageURL, profile, rank, summary });
})();
