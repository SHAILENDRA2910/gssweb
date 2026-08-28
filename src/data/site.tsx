import {
  Atom,
  BadgeCheck,
  BarChart3,
  Boxes,
  BrainCircuit,
  Car,
  ClipboardList,
  Cloud,
  CloudCog,
  Code2,
  Container,
  Database,
  DatabaseZap,
  DraftingCompass,
  Factory,
  FlaskConical,
  BookOpen,
  Building2,
  Disc,
  GraduationCap,
  Handshake,
  Headset,
  Hexagon,
  Award,
  FileText,
  Gauge,
  Globe,
  Landmark,
  Library,
  MessageSquare,
  Route,
  ShieldCheck,
  Users,
  Video,
  Wrench,
  Zap,
  Layers,
  LifeBuoy,
  Lightbulb,
  Megaphone,
  MonitorPlay,
  MonitorSmartphone,
  PenTool,
  Plug,
  Rocket,
  Scale,
  ScanSearch,
  ServerCog,
  Target,
  Truck,
  Wind,
  type LucideIcon,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const COMPANY = {
  name: 'Gold Squirrel Studio',
  tagline: 'Transforming Businesses Through Technology',
  mission:
    'Deliver enterprise software, ERP systems, AI solutions, cloud applications, websites, mobile applications, and digital marketing that help businesses automate operations and scale.',
  email: 'contact@goldsquirrelstudio.com',
  phone: '+91 84464 07709',
  phoneHref: 'tel:+918446407709',
  address:
    "B-920, Gera's Imperium Gateway, Nashik Phata Metro Station, Pimpri-Chinchwad, Maharashtra 411034",
  addressShort: 'Pimpri-Chinchwad, Maharashtra, India',
  hours: 'Mon–Sat · 9:00 AM – 6:30 PM IST',
  established: 2016,
  mapEmbed:
    'https://www.google.com/maps?q=Gera%20Imperium%20Gateway%20Nashik%20Phata%20Pimpri-Chinchwad%20Maharashtra%20411034&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Gera%27s+Imperium+Gateway+Nashik+Phata+Pimpri-Chinchwad+Maharashtra+411034',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
]

/* ------------------------------------------------------------------ */
/* Header mega menus                                                    */
/* ------------------------------------------------------------------ */

export interface MegaItem {
  name: string
  desc: string
  to: string
}

export interface MegaCategory {
  name: string
  items: MegaItem[]
}

/** Products mega-menu — the eight GSS SaaS products, grouped by solution family. */
export const PRODUCTS_MENU: MegaCategory[] = [
  {
    name: 'Automotive Enterprise Suite',
    items: [
      {
        name: 'Service & Quality Management',
        desc: 'Ticketing → warranty → retrofits',
        to: '/products/service-quality-management',
      },
      {
        name: 'Dealer Management System',
        desc: 'Every dealer counter on one spine',
        to: '/products/dealer-management-system',
      },
      {
        name: 'ERP',
        desc: 'BOM, MES, quality, CRM & HR',
        to: '/products/erp-suite',
      },
      {
        name: 'Technical Literature Mgmt.',
        desc: 'Technical knowledge, governed',
        to: '/products/tlm',
      },
    ],
  },
  {
    name: 'Industrial & Manufacturing',
    items: [
      {
        name: 'COILOPS',
        desc: 'Coil-processing ERP & plant platform',
        to: '/products/coilops',
      },
    ],
  },
  {
    name: 'Business Growth',
    items: [
      {
        name: 'QIK Leadz',
        desc: 'Capture → score → route → convert',
        to: '/products/qik-leadz',
      },
    ],
  },
  {
    name: 'Education Platforms',
    items: [
      {
        name: 'Exam Management Portal',
        desc: 'Proctored exams at 120k-candidate scale',
        to: '/products/exam-portal',
      },
      {
        name: 'Superclasses',
        desc: 'Live cohort learning + assessments',
        to: '/products/superclasses',
      },
    ],
  },
]

/** Resources mega-menu — small, curated popover. */
export const RESOURCES_MENU: MegaItem[] = [
  {
    name: 'Insights & Guides',
    desc: 'Playbooks on ERP, AI and digital growth',
    to: '/resources',
  },
  {
    name: 'Case Studies',
    desc: 'Proof with numbers across industries',
    to: '/resources?tab=case-studies',
  },
  {
    name: 'FAQs',
    desc: 'Pricing, timelines, IP and support — plainly',
    to: '/resources?tab=faqs',
  },
]

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/goldsquirrelstudio' },
  { label: 'Twitter / X', href: 'https://twitter.com/goldsquirrel_' },
  { label: 'Instagram', href: 'https://www.instagram.com/goldsquirrelstudio' },
  { label: 'YouTube', href: 'https://www.youtube.com/@goldsquirrelstudio' },
]

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export interface Stat {
  value: number
  suffix: string
  label: string
  sub: string
}

export const STATS: Stat[] = [
  { value: 10, suffix: '+', label: 'Years Experience', sub: 'Engineering since 2016' },
  { value: 120, suffix: '+', label: 'Projects Delivered', sub: 'Across web, mobile & ERP' },
  { value: 95, suffix: '+', label: 'Happy Clients', sub: 'Across 6 countries' },
  { value: 12, suffix: '+', label: 'Industries Served', sub: 'Manufacturing to healthcare' },
]

/* ------------------------------------------------------------------ */
/* Values                                                              */
/* ------------------------------------------------------------------ */

export interface Value {
  icon: LucideIcon
  title: string
  description: string
}

export const VALUES: Value[] = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We adopt AI, cloud-native tooling and modern frameworks where they create measurable business value — never for novelty.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality',
    description:
      'Rigorous engineering standards, peer code reviews and multi-stage QA are baked into every release we ship.',
  },
  {
    icon: Scale,
    title: 'Scalability',
    description:
      'Architectures designed to grow with you — from a ten-user pilot to enterprise-wide rollout without rewrites.',
  },
  {
    icon: Handshake,
    title: 'Long-term Partnership',
    description:
      'We stay accountable after go-live with proactive support, iteration roadmaps and transparent reporting.',
  },
]

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceCategory = 'Engineering' | 'Design' | 'Growth' | 'Cloud & AI' | 'Support'

export interface Service {
  slug: string
  icon: LucideIcon
  name: string
  short: string
  long: string
  category: ServiceCategory
  features: string[]
}

export const SERVICES: Service[] = [
  {
    slug: 'software-development',
    icon: Code2,
    name: 'Custom Software Development',
    short: 'Custom business software engineered for performance, security and scale.',
    long: 'From internal tools to customer-facing platforms, we design and build clean, high-performance software that scales seamlessly with your growing business.',
    category: 'Engineering',
    features: [
      'Custom web & desktop applications',
      'SaaS product engineering',
      'Legacy modernization & re-platforming',
      'Workflow & process automation',
      'Role-based access & audit trails',
    ],
  },
  {
    slug: 'web-design',
    icon: MonitorSmartphone,
    name: 'Web & Mobile Applications',
    short: 'Responsive websites, portals and mobile apps engineered to convert and endure.',
    long: 'We craft high-performance websites, enterprise portals and mobile apps that balance modern aesthetics with intuitive navigation — built to rank, load fast and convert.',
    category: 'Engineering',
    features: [
      'Corporate & marketing websites',
      'Customer, dealer & vendor portals',
      'iOS & Android apps, shared codebase',
      'E-commerce and e-catalogue builds',
      'Core Web Vitals optimization',
      'CMS with easy content workflows',
    ],
  },
  {
    slug: 'ui-ux-design',
    icon: PenTool,
    name: 'UI/UX Design',
    short: 'Research-driven interfaces your users understand on first contact.',
    long: 'Research-driven UX and polished UI systems that balance business goals with user needs — from wireframes and prototypes to design systems, brand and graphic collateral.',
    category: 'Design',
    features: [
      'User research & journey mapping',
      'Wireframes & interactive prototypes',
      'Design systems & component libraries',
      'Brand & graphic design systems',
      'Usability testing & iteration',
      'WCAG-accessible interface design',
    ],
  },
  {
    slug: 'digital-marketing',
    icon: Megaphone,
    name: 'Digital Transformation & Growth',
    short: 'Digitize core processes end-to-end, then grow them with data-driven marketing.',
    long: 'We turn paper-and-spreadsheet workflows into clean digital processes, then accelerate adoption with data-driven growth campaigns — transformation with a revenue line attached.',
    category: 'Growth',
    features: [
      'Process digitization roadmaps',
      'Change management & staff enablement',
      'SEO & local search growth',
      'Paid media (PPC) & social campaigns',
      'Content assets sales teams reuse',
      'Multi-channel analytics & ROI reporting',
    ],
  },
  {
    slug: 'ai-automation',
    icon: BrainCircuit,
    name: 'AI & Data Intelligence',
    short: 'AI copilots, document intelligence and analytics that turn data into decisions.',
    long: 'We build AI-powered assistants, document intelligence, forecasting and executive-grade BI dashboards that consolidate your operational data into one live source of truth.',
    category: 'Cloud & AI',
    features: [
      'AI chatbots & support copilots',
      'Document & invoice intelligence (OCR + LLM)',
      'Predictive analytics & forecasting',
      'Power BI reports & custom KPI dashboards',
      'Data warehousing & ETL pipelines',
      'OpenAI / custom model integrations',
    ],
  },
  {
    slug: 'api-integration',
    icon: Plug,
    name: 'API Integration',
    short: 'Robust integrations connecting your tools, payments, partners and data.',
    long: 'We connect your software ecosystem — payment gateways, logistics, CRMs, government APIs and partner systems — with secure, observable, well-documented integrations.',
    category: 'Engineering',
    features: [
      'REST & GraphQL API development',
      'Payment, SMS & WhatsApp gateways',
      'GSTN, e-invoice & compliance APIs',
      'Third-party SaaS connectors',
      'Webhooks, queues & event streams',
    ],
  },
  {
    slug: 'support-maintenance',
    icon: LifeBuoy,
    name: 'Support & Maintenance',
    short: 'SLA-backed care that keeps your software fast, secure and continuously improving.',
    long: 'Launch is the starting line. Our support programs keep your platforms monitored, patched and improving — with named engineers who know your codebase, from business-hours care to 24/7 incident response.',
    category: 'Support',
    features: [
      'Proactive monitoring & alerting',
      'Bug fixes & security patches',
      'Monthly enhancement budgets',
      'Performance & uptime reviews',
      'Backup & disaster-recovery drills',
      '24/7 incident response (Enterprise)',
    ],
  },
  {
    slug: 'cloud-solutions',
    icon: CloudCog,
    name: 'Cloud & DevOps',
    short: 'Azure and AWS architecture, migration and DevOps done right.',
    long: 'We architect, migrate and operate secure cloud infrastructure on Azure and AWS — with CI/CD, containers and cost optimization built in from day one.',
    category: 'Cloud & AI',
    features: [
      'Cloud architecture & landing zones',
      'Migration & re-hosting programs',
      'Docker, CI/CD & infrastructure as code',
      'Monitoring, backup & disaster recovery',
      'Cost optimization & FinOps reviews',
    ],
  },
]

export const SERVICE_CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Engineering',
  'Design',
  'Growth',
  'Cloud & AI',
  'Support',
]

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export interface Industry {
  icon: LucideIcon
  name: string
  blurb: string
  detail: string
  solutions: string[]
  stat: { value: string; label: string }
  related?: string
  practiceLink?: string
}

export const INDUSTRIES: Industry[] = [
  {
    icon: Car,
    name: 'Automotive',
    blurb: 'EV platforms, service apps and DMS integrations.',
    detail:
      'From EV ownership portals to service hot-lines — software that keeps vehicles and their owners moving. 80% of our engineering work is automotive.',
    solutions: [
      'EV & charging network portals',
      'Hot-line service & roadside apps',
      'DMS & telematics integrations',
      'Dealer and fleet dashboards',
    ],
    stat: { value: '98.2%', label: 'service SLA adherence' },
    related: 'electric-vehicle-portal',
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    blurb: 'ERP, production tracking, dealer & e-catalogue portals.',
    detail:
      'From shop floor to dealer network — we digitize production tracking, quality, inventory and the portals your channel partners order through.',
    solutions: [
      'Custom ERP & production tracking',
      'Dealer e-catalogues & RFQ portals',
      'Barcode / QR inventory with live accuracy',
      'Power BI plant performance cockpits',
    ],
    stat: { value: '-23%', label: 'avg. inventory cost reduction' },
    related: 'erp-system',
  },
  {
    icon: GraduationCap,
    name: 'Education',
    blurb: 'Exam portals, LMS and admission automation.',
    detail:
      'Exam, admission and learning platforms engineered for the moments your institution cannot afford to fail.',
    solutions: [
      'Proctored exam portals at scale',
      'Admission & fee automation',
      'LMS with live and recorded classes',
      'Result analytics for management',
    ],
    stat: { value: '120k+', label: 'candidates examined yearly' },
    related: 'exam-management-portal',
  },
  {
    icon: Truck,
    name: 'Logistics',
    blurb: 'Fleet, tracking and warehouse operations software.',
    detail:
      'Visibility across fleet, warehouse and last-mile operations — with alerts before small delays become big ones.',
    solutions: [
      'Fleet tracking & trip management',
      'Warehouse ops & putaway logic',
      'Proof-of-delivery mobile apps',
      'Route optimization & analytics',
    ],
    stat: { value: '-31%', label: 'fleet idle time' },
  },
]

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export interface Project {
  slug: string
  title: string
  industry: string
  category: 'Web Platform' | 'Mobile App' | 'Enterprise System' | 'IoT & AI'
  year: string
  image: string
  overview: string
  challenge: string
  solution: string
  outcomes: string[]
  tech: string[]
  metrics: { value: string; label: string }[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'e-catalogue-platform',
    title: 'E-Catalogue Platform',
    industry: 'Manufacturing',
    category: 'Web Platform',
    year: '2024',
    image: '/images/portfolio/e-catalogue.webp',
    overview:
      'A searchable digital product catalogue for an industrial components manufacturer — replacing 400-page PDFs with a self-serve buyer experience.',
    challenge:
      'The dealer network relied on heavyweight PDF catalogues that went stale within weeks. Quotes took days, spec errors caused returns, and the sales team answered the same questions on every call.',
    solution:
      'We built a React + Laravel platform with faceted search across 12,000 SKUs, a variant configurator, tier-based dealer pricing, downloadable spec sheets and one-click RFQ routed to the right sales engineer.',
    outcomes: [
      'Faceted search with spec-level filtering across 12,000+ SKUs',
      'Dealer-specific pricing tiers and credit workflows',
      'One-click RFQ with automated routing and follow-ups',
      'Admin panel to publish catalogue updates in minutes',
    ],
    tech: ['React', 'Laravel', 'MySQL', 'Redis', 'Tailwind CSS'],
    metrics: [
      { value: '-72%', label: 'Catalogue update time' },
      { value: '3.1×', label: 'RFQ volume growth' },
      { value: '38s', label: 'Avg. search-to-quote' },
    ],
  },
  {
    slug: 'hot-line-service-app',
    title: 'Hot-Line Service Application',
    industry: 'Automotive',
    category: 'Mobile App',
    year: '2023',
    image: '/images/portfolio/hotline-app.webp',
    overview:
      'A hot-line service application connecting customers, call-centre agents and field technicians with real-time ticket tracking.',
    challenge:
      'Service requests arrived through calls, WhatsApp and paper slips. SLAs were missed invisibly, technicians were assigned by phone-tag and customers had zero visibility into job status.',
    solution:
      'We shipped a cross-platform mobile app with a dispatcher console: geo-assisted technician assignment, live status tracking, OTP-verified job closure, spare-parts requests and an automatic escalation matrix for aging tickets.',
    outcomes: [
      'Live ticket pipeline with geo-assisted assignment',
      'OTP-verified job closure with photo evidence',
      'Automatic SLA escalation and customer notifications',
      'Technician performance and parts-usage analytics',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Firebase', 'Docker'],
    metrics: [
      { value: '98.2%', label: 'SLA adherence' },
      { value: '-41%', label: 'Avg. resolution time' },
      { value: '4.8/5', label: 'Customer satisfaction' },
    ],
  },
  {
    slug: 'electric-vehicle-portal',
    title: 'Electric Vehicle Portal',
    industry: 'Automotive',
    category: 'Web Platform',
    year: '2024',
    image: '/images/portfolio/ev-portal.webp',
    overview:
      'A customer-facing EV ownership portal with charging network discovery, service scheduling and battery health insights.',
    challenge:
      'An EV brand needed one digital home for its owners — charging stations, service bookings, warranty and battery data lived in separate systems, forcing call-centre dependence for basic queries.',
    solution:
      'We delivered a unified portal with live charging-station discovery and slot booking, service scheduling with pick-up/drop logistics, warranty tracking and a battery-health dashboard fed by vehicle telemetry.',
    outcomes: [
      'Live charging network map with availability and booking',
      'Service scheduling with door-step pick-up workflows',
      'Warranty, RSA and document wallet in one place',
      'Battery health reports from vehicle telemetry',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Azure', 'TypeScript'],
    metrics: [
      { value: '62%', label: 'Queries self-served' },
      { value: '30k+', label: 'Active owners onboard' },
      { value: '1.9×', label: 'Service bookings via app' },
    ],
  },
  {
    slug: 'battery-management-system',
    title: 'Battery Management System',
    industry: 'Industrial IoT',
    category: 'IoT & AI',
    year: '2023',
    image: '/images/portfolio/battery-system.webp',
    overview:
      'An IoT-driven battery management dashboard monitoring cell-level health across fleets, with predictive failure alerts.',
    challenge:
      'Fleet batteries failed without warning, causing unplanned downtime and warranty disputes. Data existed at the pack level but nobody could see cell-level drift until it was too late.',
    solution:
      'We built a Python + React telemetry platform ingesting BMS data over MQTT: cell-level state-of-charge and thermal monitoring, anomaly detection models and predictive alerts pushed to maintenance teams with ranked severity.',
    outcomes: [
      'Cell-level SoC, SoH and thermal monitoring',
      'Anomaly detection with ranked, actionable alerts',
      'Fleet scoring for warranty and lifecycle decisions',
      'Power BI layer for management reporting',
    ],
    tech: ['Python', 'React', 'PostgreSQL', 'Docker', 'Power BI'],
    metrics: [
      { value: '-57%', label: 'Unplanned downtime' },
      { value: '11 days', label: 'Failure prediction lead time' },
      { value: '6,400+', label: 'Cells monitored live' },
    ],
  },
  {
    slug: 'erp-system',
    title: 'ERP System',
    industry: 'Manufacturing',
    category: 'Enterprise System',
    year: '2022',
    image: '/images/portfolio/erp-system.webp',
    overview:
      'A modular ERP unifying production planning, inventory, procurement, finance and HR for a multi-plant manufacturer.',
    challenge:
      'Four plants ran on spreadsheets, Tally exports and tribal knowledge. Stock numbers never matched, month-end closing took nine days and management had no single view of operations.',
    solution:
      'We implemented a 14-module Laravel ERP covering production planning with shift-level tracking, barcode inventory, procurement with approval matrices, GST-ready finance and HR — rolled out plant-by-plant with on-floor training.',
    outcomes: [
      '14 integrated modules across 4 plants',
      'Barcode-driven inventory with real-time accuracy',
      'GST-ready finance with automated reconciliations',
      'Executive Power BI cockpit across all plants',
    ],
    tech: ['Laravel', 'React', 'MySQL', 'Power BI', 'Docker'],
    metrics: [
      { value: '-23%', label: 'Inventory carrying cost' },
      { value: '9d → 3d', label: 'Month-end close' },
      { value: '14', label: 'Modules live' },
    ],
  },
  {
    slug: 'exam-management-portal',
    title: 'Exam Management Portal',
    industry: 'Education',
    category: 'Web Platform',
    year: '2023',
    image: '/images/portfolio/exam-portal.webp',
    overview:
      'A secure end-to-end examination platform — from question banks and scheduling to proctored delivery and instant analytics.',
    challenge:
      'An education trust conducted exams for 120,000 candidates a year with manual paper-setting, logistics-heavy evaluation and results that took weeks — with growing malpractice concerns.',
    solution:
      'We built a secure portal with a versioned question bank, blueprint-based paper generation, browser-locked proctored delivery, instant objective evaluation and deep result analytics for faculty and management.',
    outcomes: [
      'Versioned question bank with blueprint paper generation',
      'Browser-locked delivery with proctoring flags',
      'Instant objective scoring and moderated descriptive evaluation',
      'Result analytics for faculty, management and students',
    ],
    tech: ['PHP', 'Laravel', 'React', 'MySQL', 'AWS'],
    metrics: [
      { value: '120k+', label: 'Candidates per year' },
      { value: '-85%', label: 'Result processing time' },
      { value: '99.97%', label: 'Uptime in exam windows' },
    ],
  },
]

export const PROJECT_FILTERS = ['All', 'Web Platform', 'Mobile App', 'Enterprise System', 'IoT & AI'] as const

/* ------------------------------------------------------------------ */
/* Products (our SaaS & IP)                                             */
/* ------------------------------------------------------------------ */

export type ProductGroupId = 'A' | 'B' | 'C' | 'D'

export interface Product {
  slug: string
  name: string
  short: string
  description: string
  icon: LucideIcon
  group: ProductGroupId
  image?: string
  modules?: string[]
  proof?: { value: string; label: string }
  relatedCase?: string
}

export const PRODUCT_GROUPS: Array<{
  id: ProductGroupId
  letter: string
  name: string
  shortName: string
  blurb: string
}> = [
  {
    id: 'A',
    letter: 'A',
    name: 'Automotive Enterprise Solutions',
    shortName: 'Automotive',
    blurb:
      'Our strongest, most strategic suite — after-sales, dealer operations, enterprise operations and technical documentation across the automotive value chain.',
  },
  {
    id: 'B',
    letter: 'B',
    name: 'Industrial & Manufacturing Solutions',
    shortName: 'Industrial',
    blurb:
      'Purpose-built manufacturing platforms with their own identity — starting with COILOPS, built for coil processing rather than bent from a generic ERP.',
  },
  {
    id: 'C',
    letter: 'C',
    name: 'Business Growth Platforms',
    shortName: 'Growth',
    blurb: 'Horizontal SaaS any growing team adopts in days — starting with QIK Leadz for lead management and sales velocity.',
  },
  {
    id: 'D',
    letter: 'D',
    name: 'Education Platforms',
    shortName: 'Education',
    blurb: 'Assessment and learning platforms grouped on purpose — one carries institutions through exams, the other teaches them every day.',
  },
]

export const PRODUCTS: Product[] = [
  {
    slug: 'service-quality-management',
    name: 'Service & Quality Management',
    short: 'The complete after-sales service operations platform.',
    description:
      'From the first customer call to warranty closure: ticketing, parts inventory, refurbishment, quality loops and retrofit campaigns — every after-sales workflow in one governed system.',
    icon: Headset,
    group: 'A',
    image: '/images/products/service-quality-management.webp',
    modules: [
      'Ticketing Management',
      'Inventory Management',
      'Warranty Management',
      'Part Refurbishment Management',
      'Quality Management',
      'Retrofit Campaign Management',
    ],
    proof: { value: '98.2% · −41%', label: 'SLA adherence · resolution time (Hot-Line deployment)' },
    relatedCase: 'hot-line-service-app',
  },
  {
    slug: 'dealer-management-system',
    name: 'Dealer Management System',
    short: 'One system for the entire dealer day — DMS.',
    description:
      'Inventory and parts, sales and leads, workshop and service, finance & insurance, CRM and accounting — every counter in the dealership runs on one spine, with OEM-grade reporting built in.',
    icon: Building2,
    group: 'A',
    image: '/images/products/dealer-management-system.webp',
    modules: [
      'Inventory & Parts Management',
      'Sales & Lead Management',
      'Service & Workshop Management',
      'Finance & Insurance',
      'CRM',
      'Accounting & Financial Management',
      'Warranty Management',
    ],
  },
  {
    slug: 'erp-suite',
    name: 'ERP',
    short: 'Enterprise operations, unified — BOM to dispatch.',
    description:
      'Manufacturing execution, inventory, quality, CRM and human resources on one data spine — built for factories where tolerances are measured in microns and audits in minutes.',
    icon: Boxes,
    group: 'A',
    image: '/images/portfolio/erp-system.webp',
    modules: ['BOM', 'Manufacturing Execution System', 'Inventory Management', 'Quality Management', 'CRM', 'Human Resources'],
    proof: { value: '14 live · 9d→3d', label: 'modules across 4 plants · month-end close' },
    relatedCase: 'erp-system',
  },
  {
    slug: 'tlm',
    name: 'TLM — Technical Literature Management',
    short: 'Manuals, bulletins and service knowledge — governed.',
    description:
      'One versioned, searchable library for technical documentation, service information, retrofit instructions and institutional knowledge — ready for dealers, technicians and customers.',
    icon: BookOpen,
    group: 'A',
    image: '/images/products/tlm.webp',
  },
  {
    slug: 'coilops',
    name: 'COILOPS',
    short: 'Coil-processing ERP & manufacturing platform.',
    description:
      'Purpose-built for coil processors: slit schedules, coil genealogy, nesting yield optimization and dispatch sequencing. Its own product identity — because coil math is not generic manufacturing math.',
    icon: Disc,
    group: 'B',
    image: '/images/products/coilops.webp',
    modules: ['Coil Inventory & Genealogy', 'Slitting Schedules', 'Yield & Scrap Tracking', 'Dispatch Sequencing'],
  },
  {
    slug: 'qik-leadz',
    name: 'QIK Leadz',
    short: 'Lead management & sales platform for growing teams.',
    description:
      'Capture every enquiry from web, WhatsApp and marketplaces, score it, route it in seconds and watch conversion in real time — a horizontal SaaS that sits on top of your existing stack.',
    icon: Target,
    group: 'C',
    image: '/images/products/qik-leadz.webp',
  },
  {
    slug: 'exam-portal',
    name: 'Exam Management Portal',
    short: 'Secure exams at institutional scale.',
    description:
      'Versioned question banks, blueprint paper-setting, lockdown proctored delivery and instant result analytics — engineered for the days institutions cannot afford to fail.',
    icon: GraduationCap,
    group: 'D',
    image: '/images/portfolio/exam-portal.webp',
    proof: { value: '120k+ · 99.97%', label: 'candidates per year · exam-window uptime' },
    relatedCase: 'exam-management-portal',
  },
  {
    slug: 'superclasses',
    name: 'Superclasses',
    short: 'Cohort learning: live classes, recordings, assessments.',
    description:
      'The teaching companion to the exam engine — scheduled live classes, recorded libraries, quizzes, certificates and learner dashboards for schools, academies and corporate academies.',
    icon: MonitorPlay,
    group: 'D',
    image: '/images/products/superclasses.webp',
  },
]

/* ------------------------------------------------------------------ */
/* Tech stack                                                          */
/* ------------------------------------------------------------------ */

export interface Tech {
  icon: LucideIcon
  name: string
  category: string
  color: string
}

export const TECH_STACK: Tech[] = [
  { icon: Atom, name: 'React', category: 'Frontend', color: '#149eca' },
  { icon: Code2, name: 'TypeScript', category: 'Languages', color: '#3178c6' },
  { icon: Wind, name: 'Tailwind CSS', category: 'Frontend', color: '#38bdf8' },
  { icon: Layers, name: 'Laravel', category: 'Backend', color: '#f05340' },
  { icon: Hexagon, name: 'Node.js', category: 'Backend', color: '#5fa04e' },
  { icon: ServerCog, name: 'PHP', category: 'Languages', color: '#777bb4' },
  { icon: DraftingCompass, name: 'Python', category: 'Languages', color: '#3776ab' },
  { icon: Database, name: 'MySQL', category: 'Database', color: '#00758f' },
  { icon: DatabaseZap, name: 'PostgreSQL', category: 'Database', color: '#336791' },
  { icon: Container, name: 'Docker', category: 'DevOps', color: '#2496ed' },
  { icon: Cloud, name: 'Azure', category: 'Cloud', color: '#0078d4' },
  { icon: CloudCog, name: 'AWS', category: 'Cloud', color: '#ff9900' },
  { icon: BarChart3, name: 'Power BI', category: 'Analytics', color: '#c9a227' },
  { icon: BrainCircuit, name: 'OpenAI', category: 'AI', color: '#0ea37f' },
]

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export interface ProcessStep {
  icon: LucideIcon
  title: string
  description: string
  detail: string
}

export const PROCESS: ProcessStep[] = [
  {
    icon: ScanSearch,
    title: 'Discovery',
    description: 'We map your processes, pain points and goals in structured workshops.',
    detail: 'Stakeholder interviews, process mapping, system audit and a measurable definition of success.',
  },
  {
    icon: ClipboardList,
    title: 'Planning',
    description: 'Scope, architecture and a phased roadmap with fixed milestones.',
    detail: 'Solution architecture, sprint plan, integration strategy and transparent estimates.',
  },
  {
    icon: DraftingCompass,
    title: 'UI/UX',
    description: 'Wireframes to pixel-perfect design systems, validated with real users.',
    detail: 'User flows, interactive prototypes and a component library your team can extend.',
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'Agile sprints with demos every week and code you can inspect.',
    detail: 'Clean, reviewed, tested code — continuous integration from the first commit.',
  },
  {
    icon: FlaskConical,
    title: 'Testing',
    description: 'Automated and manual QA across devices, loads and edge cases.',
    detail: 'Unit, integration and UAT coverage, plus load testing for peak-traffic readiness.',
  },
  {
    icon: Rocket,
    title: 'Deployment',
    description: 'Zero-drama launches with rollback plans and rehearsal runs.',
    detail: 'CI/CD pipelines, staged rollouts, DNS and infrastructure handled end-to-end.',
  },
  {
    icon: LifeBuoy,
    title: 'Support',
    description: 'SLA-backed support, monitoring and continuous improvement.',
    detail: 'Proactive monitoring, monthly reports and a roadmap that keeps evolving with you.',
  },
]

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
  industry: string
  initials: string
  rating: number
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Gold Squirrel Studio replaced four disconnected tools with one ERP that our shop floor actually uses. Production planning meetings went from two hours to twenty minutes.',
    name: 'Rajesh Pawar',
    role: 'Plant Head',
    company: 'Shree Ganesh Engineering Works',
    industry: 'Manufacturing · ERP',
    initials: 'RP',
    rating: 5,
  },
  {
    quote:
      'The exam portal handled 38,000 concurrent candidates without a single support ticket. Their planning, load-testing and launch discipline genuinely showed.',
    name: 'Dr. Kavita Nair',
    role: 'Director, Academics',
    company: 'Vidya Pratishthan',
    industry: 'Education · Platform',
    initials: 'KN',
    rating: 5,
  },
  {
    quote:
      'From BI dashboards to API integrations, everything was delivered like a product company would do it — clean, documented and on schedule. A rare combination.',
    name: 'Anil Kulkarni',
    role: 'Founder & CEO',
    company: 'UrbanCart Retail',
    industry: 'Retail · Analytics',
    initials: 'AK',
    rating: 5,
  },
]

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: 'How much does a custom software project cost?',
    a: 'Focused web applications typically start around ₹3–5 lakhs, while multi-module ERP or AI programs are scoped after discovery. Every engagement begins with a fixed-price discovery phase so you get a clear, itemized estimate before committing to the full build.',
  },
  {
    q: 'How long does an ERP implementation take?',
    a: 'Most ERP rollouts go live in 8–16 weeks using our phased method: core modules first (inventory, sales, finance), then production, HR and analytics. You see working software every week, and we migrate your existing data as part of the plan.',
  },
  {
    q: 'Do you work with startups as well as enterprises?',
    a: 'Yes. For startups we move fast with MVP-focused scopes and founder-friendly pricing. For SMEs and enterprises we bring structured discovery, compliance-aware delivery and SLA-backed support. Many clients start small and scale with us.',
  },
  {
    q: 'Will we own the source code and IP?',
    a: 'Absolutely. All custom work is 100% yours — source code, designs, documentation and infrastructure access are handed over with full IP transfer, governed by a clear NDA and contract.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project includes a warranty period, and most clients continue on a support plan — Essential, Growth or Enterprise 24/7 — covering monitoring, updates, small enhancements and priority response times.',
  },
  {
    q: 'Can you take over or rescue an existing project?',
    a: 'Yes. We start with a structured code and infrastructure audit, then present a stabilization plan — fixing critical issues first before adding new features. Roughly a third of our engagements begin this way.',
  },
]

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

export const TEAM = [
  {
    name: 'Nilesh Mestry',
    role: 'Co-Founder',
    image: '/images/team/nilesh-mestry.png',
    focus: 'Engineering & Delivery',
    bio: 'Leads architecture and delivery across ERP, cloud and AI engagements — the person who makes complex programs feel predictable.',
  },
  {
    name: 'Mukta Gosavi',
    role: 'Co-Founder',
    image: '/images/team/mukta-gosavi.png',
    focus: 'Design & Client Success',
    bio: 'Drives product design and client relationships — ensuring every build is as usable and beautiful as it is reliable.',
  },
]

/* ------------------------------------------------------------------ */
/* Contact form options                                                */
/* ------------------------------------------------------------------ */

export const PROJECT_TYPES = [
  'Product Enquiry (SaaS)',
  'Custom Software Development',
  'Web & Mobile Applications',
  'UI/UX & Design',
  'Digital Transformation & Growth',
  'AI & Data Intelligence',
  'API Integration',
  'Cloud & DevOps',
  'Support & Maintenance',
  'Custom ERP Solution',
  'Partnership / Other',
]

export const BUDGET_RANGES = [
  'Under ₹1 lakh',
  '₹1 – 5 lakhs',
  '₹5 – 15 lakhs',
  '₹15 – 50 lakhs',
  '₹50 lakhs +',
  'Not sure yet',
]

/* ------------------------------------------------------------------ */
/* Insights (Resources)                                                 */
/* ------------------------------------------------------------------ */

export type InsightCategory =
  | 'Enterprise Solutions'
  | 'Digital Solutions'
  | 'AI & Automation'
  | 'Software Products'

export interface InsightSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface Insight {
  slug: string
  title: string
  category: InsightCategory
  excerpt: string
  minutes: number
  date: string
  sections: InsightSection[]
}

export const INSIGHTS: Insight[] = [
  {
    slug: 'erp-implementation-playbook',
    title: 'The 8–16 Week ERP Rollout: A Practical Playbook for Manufacturers',
    category: 'Enterprise Solutions',
    excerpt:
      'Most ERP projects fail from over-scoping, not bad technology. Here is the phased method we use to take multi-plant manufacturers live in weeks — with the month-end close dropping from 9 days to 3.',
    minutes: 6,
    date: 'Aug 2025',
    sections: [
      {
        heading: 'Start with processes, not modules',
        paragraphs: [
          'Every failed ERP we have rescued started with a feature list. Every successful one started with a process map. Before any module is configured, we sit with each department and document how work actually flows — purchase requisitions, goods receipt, production issues, dispatch — including the informal workarounds everyone quietly relies on.',
          'This takes two to three structured workshops, and it produces the single most valuable artefact of the project: a shared, honest picture of operations that management, the shop floor and our engineers all agree on.',
        ],
        bullets: [
          'Map current workflows before discussing software',
          'Define three measurable outcomes (e.g. stock accuracy, close time)',
          'List every integration early — Tally, weighbridges, banks',
          'Appoint one process owner per department, not one for the company',
        ],
      },
      {
        heading: 'Phase the rollout ruthlessly',
        paragraphs: [
          'Trying to go live with 14 modules at once is how projects die. We sequence the rollout so the business feels wins early: inventory, sales and finance first — because that is where accuracy and cash visibility come from — then production and HR, then analytics on top of clean, trusted data.',
          'Each phase ships in two-week sprints with a demo every Friday. Nobody waits three months to discover a misunderstanding.',
        ],
        bullets: [
          'Phase 1: inventory, sales, purchase, GST-ready finance',
          'Phase 2: production planning, quality, HR & payroll',
          'Phase 3: management cockpits and Power BI analytics',
          'Data migration runs in parallel, rehearsed twice before go-live',
        ],
      },
      {
        heading: 'Adoption is the real deliverable',
        paragraphs: [
          'Software that the shop floor refuses to use is just expensive shelfware. We design for the least technical user first — barcode guns, big tap targets, regional language labels — then train on the floor, not in a conference room.',
        ],
        bullets: [
          'On-floor training in 30-minute shift-friendly sessions',
          'Barcode-first UX — typing is the exception, not the rule',
          'We shadow operations for the first month after go-live',
          'Quarterly audits catch silent workarounds before they calcify',
        ],
      },
    ],
  },
  {
    slug: 'digital-marketing-engine',
    title: 'Digital Marketing Is the Engine of Business Growth',
    category: 'Digital Solutions',
    excerpt:
      'Being online is not a strategy. A data-driven engine combining SEO, paid media, content and social is what turns visibility into qualified pipeline — here is how we build it for B2B businesses.',
    minutes: 5,
    date: 'Jul 2025',
    sections: [
      {
        heading: "Why being online isn't enough",
        paragraphs: [
          'In today’s competitive landscape, simply having a website and a social page moves nothing. The businesses that grow are the ones that reach the right audience with the right message at the right time — and can prove which rupee produced which lead.',
        ],
        bullets: [
          'Boost visibility and attract quality leads, not vanity traffic',
          'Engage audiences across multiple digital channels consistently',
          'Increase ROI with measurable, data-driven campaigns',
        ],
      },
      {
        heading: 'The channels that compound',
        paragraphs: [
          'We build marketing as a portfolio: SEO and content compound slowly but permanently, while PPC and social provide speed and signal. The trick is running them as one system — search data informs ad copy, ad tests inform landing pages, and everything lands in one analytics pipeline.',
        ],
        bullets: [
          'SEO: technical health, buyer-intent keywords, local search',
          'SMM: LinkedIn and Instagram for B2B credibility and reach',
          'PPC: tightly themed ad groups with relentless negative-keyword hygiene',
          'Content: case-study-led assets that sales teams actually reuse',
          'Multi-channel campaign management with one weekly scoreboard',
        ],
      },
      {
        heading: 'What we measure',
        paragraphs: [
          'Likes are not pipeline. Every engagement tracks cost per qualified lead, conversion rate by channel, and revenue attribution — reviewed with you every month in plain language.',
        ],
        bullets: [
          'Cost per qualified lead (CPQL), not cost per click',
          'Channel-level conversion and assisted-conversion paths',
          'Pipeline and revenue attribution, not impressions',
        ],
      },
    ],
  },
  {
    slug: 'ai-automation-use-cases',
    title: 'AI Automation Without the Hype: Five Use Cases That Pay Back in Months',
    category: 'AI & Automation',
    excerpt:
      'Skip the moonshots. These are the five automations we keep deploying because they reliably pay for themselves inside a quarter — plus how we gate every project with a measurable pilot.',
    minutes: 6,
    date: 'Sep 2025',
    sections: [
      {
        heading: 'Where AI actually pays',
        paragraphs: [
          'The pattern behind every successful automation we have shipped: high volume, repetitive, rule-ish work where errors are expensive. That is where machine assistance compounds fastest.',
        ],
        bullets: [
          'Document intelligence: OCR + LLM extraction for invoices, POs and gate passes',
          'Support copilots that draft answers from your manuals and past tickets',
          'Demand forecasting on top of your existing ERP sales history',
          'RPA for back-office data entry between systems that lack APIs',
          'Lead qualification that scores enquiries before sales picks up the phone',
        ],
      },
      {
        heading: 'How we de-risk every project',
        paragraphs: [
          'We never sell an "AI transformation". We sell a four-week pilot with one measurable metric — hours saved, error rate, turnaround time — and a hard ROI gate before scaling.',
        ],
        bullets: [
          'Week 1–2: shadow the process, instrument the baseline',
          'Week 3–4: pilot on live data with a human in the loop',
          'Scale only if the pilot beats the agreed metric',
        ],
      },
      {
        heading: "Where it doesn't pay",
        paragraphs: [
          'Just as important: we tell clients when not to use AI. Low-volume tasks, processes that change weekly, and decisions with legal exposure stay human. An honest "no" builds more trust than a clever demo.',
        ],
      },
    ],
  },
  {
    slug: 'exam-platform-scale',
    title: 'Running 120,000-Candidate Exams Without a Single Panic Call',
    category: 'Software Products',
    excerpt:
      'Lessons from building an exam platform that serves an education trust at 120k+ candidates a year — question blueprinting, lockdown delivery and the exam-day war room.',
    minutes: 5,
    date: 'Jun 2025',
    sections: [
      {
        heading: 'The question bank is the foundation',
        paragraphs: [
          'Every reliable exam starts as clean data. We built a versioned question bank with blueprint-based paper generation — examiners define topic weights and difficulty spreads, and the system assembles balanced papers automatically, with full audit history.',
        ],
        bullets: [
          'Versioned questions with reviewer approval workflow',
          'Blueprint-based assembly: topic × difficulty × marks',
          'No paper is ever edited after freeze — only re-versioned',
        ],
      },
      {
        heading: 'Lockdown delivery without intimidating students',
        paragraphs: [
          'Security fails when it frustrates honest candidates. Our delivery layer locks the browser, flags tab-switching and collects proctoring evidence quietly — while keeping the answering interface calm and fast on low-end lab machines.',
        ],
        bullets: [
          'Browser lockdown with graceful network-drop recovery',
          'Proctoring flags ranked by severity for human review',
          'Auto-save every few seconds — no answer is ever lost',
        ],
      },
      {
        heading: 'The exam-day war room',
        paragraphs: [
          'We rehearse peak load before every exam window with automated load tests at 2× expected concurrency. During the window, our team sits with the client watching a live dashboard — 99.97% uptime across windows, and result processing time cut by 85%.',
        ],
        bullets: [
          'Load-test rehearsal before every exam window',
          'Live monitoring dashboard with auto-scaling triggers',
          'Instant objective scoring; moderated descriptive evaluation',
        ],
      },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Product detail pages                                                 */
/* ------------------------------------------------------------------ */

export interface ProductKpi {
  value: string
  label: string
  delta?: string
}

export interface ProductBarDatum {
  label: string
  value: number
}

export interface ProductLineDatum {
  label: string
  value: number
}

export interface ProductDonutDatum {
  label: string
  value: number
}

export interface ProductChart {
  type: 'bars' | 'line' | 'donut'
  title: string
  caption?: string
  unit?: string
  bars?: ProductBarDatum[]
  line?: ProductLineDatum[]
  donut?: ProductDonutDatum[]
}

export interface ProductCapability {
  icon: LucideIcon
  title: string
  description: string
}

export interface ProductDetailData {
  tagline: string
  audience: string
  painPoints: string[]
  outcomes: string[]
  capabilities: ProductCapability[]
  workflow: string[]
  kpis: ProductKpi[]
  charts: ProductChart[]
  integrations: string[]
}

export const PRODUCT_DETAILS: Record<string, ProductDetailData> = {
  'service-quality-management': {
    tagline: 'From the first customer call to warranty closure — one governed after-sales spine.',
    audience:
      'Built for OEM after-sales heads, service managers and quality teams running distributed service networks across cities and dealers.',
    painPoints: [
      'Tickets arrive via calls, WhatsApp and paper slips — no single queue, no single owner',
      'SLA breaches surface only after the customer has already complained',
      'Warranty claims live in email threads between dealer and OEM',
      'Refurbished cores leave money — and traceability — on the bench',
      'Retrofit campaigns run on spreadsheets with no closure proof',
    ],
    outcomes: [
      'Every ticket timestamped, owned and escalated before the SLA breaks',
      'Warranty claims validated online and settled against returned parts',
      'Refurb cores tracked from receipt to graded resale',
      'Campaign completion proven VIN by VIN, ready for OEM audit',
    ],
    capabilities: [
      {
        icon: Headset,
        title: 'Ticketing Management',
        description:
          'Omni-channel intake — call, WhatsApp, app and portal — with geo-dispatch, OTP closure and photo evidence on every job.',
      },
      {
        icon: ShieldCheck,
        title: 'Warranty Management',
        description:
          'Claim eligibility checks, parts-return tracking and OEM settlement workflow — warranty stops being a cost argument.',
      },
      {
        icon: Boxes,
        title: 'Inventory Management',
        description:
          'Spare-parts visibility down to the bin, with reorder points, job reservations and technician issue/return logs.',
      },
      {
        icon: Wrench,
        title: 'Part Refurbishment',
        description: 'Core receiving, refurb job cards, grading and resale — a profit center instead of a scrap corner.',
      },
      {
        icon: BadgeCheck,
        title: 'Quality Management',
        description:
          'Inspection checklists, CAPA workflows and defect Pareto analysis that turn repeat failures into eliminated failures.',
      },
      {
        icon: Megaphone,
        title: 'Retrofit Campaigns',
        description: 'Target vehicles by series or VIN, track completion per dealer and close campaigns with auditable proof.',
      },
    ],
    workflow: ['Capture', 'Triage', 'Assign', 'Resolve', 'Verify', 'Close & Learn'],
    kpis: [
      { value: '98.2%', label: 'SLA adherence', delta: 'vs 61% before go-live' },
      { value: '-41%', label: 'Avg. resolution time', delta: 'phone dispatch → app' },
      { value: '3.1×', label: 'Warranty claim throughput' },
      { value: '100%', label: 'Refurb cores traceable' },
    ],
    charts: [
      {
        type: 'bars',
        title: 'Tickets by intake channel',
        caption: 'Share of monthly service requests after rollout',
        bars: [
          { label: 'Call centre', value: 34 },
          { label: 'WhatsApp', value: 27 },
          { label: 'Customer app', value: 22 },
          { label: 'Dealer portal', value: 12 },
          { label: 'Email', value: 5 },
        ],
      },
      {
        type: 'line',
        title: 'Average resolution hours, by week',
        caption: 'Rolling average since deployment',
        unit: 'h',
        line: [
          { label: 'W1', value: 16 },
          { label: 'W2', value: 13.8 },
          { label: 'W3', value: 12.1 },
          { label: 'W4', value: 10.6 },
          { label: 'W6', value: 9.8 },
          { label: 'W8', value: 9.2 },
        ],
      },
    ],
    integrations: ['WhatsApp Business', 'Twilio / IVR', 'OEM warranty APIs', 'Payment gateways', 'ERP & DMS sync'],
  },

  'dealer-management-system': {
    tagline: 'Every counter in the dealership — stock, sales, workshop and F&I — on one spine.',
    audience:
      'Built for dealer principals, GMs and OEM network teams running single showrooms or multi-rooftop groups.',
    painPoints: [
      'Stock differs between the showroom board, the yard register and the books',
      'Enquiries sit in sales-team WhatsApp chats and quietly die there',
      'Workshop bays idle while the phone queue backs up',
      'F&I files loop between the desk, the financier and the insurer for days',
      'Collections are reconciled at month-end instead of every evening',
    ],
    outcomes: [
      'One vehicle master from gate-in to delivery — stock everyone trusts',
      'Enquiry-to-booking pipeline with response-time enforcement',
      'A workshop bay planner that fills idle hours automatically',
      'F&I status visible per deal, with document checklists per lender',
      'Daily collections dashboard — cash, bank and disbursements',
    ],
    capabilities: [
      {
        icon: Boxes,
        title: 'Inventory & Parts',
        description: 'Gate-in to delivery vehicle tracking, parts bin-level accuracy, reorder points and ageing alerts.',
      },
      {
        icon: Target,
        title: 'Sales & Lead Management',
        description: 'Every enquiry captured, scored and routed with response-time timers and test-ride scheduling.',
      },
      {
        icon: Wrench,
        title: 'Service & Workshop',
        description: 'Appointment-to-invoice job cards, bay utilisation planner, technician productivity and approvals.',
      },
      {
        icon: Landmark,
        title: 'Finance & Insurance',
        description: 'Lender-wise document checklists, approval status tracking and insurance renewal pipelines.',
      },
      {
        icon: Handshake,
        title: 'CRM',
        description: 'Customer 360 across sales and service — follow-up cadences, exchange offers and loyalty triggers.',
      },
      {
        icon: Scale,
        title: 'Accounting & Financials',
        description: 'Day-wise collections, expense tracking and GST-clean billing that reconciles with your CA stack.',
      },
      {
        icon: ShieldCheck,
        title: 'Warranty Management',
        description: 'In-workshop warranty detection, claim drafting and OEM settlement reconciliation, VIN by VIN.',
      },
    ],
    workflow: ['Enquiry', 'Test Drive', 'Booking', 'Finance', 'Delivery', 'Retention'],
    kpis: [
      { value: '37s', label: 'Median enquiry response', delta: 'from a 4-hour norm' },
      { value: '+27%', label: 'Test-drive → booking rate' },
      { value: '+18%', label: 'Workshop bay utilisation' },
      { value: 'D+0', label: 'Collections visibility', delta: 'replacing month-end tally' },
    ],
    charts: [
      {
        type: 'bars',
        title: 'Enquiries by source',
        caption: 'Monthly enquiry mix after channel capture was enforced',
        bars: [
          { label: 'Walk-in', value: 31 },
          { label: 'Website', value: 24 },
          { label: 'Marketplaces', value: 19 },
          { label: 'Referral', value: 14 },
          { label: 'Social & ads', value: 12 },
        ],
      },
      {
        type: 'line',
        title: 'Units retailed per week',
        caption: 'Twelve weeks after pipeline discipline went live',
        line: [
          { label: 'W1', value: 11 },
          { label: 'W2', value: 12 },
          { label: 'W3', value: 13 },
          { label: 'W4', value: 14 },
          { label: 'W6', value: 16 },
          { label: 'W8', value: 18 },
          { label: 'W10', value: 19 },
          { label: 'W12', value: 21 },
        ],
      },
    ],
    integrations: ['OEM DMS feeds', 'Vahan / RTO APIs', 'Financier portals', 'Payment gateways', 'Tally & ledgers'],
  },

  'erp-suite': {
    tagline: 'BOM to dispatch, HR to month-end — one enterprise spine for the plant.',
    audience:
      'Built for manufacturing leadership — plant heads, finance controllers and operations teams in automotive and engineering units.',
    painPoints: [
      'Production is planned in Excel and corrected over WhatsApp',
      'Physical stock and book stock diverge a little more every month',
      'Quality escapes are discovered at dispatch — or at the customer',
      'The month-end close is a nine-day reconciliation marathon',
      'HR, shifts and attendance run in a parallel universe',
    ],
    outcomes: [
      'Finite-capacity scheduling against real machines and shifts',
      'Barcode-driven inventory that matches the bin, not the hope',
      'In-process quality gates before bad value escapes the line',
      'Month-end close in three days, GST reports ready',
      'Shifts, attendance and payroll inputs on the same spine',
    ],
    capabilities: [
      {
        icon: ClipboardList,
        title: 'BOM',
        description: 'Multi-level bills of material with versioning, alternates and costing rolled up to the rupee.',
      },
      {
        icon: Factory,
        title: 'Manufacturing Execution',
        description: 'Work orders, machine loading, shift-level production entry and downtime reasons from the floor.',
      },
      {
        icon: Boxes,
        title: 'Inventory Management',
        description: 'Barcode/QR movements, GRN-to-issue traceability, cycle counts and min-max replenishment.',
      },
      {
        icon: BadgeCheck,
        title: 'Quality Management',
        description: 'Incoming, in-process and final inspection plans with CAPA and supplier-quality scorecards.',
      },
      {
        icon: Handshake,
        title: 'CRM',
        description: 'Enquiries, quotations, orders and dispatch-linked billing with customer price masters.',
      },
      {
        icon: Users,
        title: 'Human Resources',
        description: 'Shifts, attendance, leave, payroll inputs and skill matrices mapped to machines.',
      },
    ],
    workflow: ['Plan', 'Procure', 'Produce', 'Inspect', 'Dispatch', 'Account'],
    kpis: [
      { value: '14', label: 'Modules live at one manufacturer', delta: 'across 4 plants' },
      { value: '9d → 3d', label: 'Month-end close' },
      { value: '-23%', label: 'Inventory carrying cost' },
      { value: '99.4%', label: 'Book-to-bin accuracy' },
    ],
    charts: [
      {
        type: 'bars',
        title: 'Inventory value by category',
        caption: 'Post-clean-up distribution at go-live + 90 days',
        unit: '%',
        bars: [
          { label: 'Raw material', value: 38 },
          { label: 'WIP', value: 24 },
          { label: 'Finished goods', value: 22 },
          { label: 'Consumables', value: 9 },
          { label: 'Scrap & rework', value: 7 },
        ],
      },
      {
        type: 'line',
        title: 'Days to close the month',
        caption: 'Finance close duration, months 1–6',
        unit: 'd',
        line: [
          { label: 'M1', value: 9 },
          { label: 'M2', value: 7.4 },
          { label: 'M3', value: 6 },
          { label: 'M4', value: 4.2 },
          { label: 'M5', value: 3.4 },
          { label: 'M6', value: 3 },
        ],
      },
    ],
    integrations: ['Tally & banking', 'GSTN e-invoice', 'Weighbridge & barcode hardware', 'Power BI', 'Biometric devices'],
  },

  tlm: {
    tagline: 'The single source of truth for manuals, bulletins and service knowledge.',
    audience:
      'Built for OEM documentation teams, dealer service networks and field technicians who need the right page in seconds.',
    painPoints: [
      'Technicians Google torque specs because the PDF portal is unusable',
      'Three versions of the same manual circulate in dealer WhatsApp groups',
      'Service bulletins arrive by email and nobody can prove who read them',
      'Translations lag the English master by months',
    ],
    outcomes: [
      'One governed library — users always land on the current version',
      'Search that finds the procedure, not just the document title',
      'Read receipts per bulletin with per-dealer acknowledgement reports',
      'Translation-ready structure so regional packs ship with the master',
    ],
    capabilities: [
      {
        icon: ClipboardList,
        title: 'Versioned Documents',
        description: 'Every manual and bulletin under strict versioning with change summaries and scheduled publishing.',
      },
      {
        icon: FileText,
        title: 'Service Bulletins',
        description: 'Targeted by model, VIN range and region — with mandatory acknowledgement before closure.',
      },
      {
        icon: ScanSearch,
        title: 'Knowledge Search',
        description: 'Full-text search across procedures, diagrams and part references, ranked for technician intent.',
      },
      {
        icon: Globe,
        title: 'Distribution Portals',
        description: 'Dealer, technician and customer portals with role-based access — including offline packs.',
      },
      {
        icon: BarChart3,
        title: 'Read-Receipt Analytics',
        description: 'Who opened what, when and for how long — compliance-ready acknowledgement reporting.',
      },
    ],
    workflow: ['Author', 'Review', 'Approve', 'Publish', 'Acknowledge', 'Audit'],
    kpis: [
      { value: '-68%', label: 'Time to find a procedure' },
      { value: '100%', label: 'Version compliance at dealers' },
      { value: '8', label: 'Regional language packs shipped' },
      { value: '0', label: 'Outdated manuals in circulation' },
    ],
    charts: [
      {
        type: 'donut',
        title: 'Library by document type',
        caption: 'Share of governed documents',
        donut: [
          { label: 'Service manuals', value: 44 },
          { label: 'Service bulletins', value: 27 },
          { label: 'Retrofit & kit guides', value: 16 },
          { label: 'Wiring & diagnostics', value: 13 },
        ],
      },
      {
        type: 'line',
        title: 'First-search success rate',
        caption: 'Sessions where the first result answered the query',
        unit: '%',
        line: [
          { label: 'M1', value: 41 },
          { label: 'M2', value: 52 },
          { label: 'M3', value: 63 },
          { label: 'M4', value: 71 },
          { label: 'M5', value: 78 },
          { label: 'M6', value: 84 },
        ],
      },
    ],
    integrations: ['CMS workflows', 'Translation tools', 'Dealer SSO', 'Print-to-PDF pipelines'],
  },

  coilops: {
    tagline: 'Coil math is not generic manufacturing math — COILOPS knows the difference.',
    audience:
      'Built for steel and aluminium service centers and coil processors running slitting, cut-to-length and blanking lines.',
    painPoints: [
      'Nesting jobs bleed yield silently — the per-job loss surfaces only at month-end',
      'Heat-number genealogy gets lost between mother coil and slit bundles',
      'Slit schedules are reshuffled hourly over phone calls',
      'WIP ages invisibly between the decoiler and the dispatch dock',
    ],
    outcomes: [
      'Nesting optimisation that plans cuts against live coil width and grade',
      'Full genealogy: mother coil → slit coil → bundle → dispatch, heat by heat',
      'A drag-and-drop schedule board the whole plant actually shares',
      'WIP ageing alarms before bundles become rust inventory',
    ],
    capabilities: [
      {
        icon: Database,
        title: 'Coil Inventory & Genealogy',
        description: 'Every mother and slit coil with weight, grade, width and heat-number lineage preserved to dispatch.',
      },
      {
        icon: Layers,
        title: 'Slitting & CTL Scheduling',
        description: 'Visual schedule boards per line with setup-aware sequencing and complete change history.',
      },
      {
        icon: Gauge,
        title: 'Yield & Scrap Intelligence',
        description: 'Per-job yield against theoretical, scrap by reason, and machine/operator yield league tables.',
      },
      {
        icon: Truck,
        title: 'Dispatch Sequencing',
        description: 'Bundle-wise dispatch planning with customer, route and transporter constraints built in.',
      },
    ],
    workflow: ['Receive', 'Map', 'Schedule', 'Slit', 'Bundle', 'Dispatch'],
    kpis: [
      { value: '+6.4%', label: 'Material yield improvement' },
      { value: '-31%', label: 'Weekly schedule rework' },
      { value: '100%', label: 'Heat-number traceability' },
      { value: '-18%', label: 'Average WIP age' },
    ],
    charts: [
      {
        type: 'line',
        title: 'Material yield ramp',
        caption: 'Rolling monthly yield % after nesting optimisation',
        unit: '%',
        line: [
          { label: 'M1', value: 92.1 },
          { label: 'M2', value: 93.4 },
          { label: 'M3', value: 94.6 },
          { label: 'M4', value: 95.3 },
          { label: 'M5', value: 96 },
          { label: 'M6', value: 96.4 },
        ],
      },
      {
        type: 'bars',
        title: 'Scrap by reason',
        caption: 'Share of scrap tonnage — the Pareto that drives kaizen',
        bars: [
          { label: 'Edge trim', value: 41 },
          { label: 'Surface defects', value: 22 },
          { label: 'Setup losses', value: 17 },
          { label: 'Out of tolerance', value: 12 },
          { label: 'Other', value: 8 },
        ],
      },
    ],
    integrations: ['Weighbridge systems', 'Machine PLC / OPC-UA', 'Tally & finance ERPs', 'Customer portals'],
  },

  'qik-leadz': {
    tagline: 'Every enquiry answered in seconds, not shifts.',
    audience:
      'Built for sales heads, founders and marketing managers who cannot personally watch every WhatsApp, web form and marketplace listing.',
    painPoints: [
      'Leads arrive from five channels and quietly rot in inboxes',
      'Follow-up depends on memory, mood and Monday motivation',
      'Nobody knows which campaign produced which deal',
      'Answering tomorrow a lead who enquired today is losing by default',
    ],
    outcomes: [
      'Every source — web, WhatsApp, marketplaces, expos — captured into one queue',
      'Leads scored and auto-routed to the right owner within seconds',
      'Follow-up cadences run themselves with human handoff built in',
      'Source-to-sale attribution your CFO will sign off on',
    ],
    capabilities: [
      {
        icon: Zap,
        title: 'Omnichannel Capture',
        description: 'Web forms, WhatsApp, ad platforms and marketplace APIs captured into one lead lake.',
      },
      {
        icon: Target,
        title: 'Lead Scoring',
        description: 'Rule and intent scoring that separates browsers from buyers before your team dials.',
      },
      {
        icon: Route,
        title: 'Instant Routing',
        description: 'Territory, product or round-robin rules with escalation if the first owner is slow.',
      },
      {
        icon: MessageSquare,
        title: 'Nurture Sequences',
        description: 'WhatsApp and email cadences with human handoff the moment buying intent shows.',
      },
      {
        icon: BarChart3,
        title: 'Conversion Analytics',
        description: 'Source-level conversion, response-time leaderboards and pipeline velocity in one view.',
      },
    ],
    workflow: ['Capture', 'Score', 'Route', 'Engage', 'Convert', 'Learn'],
    kpis: [
      { value: '37s', label: 'Median first response', delta: 'from a 4-hour norm' },
      { value: '+64%', label: 'Contact rate on fresh leads' },
      { value: '+31%', label: 'Enquiry-to-sale conversion' },
      { value: '0', label: 'Missed enquiries' },
    ],
    charts: [
      {
        type: 'donut',
        title: 'Leads by channel',
        caption: 'Monthly intake mix across connected sources',
        donut: [
          { label: 'Website', value: 32 },
          { label: 'WhatsApp', value: 27 },
          { label: 'Ad campaigns', value: 21 },
          { label: 'Referrals', value: 12 },
          { label: 'Events & expos', value: 8 },
        ],
      },
      {
        type: 'line',
        title: 'Follow-ups completed on time',
        caption: 'Team discipline per month, post-automation',
        unit: '%',
        line: [
          { label: 'M1', value: 38 },
          { label: 'M2', value: 47 },
          { label: 'M3', value: 58 },
          { label: 'M4', value: 71 },
          { label: 'M5', value: 88 },
          { label: 'M6', value: 94 },
        ],
      },
    ],
    integrations: ['WhatsApp Business API', 'Meta & Google Ads', 'Website forms', 'Telephony / IVR', 'Calendar apps'],
  },

  'exam-portal': {
    tagline: 'Exam days without dread — secure, proctored and instant.',
    audience:
      'Built for universities, boards, coaching institutions and certification bodies conducting high-stakes assessments.',
    painPoints: [
      'Paper-setting is a logistics panic every single window',
      'Malpractice anxiety grows faster than candidate counts',
      'Evaluation and results take weeks while students flood helplines',
      'Result data dies in PDFs nobody can analyse',
    ],
    outcomes: [
      'Blueprint-based paper builds with versioning and approval trails',
      'Browser-locked, proctored delivery that survives lab-machine reality',
      'Objective results instantly; descriptive evaluation moderated online',
      'Analytics that expose topic-wise weakness across batches and centres',
    ],
    capabilities: [
      {
        icon: Database,
        title: 'Question Bank & Blueprints',
        description: 'Versioned banks with reviewer approval; blueprints assemble balanced papers by topic and difficulty.',
      },
      {
        icon: ShieldCheck,
        title: 'Lockdown Delivery',
        description: 'Secure browser mode with graceful network-drop recovery — no answer is ever lost.',
      },
      {
        icon: Video,
        title: 'Proctoring & Flags',
        description: 'Tab-switch, face-absence and audio flags ranked by severity for quick human review.',
      },
      {
        icon: Zap,
        title: 'Instant Scoring',
        description: 'Objective sections scored on submit; descriptive answers flow into moderated digital evaluation.',
      },
      {
        icon: BarChart3,
        title: 'Result Analytics',
        description: 'Rank lists, topic-wise heatmaps and centre-wise comparisons for faculty and management.',
      },
    ],
    workflow: ['Author', 'Blueprint', 'Schedule', 'Deliver', 'Evaluate', 'Publish'],
    kpis: [
      { value: '120k+', label: 'Candidates examined per year' },
      { value: '99.97%', label: 'Uptime in exam windows' },
      { value: '-85%', label: 'Result processing time' },
      { value: '0', label: 'Integrity incidents unresolved' },
    ],
    charts: [
      {
        type: 'bars',
        title: 'Candidates per exam window',
        caption: 'Growth across six consecutive windows',
        unit: 'k',
        bars: [
          { label: 'Window 1', value: 28 },
          { label: 'Window 2', value: 42 },
          { label: 'Window 3', value: 58 },
          { label: 'Window 4', value: 74 },
          { label: 'Window 5', value: 96 },
          { label: 'Window 6', value: 120 },
        ],
      },
      {
        type: 'line',
        title: 'Days from exam to results',
        caption: 'Processing time per window',
        unit: 'd',
        line: [
          { label: 'W1', value: 14 },
          { label: 'W2', value: 9 },
          { label: 'W3', value: 6 },
          { label: 'W4', value: 4 },
          { label: 'W5', value: 2.5 },
          { label: 'W6', value: 2.1 },
        ],
      },
    ],
    integrations: ['LMS / SIS systems', 'Payment & hall-ticket gateways', 'SMS & email notifications', 'Proctoring SDKs'],
  },

  superclasses: {
    tagline: 'Cohort learning that feels live — even when it is not.',
    audience:
      'Built for schools, coaching academies, creators and corporate L&D teams running scheduled cohort programs.',
    painPoints: [
      'Zoom links float in chats; attendance is a black box',
      'Recorded classes pile up unwatched with zero visibility',
      'Assessments live elsewhere, so progress never connects',
      'Certificates are manually designed and manually emailed',
    ],
    outcomes: [
      'Scheduled live classes with automatic attendance capture',
      'A recorded library with watch-through analytics per learner',
      'Quizzes and assignments tied to the same progress record',
      'Certificates auto-generated and verified by public link',
    ],
    capabilities: [
      {
        icon: Video,
        title: 'Live Classes',
        description: 'Scheduled sessions with calibrated attendance, polls and doubt queues — plus instant recordings.',
      },
      {
        icon: Library,
        title: 'Recorded Library',
        description: 'Auto-published recordings with chapters, resume-watching and per-learner completion tracking.',
      },
      {
        icon: ClipboardList,
        title: 'Quizzes & Assignments',
        description: 'Timed quiz builder with auto-grading, plus assignment submission with feedback loops.',
      },
      {
        icon: Award,
        title: 'Certificates',
        description: 'Rule-triggered certificates on completion, each with a public verification link.',
      },
      {
        icon: Users,
        title: 'Learner & Parent Dashboards',
        description: 'Attendance, watch time, quiz scores and streaks — visible to learners, parents and coordinators.',
      },
    ],
    workflow: ['Enroll', 'Attend', 'Practice', 'Assess', 'Certify', 'Progress'],
    kpis: [
      { value: '+46%', label: 'Course completion rate' },
      { value: '100%', label: 'Attendance captured' },
      { value: '4.8/5', label: 'Learner rating' },
      { value: '12k+', label: 'Verified certificates issued' },
    ],
    charts: [
      {
        type: 'line',
        title: 'Weekly active learners',
        caption: 'Cohort engagement across a 12-week program',
        line: [
          { label: 'W1', value: 61 },
          { label: 'W2', value: 74 },
          { label: 'W3', value: 79 },
          { label: 'W4', value: 82 },
          { label: 'W6', value: 87 },
          { label: 'W8', value: 91 },
          { label: 'W10', value: 93 },
          { label: 'W12', value: 94 },
        ],
      },
      {
        type: 'donut',
        title: 'Learning time by mode',
        caption: 'Share of total learning minutes',
        donut: [
          { label: 'Live classes', value: 44 },
          { label: 'Recordings', value: 31 },
          { label: 'Quizzes', value: 15 },
          { label: 'Doubt sessions', value: 10 },
        ],
      },
    ],
    integrations: ['Zoom / Meet & WebRTC', 'Payments for paid cohorts', 'WhatsApp reminders', 'Certificate verification links'],
  },
}
