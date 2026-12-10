export const PROFILE = {
  name: 'Harsha Reddy',
  fullName: 'Sri Harsha Reddy Nallapareddy',
  role: 'Full-Stack Software Developer',
  email: 'sriharsha.nallapareddy@gmail.com',
  github: 'https://github.com/vs-harsha',
  linkedin: 'https://www.linkedin.com/in/vs-harsha/',
  location: 'Andhra Pradesh, India',
  // Paste your Google Drive / hosted PDF resume link here (or '/resume.pdf' if placed in public/resume.pdf)
  resumeUrl: 'https://drive.google.com/file/d/1KdoOXyqKWRxpdg7q_umEOgB_Nkf7ka2X/view?usp=drivesdk',
  summary:
    '2024 B.Tech Computer Science graduate with hands-on frontend internship experience and a solid foundation across Java, SQL, REST APIs, and modern React interfaces. Focused on writing maintainable code, shipping responsive UIs, and growing into end-to-end Java full-stack systems.',
};

export const HERO_METRICS = [
  { label: 'Degree', value: '7.85', detail: 'B.Tech CSE · 2024' },
  { label: 'Core Focus', value: 'Java + React', detail: 'Full-Stack Systems' },
];

export const ENGINEERING_PILLARS = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend & Relational Data',
    detail:
      'Object-oriented Java fundamentals, Spring Boot REST architecture, JDBC/SQL queries, schema design, and MySQL persistence.',
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Engineering',
    detail:
      'Responsive interfaces built with React, JavaScript ES6+, HTML5, CSS3, and Tailwind CSS with accessible interactive states.',
  },
  {
    id: 'integration',
    index: '03',
    title: 'APIs, Tooling & Delivery',
    detail:
      'REST API integration, JSON data pipelines, Git/GitHub workflows, Docker Compose setups, and SDLC team collaboration.',
  },
];

export const PROJECTS = [
  {
    id: 'yatrapool',
    wireframeType: 'yatrapool',
    filterGroup: 'web',
    title: 'YatraPool',
    category: 'Full-Stack & Mobile',
    year: '2026',
    shortDesc:
      'Travel-demand aggregation platform connecting passengers on shared routes so verified bus operators can submit group pricing offers.',
    tags: ['Next.js', 'TypeScript', 'Flutter', 'Supabase'],
    ctaLabel: 'GitHub',
    ctaType: 'github',
    githubUrl: 'https://github.com/vs-harsha/Yatrapool',
    liveUrl: null,
    overview:
      'Multi-platform travel-demand aggregation system pairing a Next.js + TypeScript web app and Flutter Material 3 mobile app with Supabase PostgreSQL, RLS policies, and Deno Edge Functions.',
    architecture:
      'Next.js web + Flutter mobile clients backed by Supabase PostgreSQL, RPC aggregation, and Edge Functions.',
    highlights: [
      'Aggregates non-binding passenger seat pre-requests by route and travel date via PostgreSQL RPCs.',
      'Enables verified bus operators to submit competitive group pricing offers to demand pools.',
      'Monorepo architecture spanning Next.js web, Flutter iOS/Android, and Supabase RLS migrations.',
    ],
  },
  {
    id: 'madanur-portal',
    wireframeType: 'portal',
    filterGroup: 'web',
    title: 'Madanur Village Digital Portal',
    category: 'Web Application',
    year: '2026',
    shortDesc:
      'Responsive community heritage portal showcasing local temples, landmarks, and village updates with modular React views.',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Netlify'],
    ctaLabel: 'View Live',
    ctaType: 'github',
    githubUrl: 'https://github.com/vs-harsha/madanur-village',
    liveUrl: 'https://madanurvilllage.netlify.app/',
    overview:
      'Designed and built a fast, mobile-first digital hub for Madanur village to present cultural heritage, spiritual landmarks, and community announcements through a clean component architecture.',
    architecture: 'Vite + React SPA with client-side routing and Netlify redirect rules.',
    highlights: [
      'Modular React component hierarchy separating landmarks, temples, and news feeds.',
      'Responsive editorial layout optimized across mobile, tablet, and desktop breakpoints.',
      'Configured Netlify SPA fallback rules and lightweight asset delivery.',
    ],
  },
  {
    id: 'velvettone-audio-engine',
    wireframeType: 'velvettone',
    filterGroup: 'web',
    title: 'VelvetTone Audio Engine',
    category: 'Hi-Fi Streaming UI',
    year: '2025',
    shortDesc:
      'Lossless high-fidelity music streaming web app built with SvelteKit 2, TypeScript, Tailwind CSS v4, and a proxy API layer.',
    tags: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    ctaLabel: 'View Live',
    ctaType: 'github',
    githubUrl: 'https://github.com/vs-harsha/VelvetTone-Audio-Engine',
    liveUrl: 'https://velvet-tone-audio-engine.netlify.app/',
    overview:
      'High-fidelity lossless audio streaming and discovery interface built on SvelteKit v2 (Svelte 5 runes) and TypeScript. Features lossless FLAC playback support, first-party /api/proxy routing to avoid CORS issues, and Netlify/Docker deployment targets.',
    architecture: 'SvelteKit 2 + Svelte 5 TypeScript SPA/SSR with /api/proxy API relay and Netlify adapter.',
    highlights: [
      'Reactive Svelte 5 rune-driven player state, queue management, and lossless format playback.',
      'First-party /api/proxy server route relaying external Hi-Fi catalog API calls cleanly.',
      'Deployed on Netlify with Docker Compose support and Tailwind CSS v4 styling.',
    ],
  },
  {
    id: 'movieranger',
    wireframeType: 'media',
    filterGroup: 'web',
    title: 'MovieRanger Media Platform',
    category: 'Full-Stack Web App',
    year: '2026',
    shortDesc:
      'Full-stack movie discovery catalog featuring multi-format filtering, Express REST endpoints, MySQL persistence, and Docker.',
    tags: ['React', 'REST APIs', 'MySQL', 'Docker'],
    ctaLabel: 'View Live',
    ctaType: 'modal',
    githubUrl: 'https://github.com/vs-harsha/MovieRanger',
    liveUrl: 'https://movieranger.netlify.app',
    overview:
      'End-to-end movie catalog and search experience pairing a responsive React + Tailwind interface with a Node.js/Express backend, relational MySQL schema, and containerized Docker Compose setup.',
    architecture: 'React + Vite client communicating with Express REST API and Dockerized MySQL.',
    highlights: [
      'Real-time search and multi-facet filtering by language, format, and video quality.',
      'Relational MySQL database initialization scripts, seed pipeline, and connection pooling.',
      'Containerized multi-service workflow using Dockerfile and compose.yaml.',
    ],
  },
  {
    id: 'audio-cue-maker',
    wireframeType: 'audio',
    filterGroup: 'tools',
    title: 'Audio CUE & M3U Maker',
    category: 'Desktop Utility',
    year: '2026',
    shortDesc:
      'Windows PySide6 desktop app that scans WAV/FLAC CD rips, parses EAC logs, batch-renames tracks safely, and validates CUE/M3U output.',
    tags: ['Python', 'PySide6', 'EAC Parser', 'CUE / M3U'],
    ctaLabel: 'Inspect Specs',
    ctaType: 'modal',
    githubUrl: 'https://github.com/vs-harsha/AudioCueMaker',
    liveUrl: null,
    downloadUrl: '/downloads/AudioCueMaker.exe',
    downloadLabel: 'Download Windows EXE (45 MB)',
    snapshots: [
      {
        src: '/snapshots/audio-cue-maker-cue-view.png',
        label: 'CUE & M3U Maker',
        caption: '5-step workflow sidebar, album metadata editor, color-coded track table, and application log.',
      },
      {
        src: '/snapshots/audio-cue-maker-telegram-view.png',
        label: 'Telegram Post Maker',
        caption: 'Release title parser, internet movie metadata lookup, and one-click formatted Telegram post output.',
      },
    ],
    overview:
      'Desktop engineering utility built for audiophile CD rip libraries. Scans album folders for WAV and FLAC pairs, extracts TOC durations from EAC logs, performs collision-safe two-phase renaming with undo, and generates validated CUE sheets and M3U playlists.',
    architecture: 'Python 3 + PySide6 GUI with drag-and-drop, pre-flight linter, and disk-verified writer.',
    highlights: [
      'Two-phase temp-rename engine with collision checks and full rollback undo.',
      'Pre-flight and post-generation validation ensuring every CUE and #EXTINF M3U path resolves on disk.',
      'Color-coded track status table with drag-and-drop support for folders, .log, and .cue files.',
    ],
  },
  {
    id: 'ttd-form-assistant',
    wireframeType: 'extension',
    filterGroup: 'tools',
    title: 'TTD Form Assistant',
    category: 'Chrome Extension',
    year: '2025',
    shortDesc:
      'Manifest V3 browser extension for managing multi-profile form presets with native DOM event dispatching and field verification.',
    tags: ['JavaScript', 'Manifest V3', 'Chrome API', 'DOM Events'],
    ctaLabel: 'Inspect Specs',
    ctaType: 'modal',
    githubUrl: null,
    liveUrl: null,
    overview:
      'Privacy-first Chrome extension designed to populate multi-person registration forms cleanly from local browser storage using native input/change event dispatching compatible with React, Vue, and Angular apps.',
    architecture: 'Chrome Manifest V3 popup, background worker, content script FIELD_MAPPINGS, and chrome.storage.local.',
    highlights: [
      'Programmatic DOM value injection with native event dispatch for SPA framework state sync.',
      'Configurable field detection engine matching id, name, placeholder, and aria-label attributes.',
      'Built-in verification panel reporting matched vs. missed fields with 100% local storage.',
    ],
  },
  {
    id: 'sms-encryption',
    wireframeType: 'cipher',
    filterGroup: 'mobile',
    title: 'Android SMS Encryption System',
    category: 'Mobile Security App',
    year: '2024',
    shortDesc:
      'Offline-first Android messaging utility securing cellular GSM SMS payloads end-to-end with key-driven AES encryption.',
    tags: ['Java', 'Android', 'AES-256', 'GSM SMS'],
    ctaLabel: 'GitHub',
    ctaType: 'modal',
    githubUrl: null,
    liveUrl: null,
    overview:
      'Academic engineering project delivering confidential SMS communication without internet access. Plaintext messages are encrypted locally via AES before dispatch over standard GSM telephony.',
    architecture: 'Native Android Java engine with BroadcastReceiver SMS interception & XML UI.',
    highlights: [
      'Zero internet dependency: encrypts and transmits directly over GSM SmsManager.',
      'Symmetric key-based AES cipher pipeline with dedicated Inbox and Sent views.',
      'Background BroadcastReceiver detects incoming encrypted payloads for instant decryption.',
    ],
  },
  {
    id: 'audiophile-cart',
    wireframeType: 'cart',
    filterGroup: 'web',
    title: 'AudioPhile Cart',
    category: 'E-Commerce Web UI',
    year: '2024',
    shortDesc:
      'Audiophile e-commerce storefront for IEMs, DACs/DAPs, AMPs, and accessories with a dark studio theme and multi-step checkout.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    ctaLabel: 'GitHub',
    ctaType: 'github',
    githubUrl: 'https://github.com/vs-harsha/AudioPhileCart',
    liveUrl: null,
    overview:
      'Audiophile e-commerce storefront for IEMs, DACs/DAPs, AMPs, and accessories featuring a dark studio theme, multi-step checkout, and synchronized client-side cart persistence.',
    architecture: 'Multi-page semantic HTML5 + modular CSS3 layout backed by localStorage cart controller.',
    highlights: [
      'Dedicated category browsing across IEMs, DACs/Amps, and checkout summary pages.',
      'Persistent client-side cart state synced dynamically across pages via localStorage.',
      'Lightweight zero-dependency vanilla JavaScript cart management and badge counter.',
    ],
  },
];

export const TECH_STACK = [
  { id: 'java', name: 'Java', role: 'Core OOP & Backend', variant: 'charcoal', code: 'JV' },
  { id: 'spring', name: 'Spring Boot', role: 'Enterprise REST Services', variant: 'cream', code: 'SB' },
  { id: 'jdbc', name: 'JDBC / SQL', role: 'Relational Data & Queries', variant: 'terracotta', code: 'SQL' },
  { id: 'js', name: 'JavaScript', role: 'ES6+ & Async Logic', variant: 'cream', code: 'JS' },
  { id: 'react', name: 'React', role: 'Component UI Architecture', variant: 'terracotta', code: 'RE' },
  { id: 'html5', name: 'HTML5', role: 'Semantic Markup', variant: 'cream', code: 'H5' },
  { id: 'css3', name: 'CSS3', role: 'Grid, Flex & Motion', variant: 'charcoal', code: 'C3' },
  { id: 'rest', name: 'REST APIs', role: 'HTTP / JSON Integration', variant: 'cream', code: 'API' },
  { id: 'git', name: 'Git', role: 'Version Control & Flow', variant: 'cream', code: 'GIT' },
  { id: 'docker', name: 'Docker', role: 'Containers & Compose', variant: 'charcoal', code: 'DK' },
  { id: 'mysql', name: 'MySQL', role: 'Schema & RDBMS', variant: 'cream', code: 'MY' },
  { id: 'tailwind', name: 'Tailwind CSS', role: 'Design Systems', variant: 'terracotta', code: 'TW' },
  { id: 'node', name: 'Node.js', role: 'Express Backends', variant: 'charcoal', code: 'ND' },
  { id: 'android', name: 'Android', role: 'Native Mobile & XML', variant: 'cream', code: 'AD' },
  { id: 'maven', name: 'Maven', role: 'Java Build & Deps', variant: 'terracotta', code: 'MV' },
  { id: 'vite', name: 'Vite', role: 'Fast Frontend Bundling', variant: 'cream', code: 'VT' },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'btech',
    period: '2020–2024',
    title: 'B.Tech in CSE',
    org: 'Pace Institute of Technology',
    meta: '7.85 CGPA · Graduated',
    branch: 'up',
    tone: 'charcoal',
    summary:
      'Completed Bachelor of Technology in Computer Science & Engineering with strong foundations in Java, Data Structures, DBMS, and Cryptography.',
  },
  {
    id: 'iitk',
    period: '2024',
    title: 'Full-Stack Cert',
    org: 'IIT Kanpur',
    meta: 'Web & Database Systems',
    branch: 'down',
    tone: 'terracotta',
    summary:
      'Earned Full Stack Web Development certification covering modern frontend architecture, backend services, and relational database integration.',
  },
  {
    id: 'intern',
    period: 'Feb–Sep 2025',
    title: 'Frontend Dev Intern',
    org: 'Pharma Soft Sol',
    meta: '8 Mos · REST APIs & UI',
    branch: 'up',
    tone: 'terracotta',
    summary:
      'Built responsive web interfaces with HTML5, CSS3, and JavaScript; integrated REST APIs, handled JSON payloads, and delivered UI enhancements across SDLC.',
  },
  {
    id: 'fullstack',
    period: '2025–2026',
    title: 'Full-Stack Builds',
    org: 'Independent Engineering',
    meta: 'Java · React · Docker',
    branch: 'down',
    tone: 'charcoal',
    summary:
      'Architected full-stack applications combining Java/Spring Boot concepts, React SPAs, MySQL persistence, and containerized Docker workflows.',
  },
];

export const INTERNSHIP_DETAILS = {
  role: 'Frontend Application Development Intern',
  company: 'Pharma Soft Sol',
  duration: 'February 2025 – September 2025',
  highlights: [
    'Developed responsive, user-friendly web interfaces using HTML5, CSS3, and JavaScript.',
    'Integrated REST APIs to fetch, parse, and render dynamic JSON payloads reliably.',
    'Implemented client-side form validation, event handling, and cross-browser layout fixes.',
    'Collaborated across feature iterations with practical exposure to the full SDLC.',
  ],
};

export const EDUCATION_LIST = [
  {
    id: 'btech',
    degree: 'B.Tech — Computer Science & Engineering',
    school: 'Pace Institute of Technology and Sciences',
    location: 'Vallur, Andhra Pradesh',
    period: '2020–2024',
    grade: 'CGPA 7.85 / 10',
    status: 'Graduated',
    summary:
      'Focused on Core Java, Object-Oriented Programming, Data Structures, DBMS, Web Technologies, and Cryptography.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (M.P.C.)',
    school: 'M.S.R Junior College',
    location: 'Chimakurthy, Andhra Pradesh',
    period: '2018–2020',
    grade: 'CGPA 6.85 / 10',
    status: 'Completed',
    summary:
      'Mathematics, Physics, and Chemistry foundation preparing for engineering problem solving and quantitative reasoning.',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    school: 'Montessori High School',
    location: 'Andhra Pradesh',
    period: '2017–2018',
    grade: 'CGPA 8.5 / 10',
    status: 'Completed',
    summary:
      'Completed secondary schooling with strong academic consistency across mathematics and sciences.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'iit-kanpur',
    title: 'Full Stack Web Development Certification',
    issuer: 'IIT Kanpur',
    tag: 'Full-Stack Architecture',
  },
  {
    id: 'pharma-cert',
    title: 'Frontend Web Development Internship Certification',
    issuer: 'Pharma Soft Sol',
    tag: '8 Months Industry',
  },
];

export const INTERESTS_LIST = [
  {
    id: 'hifi-audio',
    index: '01',
    icon: 'Headphones',
    title: 'Hi-Fi & Lossless Audio',
    description:
      'Exploring lossless FLAC/WAV pipelines, IEMs and DACs — inspiring tools like VelvetTone, Audio CUE Maker, and my Hi-Res World channel.',
    tag: 'Audio Tech',
    channel: {
      name: 'Hi-Res World',
      platform: 'Telegram Channel',
      url: 'https://t.me/+k5XRs4gHNPc1MDU1',
      summary:
        'I run my own Telegram channel, Hi-Res World, where I rip and share lossless songs from Audio CDs (ACD) as well as Amazon Music, TIDAL, and Qobuz.',
      highlights: [
        'Lossless Audio CD (ACD) rips verified and organized with clean track metadata',
        'Hi-Res FLAC tracks ripped from Amazon Music, TIDAL, and Qobuz',
        'Direct community sharing on the Hi-Res World Telegram channel',
      ],
    },
  },
  {
    id: 'watching-movies',
    index: '02',
    icon: 'Film',
    title: 'Watching Movies',
    description:
      'Enjoying Telugu, Hindi, and global cinema across high-bitrate Blu-ray, REMUX, and Atmos formats — which inspired MovieRanger.',
    tag: 'Cinema',
    channel: {
      name: 'MovieRanger',
      icon: 'Film',
      platform: 'Web Application',
      eyebrow: 'Cinema · Web Application',
      ctaLabel: 'Open MovieRanger',
      linkLabel: 'Live Site',
      url: 'https://movieranger.netlify.app',
      githubUrl: 'https://github.com/vs-harsha/MovieRanger',
      summary:
        'My full-stack movie discovery platform built for cinema enthusiasts — browse Blu-ray ISO, REMUX, and WEB-DL collections across Telugu, Hindi, and English.',
      highlights: [
        'Curated Blu-ray ISO, REMUX, 4K UHD, and WEB-DL movie catalog',
        'Multi-language discovery across Telugu, Hindi, and English cinema',
        'Built with React, Express REST API, MySQL, and Docker',
      ],
    },
  },
  {
    id: 'devtools',
    index: '03',
    icon: 'Wrench',
    title: 'Developer & Workflow Tools',
    description:
      'Building practical desktop utilities and browser extensions that automate repetitive tasks cleanly without bloat.',
    tag: 'Automation',
  },
  {
    id: 'ui-design',
    index: '04',
    icon: 'LayoutGrid',
    title: 'Editorial UI & Design Systems',
    description:
      'Crafting responsive, accessible React and SvelteKit interfaces with clean typography and thoughtful micro-interactions.',
    tag: 'Frontend UI',
  },
];
