export const BRAND = {
  name: 'NOWN Technologies',
  shortName: 'NOWN',
  collective: 'NowOrNever',
  tagline: "Don't Wait. Build the Future.",
  logoPath: '/nown-logo.png',
  availability: 'Available for new client projects',
  // Real contact details
  email: 'singareakshay937@gmail.com',
  phoneDisplay: '+91 70205 40649',
  phoneTel: '+917020540649',
  whatsappNumber: '917020540649',
  location: 'India · Remote Worldwide',
};

export const NAME_IDEAS = [
  {
    name: 'NOWN Technologies',
    note: 'Matches your official logo and stands for "Now Or Never" — bold, urgent, and agency-ready.',
    recommended: true,
  },
  {
    name: 'NowOrNever Labs',
    note: 'Great for product building, SaaS experiments, and rapid startup MVPs.',
  },
  {
    name: 'NOWN Digital Studio',
    note: 'Friendly and approachable for local shop owners seeking digital billing & web apps.',
  },
  {
    name: 'NOWN Systems',
    note: 'Strong enterprise feel for ERP, inventory, accounting, and custom management software.',
  },
];

export const HERO_STATS = [
  { value: '2+', label: 'Live Business Apps', detail: 'Running smoothly every day' },
  { value: '4–5', label: 'Dedicated Developers', detail: 'Friendly, direct team support' },
  { value: '100%', label: 'Safe & Private', detail: 'Secure login for every user' },
  { value: '24/7', label: 'Online Access', detail: 'Use on mobile or computer' },
];

export const TECH_MARQUEE = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'React.js',
  'JWT Auth',
  'MySQL',
  'Docker',
  'REST APIs',
  'Render Cloud',
  'Vercel Edge',
  'WhatsApp Integration',
  'Responsive UI',
];

export const PROJECTS = [
  {
    id: 'msk-electric',
    title: 'MSK Electric & Electronics',
    subtitle: 'Complete Billing, Stock Inventory & Finance Ledger',
    category: 'Billing & ERP',
    tagColor: 'cyan',
    liveUrl: 'https://msk-electric-eletronics.vercel.app',
    image: '/msk-showcase.jpg',
    status: 'Live Production',
    summary:
      'Replaced traditional paper notebooks for an electric & electronics shop with a fast, JWT-secured digital system covering dual-copy billing, real-time stock inventory, customer dues, and distributor payables.',
    problem:
      'Writing bills by hand (one copy for the shop, one for the customer), manually tracking who still owed money, checking supplier balances, and counting stock led to errors and hours of daily bookkeeping.',
    solution:
      'A unified cloud web app where every sale updates inventory automatically, records paid vs. remaining amounts per customer, and tracks distributor purchases and pending payables — accessible anytime from desktop or mobile.',
    features: [
      {
        title: 'Dual-Copy Digital Billing',
        desc: 'Generate instant bills that replicate the classic shop-copy & customer-copy notebook workflow cleanly and accurately.',
      },
      {
        title: 'Smart Stock Inventory',
        desc: 'Track electrical goods, quantities, stock-in updates from distributors, and low-stock visibility in real time.',
      },
      {
        title: 'Customer Finance Ledger',
        desc: 'See exactly how much each customer has paid, partial payments received, and remaining balance due.',
      },
      {
        title: 'Distributor Payable Tracking',
        desc: 'Manage stock purchases from suppliers, amounts paid to each distributor, and pending dues to clear.',
      },
      {
        title: 'JWT Secured Access',
        desc: 'Role-protected Spring Security login with signed JWT tokens safeguarding shop bills and financial records.',
      },
      {
        title: 'Dockerized Cloud Hosting',
        desc: 'React frontend on Vercel paired with a containerized Spring Boot API on Render and MySQL cloud database.',
      },
    ],
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React.js', 'MySQL', 'Docker', 'Render', 'Vercel'],
    highlights: ['Dual-Copy Bills', 'Inventory Control', 'Customer Dues', 'Distributor Ledger'],
    metrics: [
      { label: 'Core Modules', value: 'Billing · Stock · Finance' },
      { label: 'Security', value: 'JWT Authentication' },
      { label: 'Deployment', value: 'Docker + Render + Vercel' },
    ],
  },
  {
    id: 'jewellery-shop',
    title: 'Jewellery Shop Management',
    subtitle: 'Gold Billing, Girvi Ledger, Live Rates & WhatsApp Sharing',
    category: 'Jewellery & Retail',
    tagColor: 'gold',
    liveUrl: 'https://jwellary-shop-six.vercel.app/',
    image: '/jewellery-showcase.jpg',
    status: 'Live Production',
    summary:
      'An all-in-one digital workbench for a jewellery store — handling bills, shop paperwork, Girvi (gold pledge) tracking, live gold & silver rates, customer-facing photo uploads, and instant WhatsApp bill sharing.',
    problem:
      'Jewellery shops juggle sensitive paperwork: gold & silver billing, Girvi records, fluctuating daily metal rates, showing new arrivals to customers, and sending bills quickly without manual retyping.',
    solution:
      'A sleek, secure web platform uniting digital invoices, Girvi loan management, live gold & silver rates, product image gallery uploads, and one-click WhatsApp billing & messaging inside one interface.',
    features: [
      {
        title: 'Gold & Silver Billing',
        desc: 'Digitize shop paperwork with structured bills, itemized details, and organized history for quick lookup.',
      },
      {
        title: 'Girvi (Gold Pledge) Concept',
        desc: 'Maintain pledged gold item records, customer info, principal tracking, and clean repayment paperwork.',
      },
      {
        title: 'Live Gold & Silver Rates',
        desc: 'Display up-to-date gold and silver rates right inside the shop dashboard for transparent customer billing.',
      },
      {
        title: 'New Design Photo Uploads',
        desc: 'Upload photos of newly arrived gold & jewellery pieces directly to showcase collections to customers.',
      },
      {
        title: 'WhatsApp Bills & Messages',
        desc: 'Send digital invoices, receipts, and direct customer updates straight to WhatsApp in a single click.',
      },
      {
        title: 'Shop Profile & JWT Security',
        desc: 'Manage shop details alongside protected JWT authentication backed by Spring Boot, Docker, and MySQL.',
      },
    ],
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'React.js', 'MySQL', 'Docker', 'WhatsApp API', 'Render', 'Vercel'],
    highlights: ['Girvi System', 'Live Metal Rates', 'Photo Catalog', 'WhatsApp Bills'],
    metrics: [
      { label: 'Core Modules', value: 'Bills · Girvi · Catalog' },
      { label: 'Client Reach', value: 'WhatsApp Bill Sharing' },
      { label: 'Security', value: 'JWT Authentication' },
    ],
  },
];

export const SERVICES = [
  {
    id: 'erp',
    title: 'Custom Shop & Retail Billing Software',
    desc: 'We digitize notebooks, carbon-copy bills, and manual registers into clean, fast web apps tailored to how your shop already operates.',
    bullets: ['Dual-copy digital invoices', 'GST & non-GST ready workflows', 'Instant search & bill history'],
    span: 'lg:col-span-2',
    accent: 'cyan',
    icon: 'ReceiptText',
  },
  {
    id: 'finance',
    title: 'Inventory & Finance Ledgers',
    desc: 'Track stock levels, customer pending dues, partial payments, and distributor payables from one dashboard.',
    bullets: ['Customer udhaar / credit tracking', 'Supplier balance reminders'],
    span: 'lg:col-span-1',
    accent: 'violet',
    icon: 'Boxes',
  },
  {
    id: 'fullstack',
    title: 'Secure Full-Stack Web Apps',
    desc: 'Production-grade React.js + Java Spring Boot applications protected with JWT authentication and clean REST APIs.',
    bullets: ['Role-based access control', 'Clean scalable MySQL schemas'],
    span: 'lg:col-span-1',
    accent: 'blue',
    icon: 'ShieldCheck',
  },
  {
    id: 'whatsapp',
    title: 'Product Showcases & WhatsApp Flow',
    desc: 'Let customers browse new arrivals with uploaded photos, check live prices or rates, and receive bills directly on WhatsApp.',
    bullets: ['Image gallery uploads', 'One-click WhatsApp bills', 'Mobile-first experience'],
    span: 'lg:col-span-2',
    accent: 'cyan',
    icon: 'MessageSquareShare',
  },
  {
    id: 'cloud',
    title: 'Docker & Cloud Deployment',
    desc: 'We containerize backends with Docker and deploy smoothly on Render, Vercel, and managed MySQL so you stay online 24/7.',
    bullets: ['CI/CD auto-deployments', 'Live monitoring & bug fixes'],
    span: 'lg:col-span-1',
    accent: 'violet',
    icon: 'CloudUpload',
  },
  {
    id: 'migration',
    title: 'Paper-to-Digital Onboarding',
    desc: 'Already have years of shop notebooks or Excel sheets? We help structure your workflow, migrate data, and train your staff.',
    bullets: ['Simple Marathi/Hindi/English friendly UX', 'Hands-on team walkthrough'],
    span: 'lg:col-span-2',
    accent: 'blue',
    icon: 'Sparkles',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand Your Workflow',
    desc: 'We talk directly with the shop owner or client to map every notebook entry, bill format, stock flow, and payment headache.',
  },
  {
    number: '02',
    title: 'Design Clean Interfaces',
    desc: 'We craft an intuitive, clutter-free UI that feels familiar to everyday staff while looking unmistakably modern on desktop and phone.',
  },
  {
    number: '03',
    title: 'Build, Secure & Containerize',
    desc: 'Our team builds the React frontend, Java Spring Boot APIs, MySQL schema, and JWT auth — packaged cleanly with Docker.',
  },
  {
    number: '04',
    title: 'Launch, Train & Support',
    desc: 'We deploy to Vercel, Render, and Cloud MySQL, walk your team through every feature, and stay available as your business grows.',
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    layer: '01 · Client Experience',
    title: 'Frontend & Edge Delivery',
    accent: 'cyan',
    items: [
      { name: 'React.js', role: 'Interactive dashboards & responsive UI' },
      { name: 'Tailwind / CSS', role: 'Mobile-ready modern shop interfaces' },
      { name: 'Vercel Cloud', role: 'Fast global frontend hosting & HTTPS' },
    ],
  },
  {
    layer: '02 · Business Logic & Security',
    title: 'Backend API & Containers',
    accent: 'blue',
    items: [
      { name: 'Java & Spring Boot', role: 'Reliable billing, stock & ledger engine' },
      { name: 'Spring Security + JWT', role: 'Encrypted login & protected routes' },
      { name: 'Docker on Render', role: 'Containerized, repeatable cloud deployment' },
    ],
  },
  {
    layer: '03 · Storage & Integrations',
    title: 'Data & Real-World Actions',
    accent: 'violet',
    items: [
      { name: 'MySQL Database', role: 'Structured bills, ledgers & stock history' },
      { name: 'WhatsApp Messaging', role: 'Direct online bills & customer updates' },
      { name: 'Media & Live Rates', role: 'Product photo uploads & gold/silver rates' },
    ],
  },
];

export const FOUNDER = {
  name: 'Akshay Singare',
  badge: 'Founder · NOWN Technologies',
  role: 'Java Full Stack Developer + AI',
  portfolioUrl: 'https://portfolio-inky-eight-d38f5641zv.vercel.app/',
  summary:
    'Leading software architecture, backend systems, and AI-powered web solutions for NOWN Technologies — turning business requirements into reliable, easy-to-use online applications.',
  skills: [
    'Java',
    'Spring Boot',
    'Spring Security & JWT',
    'React.js',
    'AI Integrations',
    'MySQL',
    'Docker',
    'REST APIs',
  ],
  highlights: [
    { label: 'Core Focus', value: 'Full Stack + AI' },
    { label: 'Backend Stack', value: 'Java · Spring Boot' },
    { label: 'Cloud & Auth', value: 'Docker · JWT · Vercel' },
  ],
};

export const TEAM_SQUAD = [
  {
    initials: 'BE',
    role: 'Backend & Spring Boot Lead',
    focus: 'Java · Spring Boot · REST APIs · Business Logic',
    color: 'from-cyan-400 to-blue-600',
    desc: 'Architects clean billing, Girvi, inventory, and ledger engines built to stay rock-solid.',
  },
  {
    initials: 'FE',
    role: 'Frontend & UI Engineer',
    focus: 'React.js · Responsive Design · Animations',
    color: 'from-blue-500 to-indigo-600',
    desc: 'Turns complex shop workflows into fast, effortless screens anyone can learn in minutes.',
  },
  {
    initials: 'DB',
    role: 'Database & Security Specialist',
    focus: 'MySQL · JWT Auth · Spring Security',
    color: 'from-violet-500 to-purple-600',
    desc: 'Designs normalized schemas and locks down financial data with reliable token authentication.',
  },
  {
    initials: 'DO',
    role: 'Cloud & DevOps Engineer',
    focus: 'Docker · Render · Vercel · Deployments',
    color: 'from-cyan-500 to-violet-500',
    desc: 'Packages services in containers and manages smooth cloud releases with minimal downtime.',
  },
  {
    initials: 'PM',
    role: 'Client Solutions & QA',
    focus: 'Requirements · Testing · Support',
    color: 'from-sky-400 to-violet-600',
    desc: 'Works directly with clients to test edge cases, refine workflows, and deliver on time.',
  },
];

export const BUSINESS_TYPES = [
  'Electric / Hardware Shop',
  'Jewellery Shop',
  'Wholesale / Distributor',
  'Retail Store Billing',
  'Custom Web Application',
  'Other Business Idea',
];
