export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'web' | 'systems' | 'games';
  categoryLabel: string;
  contextLabel: string;
  summary: string;
  learningNote: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  customVisual?: 'lost-and-found' | 'n8n-workflow';
  links: {
    label: string;
    url: string;
  }[];
  statusNote?: string;
}

export interface ArtGalleryItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
  src: string;
  alt: string;
}

export interface SkillGroup {
  title: string;
  items: {
    name: string;
    level: string;
    note?: string;
  }[];
}

export const PROFILE = {
  name: 'Raj Vishwakarma',
  headline: 'B.Sc. Information Technology Student · Aspiring Python Developer · Community Builder',
  location: 'Vikhroli (West), Mumbai, Maharashtra, India',
  email: 'rajvishwakarma2305@gmail.com',
  linkedin: 'https://www.linkedin.com/in/raj-vishwakarma-03811142a',
  github: 'https://github.com/Rajvishwakarma2305',
  heroPortrait: '/assets/aistudio/ChatGPT_Image_Aug_22_2026_03_48_25_PM-1mb_19aa24ff.jpeg',
  campusCodersPoster: '/assets/aistudio/Campus_Coders__Build_Something_Amazing_36cfd4bb.png',
  campusCodersAnnouncement: 'https://lnkd.in/p/dvw9PXru',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'College',
    value: 'DG Ruparel College',
    detail: 'B.Sc. IT · 1st Year (2026–2029)',
  },
  {
    label: 'Community',
    value: 'Campus Coders',
    detail: 'Founder · 30+ to ~85 peak members',
  },
  {
    label: 'Athletics',
    value: 'Taekwondo Silver',
    detail: 'District-level medal · 2025',
  },
  {
    label: 'Availability',
    value: 'Open to Internships',
    detail: '~15 hrs/week · Immediate start',
  },
];

export const EDUCATION = [
  {
    degree: 'B.Sc. Information Technology',
    institution: 'DG Ruparel College of Arts, Science and Commerce, Mumbai',
    period: '2026–2029 · Currently in 1st Year',
    detail: 'Coursework: C Programming, DBMS, Combinational and Sequential Design',
  },
  {
    degree: 'HSC (Higher Secondary Certificate)',
    institution: 'SM Shetty Junior College',
    period: '2025–2026',
    detail: 'Score: 65.50%',
  },
  {
    degree: 'SSC (Secondary School Certificate)',
    institution: 'Secondary School',
    period: 'Completed',
    detail: 'Score: 83%',
  },
];

export const LANGUAGES = [
  { name: 'Hindi', level: 'Fluent' },
  { name: 'English', level: 'Intermediate' },
  { name: 'Marathi', level: 'Intermediate' },
];

export const ART_GALLERY: ArtGalleryItem[] = [
  {
    id: 'sunset-coder',
    title: 'DG Ruparel Campus Sunset',
    caption: 'Student builder life at DG Ruparel College — balancing lectures, code, and community ideas.',
    tag: 'Visual Story · Illustration',
    src: '/assets/aistudio/Cinematic_Coder_at_Sunset-1_4bf5fcf6.png',
    alt: 'Illustrated portrait of Raj Vishwakarma in a black coding hoodie outside DG Ruparel College at sunset',
  },
  {
    id: 'dream-create-grow',
    title: 'Dream, Create, Grow & Taekwondo',
    caption: 'Bringing together coding curiosity and Taekwondo discipline (2025 District-level Silver Medalist).',
    tag: 'Taekwondo & Mindset · Collage',
    src: '/assets/aistudio/Raj_Vishwakarma__Dream__Create__Grow-2_a66367e5.png',
    alt: 'Collage illustration featuring Raj Vishwakarma coding, practicing Taekwondo, and college growth themes',
  },
  {
    id: 'bug-kahan-hai',
    title: 'Bug Kahan Hai?! — Expressive Sketchbook Vibe',
    caption: 'A playful comic reflection of debugging code, sketching characters, and Taekwondo energy.',
    tag: 'Comic Art · Personality',
    src: '/assets/aistudio/ChatGPT_Image_Dec_5__2026__08_43_15_PM_cc0f01f0.webp',
    alt: 'Playful comic illustration of Raj Vishwakarma debugging code and throwing a Taekwondo kick',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'urbanora',
    number: '01',
    title: 'Urbanora',
    subtitle: 'Smart City Planning Platform',
    category: 'web',
    categoryLabel: 'Web & AI Build',
    contextLabel: 'Built with Google Gemini · Learning Frontend',
    summary:
      'Built the complete website for a smart-city planning platform that analyzes urban conditions, generates a Smart Score, and highlights urban problems alongside practical solutions.',
    learningNote:
      'Used Google Gemini to help build the website while new to frontend development; actively studying how the generated frontend components work.',
    stack: ['Web Frontend', 'Google Gemini', 'Map Analysis UI'],
    image: '/assets/aistudio/Screenshot_2026-12-08_180948_d5bc4811.png',
    imageAlt: 'Screenshot of Urbanora Smart City Planning Platform showing interactive map analysis',
    links: [
      { label: 'Live Demo', url: 'https://urbanora.ai.studio' },
      { label: 'GitHub Repo', url: 'https://github.com/Rajvishwakarma2305/URBANORA' },
    ],
  },
  {
    id: 'vitalis',
    number: '02',
    title: 'Vitalis',
    subtitle: 'Hospital Management System',
    category: 'systems',
    categoryLabel: 'Backend & Database',
    contextLabel: 'Python + MySQL -> TypeScript',
    summary:
      'Built an application for adding, removing, and viewing patient records across wards with a clear administrator overview.',
    learningNote:
      'Personally wrote the original backend in Python while learning the language, used ChatGPT for guidance connecting to MySQL, and converted the backend to TypeScript during online publishing with Gemini.',
    stack: ['Python', 'MySQL', 'TypeScript', 'ChatGPT & Gemini'],
    image: '/assets/aistudio/Screenshot_2026-08-21_151410_6a9ffdeb.png',
    imageAlt: 'Screenshot of Vitalis Hospital Management System dashboard showing patient records',
    links: [
      { label: 'Live Demo', url: 'https://vitalis-hospital-dummy-9838.ai.studio' },
      { label: 'GitHub Repo', url: 'https://github.com/Rajvishwakarma2305/Vitalis_Hospital_management_records' },
    ],
  },
  {
    id: 'lost-and-found',
    number: '03',
    title: 'Lost & Found',
    subtitle: 'Collaborative Campus Platform',
    category: 'web',
    categoryLabel: 'Team Frontend',
    contextLabel: 'Team of ~5–6 Students · Inventory Page',
    summary:
      'Worked in a student team of approximately 5–6 builders to create a campus lost-and-found prototype. Contributed frontend development in HTML and CSS and personally handled the Inventory page.',
    learningNote:
      'Built as a local working prototype to practice collaborative team workflows, splitting pages across teammates, and structuring clean HTML/CSS layouts.',
    stack: ['HTML', 'CSS', 'Team Collaboration'],
    customVisual: 'lost-and-found',
    statusNote: 'Local working prototype · Not publicly deployed',
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Rajvishwakarma2305/Lost-and-Found' },
    ],
  },
  {
    id: 'quickplay-arcade',
    number: '04',
    title: 'QuickPlay Arcade',
    subtitle: 'Reaction Game & Rock-Paper-Scissors',
    category: 'games',
    categoryLabel: 'Interactive Game',
    contextLabel: 'Explored OpenAI Codex · Published Earlier',
    summary:
      'Created a compact browser arcade featuring a millisecond reaction speed challenge and Rock-Paper-Scissors.',
    learningNote:
      'Built while exploring OpenAI Codex to understand interactive game loops, timer precision, and immediate visual feedback.',
    stack: ['Web Game', 'OpenAI Codex', 'Interactive UI'],
    image: '/assets/aistudio/Screenshot_2026-09-14_155532_6ec83b48.png',
    imageAlt: 'Screenshot of QuickPlay Arcade showing a 244 ms Reaction Challenge result',
    links: [
      { label: 'LinkedIn Post', url: 'https://lnkd.in/p/d6dhrvpY' },
    ],
  },
  {
    id: 'hotel-n8n',
    number: '05',
    title: 'Hotel Order Management Workflow',
    subtitle: 'Automated Order Triage in n8n',
    category: 'systems',
    categoryLabel: 'Workflow Automation',
    contextLabel: 'Day 3 of Learning n8n · ChatGPT Guidance',
    summary:
      'Automation workflow that collects customer names, contact details, addresses, and order information, stores records in Google Sheets, checks for missing or invalid fields, and flags urgent orders so hotel staff can prioritise them.',
    learningNote:
      'Built on the third day of learning n8n with ChatGPT guidance to practice conditional branching, validation logic, and spreadsheet automation.',
    stack: ['n8n', 'Google Sheets', 'Data Validation', 'ChatGPT'],
    image: '/assets/aistudio/image_b49db639.png',
    imageAlt: 'n8n workflow automation mark representing the Hotel Order Management Workflow',
    customVisual: 'n8n-workflow',
    statusNote: 'Local workflow build · No public link yet',
    links: [],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Programming & Databases',
    items: [
      { name: 'Python', level: 'Good', note: '1st career priority · backend & scripting' },
      { name: 'HTML', level: 'Good', note: 'Semantic structure & responsive pages' },
      { name: 'MySQL', level: 'Good', note: 'DBMS coursework & Vitalis schema' },
      { name: 'C Programming', level: 'Intermediate', note: 'College coursework fundamentals' },
    ],
  },
  {
    title: 'Tools, Design & Automation',
    items: [
      { name: 'Microsoft PowerPoint', level: 'Strong', note: 'Presentations & visual storytelling' },
      { name: 'Canva', level: 'Working–Strong', note: 'Posters, club graphics & layouts' },
      { name: 'VS Code & GitHub', level: 'Working', note: 'Daily editor & repository management' },
      { name: 'Adobe Express', level: 'Working', note: 'Social & graphic assets' },
      { name: 'Git Commands', level: 'Beginner', note: 'Version control basics' },
      { name: 'n8n', level: 'Currently Learning', note: 'Workflow automation & validation' },
    ],
  },
  {
    title: 'AI & Coding Assistants (Practical Use)',
    items: [
      { name: 'Google Gemini', level: 'Practical', note: 'Frontend exploration & TypeScript conversion' },
      { name: 'ChatGPT', level: 'Practical', note: 'MySQL integration & n8n workflow guidance' },
      { name: 'OpenAI Codex', level: 'Practical', note: 'QuickPlay Arcade experimentation' },
    ],
  },
];

export const SOFT_SKILLS = [
  { name: 'Teamwork & Collaboration', highlight: 'Strongest' },
  { name: 'Leadership & Initiative', highlight: 'Strongest' },
  { name: 'Community Management', highlight: 'Campus Coders' },
  { name: 'Communication & Public Speaking', highlight: 'Active' },
  { name: 'Creativity & Sketching', highlight: 'Daily habit' },
  { name: 'Independent Learning', highlight: 'Build-first' },
  { name: 'Explaining Technical Concepts', highlight: 'Peer mentoring' },
];

export const VISION_AND_GOALS = {
  roles: [
    { rank: '01', title: 'Python Developer', status: 'First priority' },
    { rank: '02', title: 'Graphic Designer', status: 'Second priority' },
    { rank: '03', title: 'Software / Full-Stack Developer', status: 'Exploring & developing' },
  ],
  environment:
    'Drawn to startup energy where creativity, initiative, supportive teams, and healthy collaboration thrive—avoiding overly rigid or isolated environments.',
  aspirationalCompanies: ['Meta', 'Anthropic', 'NVIDIA', 'Google', 'OpenAI', 'SpaceX'],
  longTermVision: [
    'Grow into a skilled Python and software developer with real-world team experience.',
    'Explore starting a technology startup over the next 3–5 years.',
    'Launch a tech-focused Instagram page to share clear, beginner-friendly coding content.',
    'Build a reputation as a practical tech educator, community builder, and skilled developer.',
  ],
  honestGrowthAreas: [
    'Limited formal professional experience so far — actively seeking a first real internship.',
    'Continuously deepening core technical fundamentals beyond AI-assisted prototyping.',
    'Building sharper confidence when communicating with technical interviewers.',
  ],
};

export const AVAILABILITY = {
  status: 'Available to start immediately alongside B.Sc. IT college schedule',
  duration: '6 months preferred',
  commitment: '~15 hours / week (internship) · ~4–5 hours / week (job search)',
  stipend: 'Preferred minimum ₹5,000 / month',
  modes: 'Open to Remote, Hybrid, or On-site across India (keeping family comfort and safety in mind)',
};
