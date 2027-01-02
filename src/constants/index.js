import {
  creator,
  web,
  javascript,
  reactjs,
  typescript,
  tailwind,
  nextJs,
} from "../assets";

import mffstore from "../assets/mffstore.webp";
import aino from "../assets/AINO.webp";
import alhelal from "../assets/alhelal.webp";
import zageng from "../assets/zageng.jpg";
import portfolio from "../assets/portfolio.webp";
import eLearning from "../assets/eLearning.jpg";
import gdsc from "../assets/gdsc.jpg";
import animation from "../assets/animation.webp";
import foodies from "../assets/foodies.jpg";
import tic from "../assets/tic.jpg";
import world from "../assets/world.jpg";
import kasper from "../assets/kasper.jpg";
import guessGame from "../assets/guessGame.jpg";
import depi from "../assets/depiEN.webp";
import engZag from "../assets/engZag.webp";
import nationalRoads from "../assets/nationalRoads.png";
import jooTravel from "../assets/jooTravel.jpg";
import roshetaHero from "../assets/roshetaHero.jpg";
import roshetaScanner from "../assets/roshetaScanner.png";
import roshetaCard from "../assets/roshetaCard.jpg";
import weather from "../assets/weather.webp";
import hala from "../assets/hala.webp";
import dokkan from "../assets/dokkan.webp";
import nodeJsCourse from "../assets/nodeJsCourse.webp";
import lumina from "../assets/lumina.webp";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Development",
    icon: reactjs,
  },
  {
    title: "UI/UX Design",
    icon: creator,
  },
  {
    title: "Backend Development",
    icon: web,
  },
];

const technologies = [
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextJs,
  },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "National Company for Roads",
    icon: nationalRoads,
    iconBg: "#fff",
    date: "June 2026 – Present",
    points: [
      "Develop, maintain, and troubleshoot the toll card collection system used on national roads, minimizing downtime.",
      "Build C# (.NET) desktop applications hosted on company servers with SQL Server to streamline workflows across departments.",
    ],
  },
  {
    title: "Frontend Developer (React.js & Next.js)",
    company_name: "Freelance",
    icon: reactjs,
    iconBg: "#fff",
    date: "October 2023 – Present",
    points: [
      "Delivered 5+ client projects with responsive, high-performance UIs using Next.js, React, and Tailwind CSS.",
      "Implemented SEO optimizations that improved client website traffic by up to 30%.",
      "Integrated frontends with REST APIs, CMS platforms, and self-hosted Docker/Coolify deployments.",
    ],
  },
  {
    title: "Frontend Team Lead",
    company_name: "GDG On Campus ZAG",
    icon: gdsc,
    iconBg: "#fff",
    date: "October 2023 – September 2025",
    points: [
      "Guided the frontend team within the GDG core team, overseeing project workflows and timelines.",
      "Mentored developers in HTML, CSS, JavaScript, and React through workshops and hands-on code reviews.",
      "Helped deliver community-driven web projects and organized technical sessions.",
    ],
  },
  {
    title: "Full Stack Developer Trainee",
    company_name: "Digital Egypt Pioneers Initiative (DEPI)",
    icon: depi,
    iconBg: "#fff",
    date: "May 2024 – November 2024",
    points: [
      "Completed intensive hands-on training in full-stack web development covering frontend, backend, and deployment.",
      "Collaborated on project-based deliverables, freelancing practices, and software engineering workflows.",
    ],
  },
  {
    title: "Zag-Eng Member",
    company_name: "Zag-Eng",
    icon: zageng,
    iconBg: "#fff",
    date: "December 2022 – July 2023",
    points: [
      "Sharpened technical skills through online self-study, interactive learning modules, and peer collaboration.",
      "Completed practical assignments and contributed to technical discussions with peers and instructors.",
      "Built a strong foundation in frontend development and web fundamentals.",
    ],
  },
  {
    title: "B.Sc. in Computer and Systems Engineering",
    company_name: "Zagazig University",
    icon: engZag,
    iconBg: "#fff",
    date: "October 2020 – July 2025",
    points: [
      "Studied core engineering and computer science subjects including data structures, algorithms, and software engineering.",
      "Engaged in academic projects and student tech activities across the years.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Ayman proved me wrong.",
    name: "Karam Yassin",
    designation: "CEO",
    company: "Zag Eng",
  },
];

const frontend_projects = [
  // rosheta.care (Flagship Full-Stack Healthcare Platform)
  {
    slug: "rosheta-care",
    name: "rosheta.care",
    featured: true,
    featuredOrder: 1,
    category: "Full-Stack · Flagship",
    status: "in-development",
    role: "Full-Stack Architect & Developer",
    year: "2026",
    accentGradient: "from-[#0f766e]/50 via-[#0d9488]/30 to-[#151030]",
    description:
      "Egyptian smart medical records & geospatial doctor map platform built across 10 sprints with NestJS 12, PostgreSQL/PostGIS, Prisma, Next.js 14 PWA, Leaflet, and Arabic PDF QR cards.",
    tags: [
      { name: "Next.js 14", color: "green-text-gradient" },
      { name: "NestJS 12", color: "pink-text-gradient" },
      { name: "PostGIS", color: "blue-text-gradient" },
      { name: "Prisma", color: "green-text-gradient" },
      { name: "PWA", color: "orange-text-gradient" },
    ],
    image: roshetaHero,
    demoVideo: "/videos/rosheta-care-demo.mp4",
    gallery: [
      {
        src: roshetaScanner,
        title: "Smart QR Scanner",
        caption:
          "Camera-based QR scanning with fallback short-code lookup (no app install required for doctors).",
      },
      {
        src: roshetaCard,
        title: "Digital & Printable Medical ID Card",
        caption:
          "Smart emergency card featuring blood type, insurance details, and tokenized QR access.",
      },
    ],
    overview:
      "rosheta.care is an end-to-end Egyptian healthcare platform designed to digitize patient medical records and make clinics/hospitals discoverable via an interactive geospatial map and smart tokenized QR medical cards.",
    highlights: [
      "Architected separate backend (rosheta-api: NestJS 12, Prisma ORM, PostgreSQL 16 + PostGIS, Swagger) and frontend (rosheta-web: Next.js 14 App Router, PWA via Serwist, TanStack React Query, Zustand) delivered across 10 planned sprints.",
      "Built smart tokenized QR Code medical ID cards with emergency life-saving banners (blood type, allergies, chronic conditions), PIN protection, family scoping, and instant doctor scanning without app installation.",
      "Engineered dynamic Arabic/RTL PDF generation (pdf-lib, arabic-persian-reshaper, bidi-js, qrcode) for printable medical ID cards and selective clinical doctor reports.",
      "Implemented interactive clustered Leaflet maps synced with geospatial PostGIS nearest-doctor search, dark mode, SSR doctor profile pages, Schema.org JSON-LD, dynamic OG metadata, sitemaps, and sharp/HEIC image pipelines.",
      "Hardened with JWT + Passport + bcrypt + Helmet + rate throttling + compression, 24h in-memory specialty caching with instant admin invalidation, Docker Compose (PostGIS), and Vitest unit/E2E testing.",
    ],
    challenges: [
      "Rendering properly shaped Arabic RTL text inside generated PDF medical cards and clinical reports using pdf-lib + bidi-js + arabic-persian-reshaper.",
      "Balancing instant emergency data access for first responders with PIN/token security and family-level access scoping.",
    ],
    architecture:
      "rosheta-web (Next.js 14 PWA · Leaflet · React Query · Zustand) ↔ rosheta-api (NestJS 12 · JWT/RBAC · Swagger · pdf-lib · sharp · Vitest) ↔ PostgreSQL 16 + PostGIS (Docker Compose).",
  },
  // Nexus Commerce (Full-Stack Monorepo)
  {
    slug: "nexus-commerce",
    name: "Nexus Commerce",
    featured: true,
    featuredOrder: 4,
    category: "Full-Stack",
    status: "in-development",
    role: "Full-Stack Engineer",
    year: "2026",
    accentGradient: "from-[#0ea5e9]/30 via-[#6366f1]/25 to-[#151030]",
    description:
      "Multi-vendor e-commerce platform monorepo built with Next.js Store & Admin apps, NestJS API, Prisma, PostgreSQL, Redis, and Docker Compose.",
    tags: [
      { name: "Next.js", color: "green-text-gradient" },
      { name: "NestJS", color: "pink-text-gradient" },
      { name: "PostgreSQL", color: "blue-text-gradient" },
      { name: "Redis", color: "orange-text-gradient" },
      { name: "Docker", color: "blue-text-gradient" },
    ],
    image: null,
    overview:
      "Nexus Commerce is an enterprise-oriented multi-vendor e-commerce workspace designed to separate storefront, admin dashboard, and backend API cleanly inside a single pnpm monorepo.",
    highlights: [
      "Monorepo workspace orchestration using pnpm workspaces across backend (NestJS), store (Next.js), and admin dashboard (Next.js).",
      "Containerized local infrastructure running PostgreSQL and Redis via Docker Compose with Prisma ORM migrations and studio tooling.",
      "Independent build and runtime scripts for each service, ready for multi-container production deployment on VPS/Coolify.",
    ],
    architecture:
      "pnpm Monorepo → apps/backend (NestJS :4000 + Prisma + PostgreSQL + Redis) · apps/frontend/store (Next.js :3000) · apps/frontend/admin (Next.js :3001).",
  },
  // Postiz Self-Hosted & n8n Automation
  {
    slug: "postiz-coolify-n8n",
    name: "Postiz Self-Hosted & n8n Automation",
    featured: true,
    featuredOrder: 5,
    category: "DevOps · Automation",
    status: "self-hosted",
    role: "Infrastructure & Automation Engineer",
    year: "2026",
    accentGradient: "from-[#10b981]/30 via-[#0ea5e9]/20 to-[#151030]",
    description:
      "Self-hosted multi-container Postiz social scheduling stack deployed on a Linux VPS with Coolify, plus a custom n8n + Meta Graph API v23 workflow.",
    tags: [
      { name: "Coolify", color: "green-text-gradient" },
      { name: "Docker", color: "blue-text-gradient" },
      { name: "n8n", color: "pink-text-gradient" },
      { name: "Meta Graph API", color: "orange-text-gradient" },
    ],
    image: null,
    source_demo_link: "https://postezz.luminamedia.agency/launches",
    overview:
      "Built and operated self-hosted social media publishing infrastructure for Lumina Media Agency — combining a multi-container Postiz deployment on Coolify with a custom n8n automation workflow for Facebook and Instagram.",
    highlights: [
      "Deployed and maintained Postiz (Next.js, NestJS, PostgreSQL, Redis, Temporal workflow engine) on a Linux VPS using Coolify, isolated Docker networks, persistent volumes, custom subdomains, and SSL.",
      "Built an n8n workflow reading scheduled posts from Google Sheets (Service Account), converting Google Drive links to direct downloads, and resizing media dynamically via Cloudinary (1080×1920 Stories, 1080×1350 Instagram posts with blurred padding).",
      "Integrated Meta Graph API v23.0 for Facebook feed/multi-image/video/story publishing (including chunked START → binary upload → FINISH) and Instagram single posts, Reels, Carousels, and Stories.",
    ],
    challenges: [
      "Operating a multi-container stack (Next.js, NestJS, PostgreSQL, Redis, Temporal) reliably on a single Linux VPS with isolated Docker networks, persistent volumes, zero-downtime redeploys, and automated SSL via Coolify.",
      "Normalizing inconsistent Google Drive media links and aspect ratios automatically into Meta-compliant formats (1080×1920 Stories, 1080×1350 Feed with blurred padding) without manual editing.",
      "Handling Meta Graph API v23.0 video/story publishing constraints by implementing multi-step chunked upload flows (START → binary upload → FINISH) and container status polling before publishing Reels and Carousels.",
    ],
    architecture:
      "Linux VPS + Coolify → Docker Compose (Postiz App, PostgreSQL, Redis, Temporal) + SSL Reverse Proxy. Side workflow: Google Sheets → n8n → Cloudinary Transform → Meta Graph API v23.",
    architectureLayers: [
      {
        label: "Self-Hosted Postiz Stack (Linux VPS + Coolify)",
        connector: "↔",
        nodes: [
          {
            title: "Coolify + SSL Proxy",
            badge: "Infra",
            accent: "border-emerald-400/50 from-emerald-500/15",
            details: "Linux VPS · Custom Subdomains · Automated SSL · Isolated Docker Network",
          },
          {
            title: "Postiz Core",
            badge: "App",
            accent: "border-sky-400/50 from-sky-500/15",
            details: "Next.js Dashboard · NestJS API · Social Scheduling Engine",
          },
          {
            title: "Data & Orchestration",
            badge: "Stateful",
            accent: "border-indigo-400/50 from-indigo-500/15",
            details: "PostgreSQL · Redis · Temporal Workflow Engine · Persistent Volumes",
          },
        ],
      },
      {
        label: "Custom n8n Social Publishing Pipeline",
        connector: "→",
        nodes: [
          {
            title: "Google Sheets & Drive",
            badge: "Source",
            accent: "border-amber-400/50 from-amber-500/15",
            details: "Service Account Auth · Schedule Queue · Direct Download Link Conversion",
          },
          {
            title: "n8n + Cloudinary",
            badge: "Automation",
            accent: "border-violet-400/50 from-violet-500/15",
            details: "Scheduled Triggers · Dynamic Resize (1080×1920 Stories / 1080×1350 Feed)",
          },
          {
            title: "Meta Graph API v23.0",
            badge: "Publish",
            accent: "border-pink-400/50 from-pink-500/15",
            details: "FB Feed / Video / Stories (Chunked Upload) · IG Posts, Reels & Carousels",
          },
        ],
      },
    ],
  },
  // Joo Travel
  {
    slug: "joo-travel",
    name: "Joo Travel",
    featured: false,
    category: "Frontend",
    status: "live",
    role: "Frontend Engineer",
    year: "2026",
    accentGradient: "from-[#f59e0b]/25 via-[#ec4899]/20 to-[#151030]",
    description:
      "Modern travel web application built with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion focusing on fluid UI transitions and performance.",
    tags: [
      { name: "Next.js 16", color: "green-text-gradient" },
      { name: "React 19", color: "blue-text-gradient" },
      { name: "Tailwind v4", color: "pink-text-gradient" },
      { name: "Framer Motion", color: "orange-text-gradient" },
    ],
    image: jooTravel,
    source_demo_link: "https://joo-travle.vercel.app",
    overview:
      "A travel platform frontend built on the latest Next.js 16 and React 19 stack with Turbopack Tailwind v4 styling and smooth Framer Motion interactions.",
    highlights: [
      "Adopted Next.js 16 + React 19 with TypeScript and Tailwind CSS v4 (@tailwindcss/turbopack).",
      "Crafted responsive, motion-rich travel layouts using Framer Motion and Lucide React icons.",
    ],
    architecture:
      "Next.js 16 App Router · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion.",
  },
  // aino (Graduation Project)
  {
    slug: "aino",
    name: "AINO",
    featured: true,
    featuredOrder: 6,
    category: "AI · Graduation Project",
    status: "live",
    role: "Frontend Lead & Performance Engineer",
    year: "2025",
    description:
      "Node-based AI workflow builder allowing users to generate, chain, and preview prompt outputs in real time across 1000+ nodes.",
    tags: [
      { name: "React", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "blue-text-gradient" },
      { name: "React Flow", color: "pink-text-gradient" },
    ],
    image: aino,
    source_code_link: "https://github.com/ayman-ezzeldin/AiGen",
    source_demo_link: "https://ai-gen-jmaz.vercel.app/",
    overview:
      "AINO is my Computer & Systems Engineering graduation project — a visual, node-based AI workflow builder that lets users construct, connect, and run prompt pipelines without writing Python or advanced AI code.",
    highlights: [
      "Built an interactive visual graph editor using React, Tailwind CSS, and React Flow supporting real-time prompt-to-output generation via OpenAI API.",
      "Optimized rendering and interaction performance for large workflows with 1000+ nodes while keeping panning, zooming, and editing responsive.",
      "Designed a modular node system so users can chain inputs, models, and outputs visually and inspect results immediately inside the browser.",
    ],
    challenges: [
      "Preventing unnecessary re-renders across hundreds of connected nodes during drag, zoom, and live state updates.",
      "Keeping the workflow canvas usable and intuitive for non-technical users building multi-step AI pipelines.",
    ],
    architecture:
      "React SPA → React Flow Canvas Engine → OpenAI API Integration → Real-time Node State & Output Preview.",
  },
  // Lumina
  {
    slug: "lumina-media-agency",
    name: "Lumina Media Agency",
    featured: false,
    category: "Client",
    status: "live",
    role: "Full-Stack Developer",
    year: "2025 – 2026",
    description:
      "An advertising and marketing agency website built for performance, bilingual content, and lead generation.",
    tags: [
      { name: "Next.js", color: "green-text-gradient" },
      { name: "Shadcn UI", color: "blue-text-gradient" },
      { name: "Google Sheets", color: "pink-text-gradient" },
    ],
    image: lumina,
    source_demo_link: "https://luminamedia.agency",
    overview:
      "A production agency website for Lumina Media specializing in creative advertising and marketing solutions, featuring dynamic content management, multilingual support, and lead capture.",
    highlights: [
      "Built with Next.js, TypeScript, Shadcn UI, and modern animations for fast, polished presentation across devices.",
      "Integrated Sanity CMS, bilingual support (next-intl), and form validation (React Hook Form + Zod) for maintainable content workflows.",
      "Connected lead forms directly with Google Sheets for lightweight operational tracking.",
    ],
  },
  // Hala
  {
    slug: "hala-hotel",
    name: "Hala Hotel",
    featured: false,
    category: "Client",
    status: "live",
    role: "Frontend Developer",
    year: "2025",
    description:
      "A multilingual hotel chain website in Saudi Arabia featuring responsive layouts, localization, and modern booking-focused UX.",
    tags: [
      { name: "Next.js", color: "green-text-gradient" },
      { name: "Shadcn UI", color: "blue-text-gradient" },
      { name: "i18next", color: "pink-text-gradient" },
    ],
    image: hala,
    source_demo_link: "https://hala-hotel-lemon.vercel.app/en",
    overview:
      "Corporate and hospitality platform for a hotel chain in Saudi Arabia, delivering responsive Arabic/English localization and a refined browsing experience.",
    highlights: [
      "Implemented full i18n support (Arabic RTL / English LTR) using i18next.",
      "Built clean, accessible UI components with Next.js and Shadcn UI tailored for mobile and desktop guests.",
    ],
  },
  // Dokkan
  {
    slug: "al-dokkan",
    name: "Al Dokkan",
    featured: false,
    category: "Full-Stack",
    status: "live",
    role: "Full-Stack Developer",
    year: "2025",
    description:
      "An online marketplace in Egypt offering books and services for individuals and businesses with a full-stack architecture.",
    tags: [
      { name: "Next.js", color: "green-text-gradient" },
      { name: "Express", color: "blue-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
    ],
    image: dokkan,
    source_code_link: "https://github.com/ayman-ezzeldin/dokkan",
    source_demo_link: "https://dokkan-two.vercel.app/en",
    overview:
      "Al Dokkan is an online marketplace for books and services in Egypt, covering both the UI/UX design (Figma) and the full-stack Next.js + Express + MongoDB implementation.",
    highlights: [
      "Designed storefront flows in Figma and translated them into a responsive Next.js frontend.",
      "Connected catalog browsing and marketplace operations to a REST API built with Express and MongoDB.",
    ],
  },
  // mff store (Delivered Client — Offline)
  {
    slug: "mff-systems-store",
    name: "MFF Systems Store",
    featured: false,
    category: "Client",
    status: "offline",
    role: "Frontend Developer",
    year: "2025",
    description:
      "Fire safety and security e-commerce platform offering alarms, extinguishers, CCTV systems, and professional installation services.",
    tags: [
      { name: "React", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "blue-text-gradient" },
    ],
    image: mffstore,
    overview:
      "An e-commerce storefront delivered for MFF Systems, a fire safety and security provider offering fire alarms, extinguishers, CCTV systems, and installation services.",
    highlights: [
      "Delivered a responsive product catalog, category browsing, and checkout experience using React and Tailwind CSS.",
      "Structured product information and service requests clearly to support both B2B and individual buyers.",
    ],
    offlineNote:
      "This project was delivered to a real client; the live domain is currently offline/no longer maintained by the client, so the case study is preserved here as proof of work.",
  },
  // alhelal systems (Delivered Client — Offline)
  {
    slug: "alhelal-systems",
    name: "Alhelal Systems",
    featured: false,
    category: "Client",
    status: "offline",
    role: "Frontend Developer",
    year: "2025",
    description:
      "Corporate website for an Egyptian fire safety and security provider (9+ years, 800+ clients), optimized for SEO and fast page loads.",
    tags: [
      { name: "Next.js", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "blue-text-gradient" },
    ],
    image: alhelal,
    overview:
      "A corporate marketing and lead-generation website delivered for Al Helal Systems, an Egyptian fire safety, firefighting, and security systems company with 9+ years of experience and 800+ clients.",
    highlights: [
      "Built with Next.js and Tailwind CSS focused on Core Web Vitals, mobile responsiveness, and SEO visibility.",
      "Showcased company services, installation expertise, and client trust signals to drive business inquiries.",
    ],
    offlineNote:
      "This project was delivered to a real client; the live domain is currently offline/no longer maintained by the client, so the case study is preserved here as proof of work.",
  },
  // portfolio
  {
    name: "Personal Portfolio",
    category: "Frontend",
    description:
      "Interactive portfolio web application built with React and Three.js showcasing projects, experience, and contact integration.",
    tags: [
      {
        name: "React",
        color: "green-text-gradient",
      },
      {
        name: "Three.js",
        color: "pink-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "blue-text-gradient",
      },
    ],
    image: portfolio,
    source_code_link: "https://github.com/ayman-ezzeldin/ayman_ezz",
    source_demo_link: "https://ayman-ezz.vercel.app",
  },
  // world app
  {
    name: "World App",
    category: "Frontend",
    description:
      "Responsive showcase website exploring scroll animations, hover effects, and dynamic content layouts built with HTML and CSS.",
    tags: [
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
    ],
    image: world,
    source_code_link: "https://github.com/Ayman-ezzeldin/World-App",
    source_demo_link: "https://world-app-henna.vercel.app",
  },
  // kasper
  {
    name: "Kasper",
    category: "Frontend",
    description:
      "Creative design showcase website featuring clean layouts, smooth transitions, and responsive design built with HTML and CSS.",
    tags: [
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
    ],
    image: kasper,
    source_code_link: "https://github.com/Ayman-ezzeldin/kasper",
    source_demo_link: "https://kasper-bice.vercel.app",
  },
  // zag family
  {
    name: "Zag Family",
    category: "Frontend",
    description:
      "Web-based platform helping students search, filter, and manage provider data efficiently with Excel integration.",
    tags: [
      {
        name: "Next.js",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "blue-text-gradient",
      },
      {
        name: "Excel",
        color: "pink-text-gradient",
      },
    ],
    image: zageng,
    source_code_link: "https://github.com/Ayman-ezzeldin/ZagEng-Family",
    source_demo_link: "https://zag-eng-family.vercel.app",
  },
  // Animation
  {
    name: "Animation",
    description:
      "An interactive web application built with React.js and Motion UI, showcasing various animation techniques including smooth scroll animations, modal transitions, hover effects, and dynamic content reveals. This project demonstrates modern animation libraries and CSS transitions for creating engaging user interfaces.",
    tags: [
      {
        name: "React JS",
        color: "green-text-gradient",
      },
      {
        name: "Motion UI",
        color: "pink-text-gradient",
      },
      {
        name: "Tailwind",
        color: "blue-text-gradient",
      },
    ],
    image: animation,
    source_code_link: "https://github.com/Ayman-ezzeldin/Animation",
    source_demo_link: "https://animation-scroll-puce.vercel.app/",
  },
  // Weather
  {
    name: "Weather App",
    description:
      "A modern weather application built with Next.js and Shadcn UI that provides real-time weather information for any location. Features include dark mode support, responsive design, location-based weather data, and an intuitive user interface for checking current weather conditions and forecasts.",
    tags: [
      {
        name: "Next JS",
        color: "green-text-gradient",
      },
      {
        name: "Shadcn UI",
        color: "pink-text-gradient",
      },
      {
        name: "Dark Mode",
        color: "blue-text-gradient",
      },
    ],
    image: weather,
    source_code_link: "https://github.com/Ayman-ezzeldin/weather-app",
    source_demo_link: "https://weather-app-sable-ten-91.vercel.app/en",
  },
  // E-Learning
  {
    name: "E-Learning",
    description:
      "A comprehensive Education booking platform that allows users to book courses in various subjects, including front-end, back-end, data science and offers curated recommendations for popular courses.",
    tags: [
      {
        name: "React JS",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind ",
        color: "blue-text-gradient",
      },
      {
        name: "bootstrap ",
        color: "pink-text-gradient",
      },
      {
        name: "db.json",
        color: "text-red-600",
      },
    ],
    image: eLearning,
    source_code_link: "https://github.com/ayman-ezzeldin/E-Learning-App",
    source_demo_link: "https://e-learning-app-six.vercel.app/",
  },
  // foodies
  {
    name: "Foodies",
    description:
      "A full-stack food sharing platform built with Next.js and database integration, allowing users to browse various meal options, view different food variants, and share their own culinary creations. Features include user authentication, meal posting, search functionality, and interactive food discovery.",
    tags: [
      {
        name: "Next JS",
        color: "green-text-gradient",
      },
      {
        name: "Database",
        color: "pink-text-gradient",
      },
      {
        name: "Tailwind",
        color: "blue-text-gradient",
      },
    ],
    image: foodies,
    source_code_link: "https://github.com/Ayman-ezzeldin/foodies",
    source_demo_link: "https://foodies-kappa.vercel.app",
  },
  // tic-tac-toe
  {
    name: "Tic-tac-toe",
    description:
      "An interactive tic-tac-toe game built with React.js, featuring real-time game state management, turn-based gameplay, and winner detection. The application provides a smooth user experience with responsive design, game reset functionality, and visual feedback for player moves and game outcomes.",
    tags: [
      {
        name: "React JS",
        color: "green-text-gradient",
      },
      {
        name: "State",
        color: "pink-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
    ],
    image: tic,
    source_code_link: "https://github.com/Ayman-ezzeldin/Tic-tac-toe",
    source_demo_link: "https://tic-tac-toe-snowy-theta.vercel.app",
  },
  // guess game
  {
    name: "Guess Game",
    description:
      "An engaging word guessing game built with HTML, CSS, and JavaScript, where players attempt to guess words to earn points. Features include dynamic word generation, scoring system, game difficulty levels, and interactive feedback to enhance the gaming experience and challenge players' vocabulary skills.",
    tags: [
      {
        name: "HTML",
        color: "green-text-gradient",
      },
      {
        name: "CSS",
        color: "blue-text-gradient",
      },
      {
        name: "JS",
        color: "pink-text-gradient",
      },
    ],
    image: guessGame,
    source_code_link: "https://github.com/Ayman-ezzeldin/guess-the-word",
    source_demo_link: "https://guess-the-word-chi.vercel.app",
  },
];

const backend_projects = [
  {
    slug: "ai-automation-lab",
    name: "AI Automation Lab",
    featured: true,
    featuredOrder: 2,
    category: "AI · Full-Stack · ERP",
    status: "self-hosted",
    role: "Full-Stack & AI Automation Engineer",
    year: "2026",
    accentGradient: "from-[#2563eb]/45 via-[#7c3aed]/35 to-[#151030]",
    description:
      "End-to-end 10-step AI Sales Agent, Semantic RAG, Invoice Vision OCR, n8n + Telegram automation, PostgreSQL/pgvector, and Odoo 20 External JSON-2 API platform.",
    tags: [
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "Gemini API", color: "pink-text-gradient" },
      { name: "pgvector", color: "green-text-gradient" },
      { name: "n8n", color: "orange-text-gradient" },
      { name: "Odoo 20", color: "pink-text-gradient" },
    ],
    image: null,
    source_code_link: "https://github.com/ayman-ezzeldin/ai-automation-lab",
    overview:
      "A progressive 10-step self-hosted AI automation platform built with TypeScript and zero-cost tools: combining a grounded bilingual (Arabic/English) Sales AI Agent, semantic RAG over store policies, multimodal Invoice Vision extraction with Zod + math verification, n8n + Telegram alerts, PostgreSQL/pgvector persistence, and live Odoo 20 ERP integration via the new External JSON-2 API.",
    highlights: [
      "Built a multi-turn Sales AI Agent (Gemini 3.5 Flash Lite) with Tool Calling (listProducts, getProductPrice, searchPolicies, createOrder) and deterministic TypeScript guardrails preventing hallucinated customer names, phone numbers, prices, or unavailable brands.",
      "Implemented Semantic RAG over Arabic/English store policies using gemini-embedding-2 (3072-dim vectors) stored in PostgreSQL 16 + pgvector and queried via SQL cosine distance (<=>).",
      "Engineered a multimodal Invoice Vision extractor (images & PDFs, including tilted/low-contrast phone photos) with strict JSON responseSchema, Zod validation, automatic 503/429 retry logic, and deterministic line-item/subtotal/VAT math checks flagging READY_TO_SYNC vs. NEEDS_REVIEW.",
      "Containerized PostgreSQL + pgvector, self-hosted n8n, and Odoo 20 via Docker Compose, wiring fire-and-forget order webhooks to n8n for instant Arabic Telegram Bot alerts.",
      "Integrated Odoo 20 External JSON-2 API (POST /json/2/<model>/<method>) with Bearer API Key auth for live product catalog lookup (with automatic PostgreSQL fallback), automatic CRM Lead creation (crm.lead), and Draft Vendor Bill syncing (account.move) from the split-screen Web Dashboard.",
    ],
    challenges: [
      "Preventing LLM hallucinations when required tool parameters were missing (e.g., guessing a placeholder name) by enforcing user-message verification guardrails in backend code.",
      "Ensuring accounting accuracy on imperfect Arabic/English invoice photos by instructing the model not to fix math errors and validating every calculation deterministically in TypeScript.",
      "Adopting Odoo 20's new External JSON-2 API and matching pgvector column dimensions exactly to gemini-embedding-2 (3072 dimensions).",
    ],
    architecture:
      "Web Dashboard (Live Arabic/English Chat + Split-Screen Invoice Reviewer) ↔ TypeScript HTTP API ↔ Gemini 3.5 Flash Lite / gemini-embedding-2 ↔ PostgreSQL 16 + pgvector (products, orders, chat_messages, policy_chunks) · n8n Webhook → Telegram Bot · Odoo 20 JSON-2 API (product.template, crm.lead, res.partner, account.move).",
    architectureLayers: [
      {
        label: "Core Request Flow",
        connector: "↔",
        nodes: [
          {
            title: "Web Dashboard",
            badge: "Frontend",
            accent: "border-sky-400/50 from-sky-500/15",
            details: "Live Arabic/English Chat · Typing Indicator · Split-Screen Invoice Reviewer",
          },
          {
            title: "TypeScript HTTP API",
            badge: "Backend",
            accent: "border-indigo-400/50 from-indigo-500/15",
            details: "Tool Calling · Code Guardrails · Zod + Math Check · Retry Logic",
          },
          {
            title: "Gemini AI Engine",
            badge: "LLM & Vision",
            accent: "border-violet-400/50 from-violet-500/15",
            details: "gemini-3.5-flash-lite · Vision OCR · gemini-embedding-2 (3072-dim)",
          },
        ],
      },
      {
        label: "Connected Data, Automation & ERP (Docker Compose)",
        connector: "·",
        nodes: [
          {
            title: "PostgreSQL 16 + pgvector",
            badge: "Database & RAG",
            accent: "border-emerald-400/50 from-emerald-500/15",
            details: "products · orders · chat_messages · policy_chunks (<=> cosine)",
          },
          {
            title: "n8n → Telegram Bot",
            badge: "Automation",
            accent: "border-amber-400/50 from-amber-500/15",
            details: "POST /webhook/new-order · Instant Arabic Order Alerts",
          },
          {
            title: "Odoo 20 ERP",
            badge: "JSON-2 API",
            accent: "border-pink-400/50 from-pink-500/15",
            details: "product.template · crm.lead · res.partner · account.move (Draft Bill)",
          },
        ],
      },
    ],
  },
  {
    slug: "whatsapp-ai-hub",
    name: "WhatsApp & Telegram AI Support Hub",
    featured: true,
    featuredOrder: 3,
    category: "AI · Full-Stack · SaaS",
    status: "self-hosted",
    role: "Full-Stack & AI Engineer",
    year: "2026 – 2027",
    accentGradient: "from-[#10b981]/40 via-[#0ea5e9]/35 to-[#151030]",
    description:
      "Omnichannel AI customer support & sales hub uniting Telegram, WhatsApp Cloud API, and Web Chat with Socket.IO Live Inbox, pgvector RAG, Groq Whisper voice notes, automated orders, and analytics.",
    tags: [
      { name: "NestJS", color: "pink-text-gradient" },
      { name: "Next.js 15", color: "blue-text-gradient" },
      { name: "Socket.IO", color: "green-text-gradient" },
      { name: "pgvector", color: "orange-text-gradient" },
      { name: "Redis", color: "pink-text-gradient" },
    ],
    image: null,
    demoVideo: "/videos/whatsapp-ai-hub-demo.mp4",
    source_code_link: "https://github.com/ayman-ezzeldin/whatsapp-ai-hub",
    overview:
      "A production-style omnichannel AI support and sales platform built as a TypeScript monorepo (NestJS 10 API + Next.js 15 dashboard). It unifies Telegram Long Polling, Meta WhatsApp Cloud API webhooks, and a live Web Chat widget under one real-time inbox — combining Gemini AI with pgvector semantic RAG, Groq Whisper Arabic voice transcription, guardrailed order creation, human agent takeover, and usage/quota analytics.",
    highlights: [
      "Built a real-time Socket.IO Live Inbox (/inbox) with instant bi-directional messaging across Web, Telegram, and WhatsApp, search, channel/mode filters (All, WA, TG, WEB, Handoff), close/delete, and one-click Take Over / Resume AI human handoff.",
      "Integrated Telegram Bot Long Polling (zero-tunnel local dev with text, voice notes, and /myid admin setup) alongside a ready-to-connect Meta WhatsApp Cloud API webhook with HMAC-SHA256 signature verification and Redis SET NX EX idempotency.",
      "Implemented a JWT-protected Semantic RAG Knowledge Base manager (/knowledge) using gemini-embedding-2 (vector(3072)) in PostgreSQL 16 + pgvector powering the AI's searchKnowledgeBase tool.",
      "Engineered a guardrailed createOrder AI tool + PostgreSQL orders table + /orders manager that verifies customer name, phone, and address exist in user messages before saving, and sends instant Telegram notifications to both admin and customer on new/confirmed/cancelled orders.",
      "Added Groq Whisper (whisper-large-v3-turbo) Arabic voice note transcription with latency tracking logged to ai_usage_logs, plus an /analytics dashboard with Gemini + Groq stats and configurable daily/monthly quota progress bars.",
    ],
    challenges: [
      "Preventing circular dependency crashes and missing reflection metadata under NestJS + tsx watch (esbuild) by using explicit @Inject tokens and ModuleRef dynamic lookups.",
      "Stopping the AI from hallucinating order details or prematurely escalating conversations to human agents after Resume AI by tightening tool schemas and adding deterministic backend verification guardrails.",
      "Supporting zero-tunnel local mobile testing via Telegram Long Polling when Meta Business Portfolio creation was restricted, while keeping the WhatsApp Cloud API pipeline intact and production-ready.",
    ],
    architecture:
      "Next.js 15 Dashboard (/inbox, /orders, /knowledge, /analytics, /chat) ↔ NestJS 10 API + Socket.IO Gateway ↔ Gemini 3.5 Flash Lite / gemini-embedding-2 & Groq Whisper ↔ PostgreSQL 16 + pgvector (users, conversations, messages, knowledge_chunks, ai_usage_logs, orders) · Redis Idempotency · Telegram Long Polling & WhatsApp Cloud API.",
    architectureLayers: [
      {
        label: "Omnichannel & Live Dashboard",
        connector: "↔",
        nodes: [
          {
            title: "Channels",
            badge: "Ingress",
            accent: "border-emerald-400/50 from-emerald-500/15",
            details: "Telegram Long Polling · WhatsApp Cloud API (HMAC) · Web Chat (/chat)",
          },
          {
            title: "NestJS 10 API",
            badge: "Backend",
            accent: "border-sky-400/50 from-sky-500/15",
            details: "JWT Auth · Socket.IO Gateway · Tool Calling · Order Guardrails",
          },
          {
            title: "Next.js 15 UI",
            badge: "Dashboard",
            accent: "border-indigo-400/50 from-indigo-500/15",
            details: "/inbox (Live Handoff) · /orders · /knowledge · /analytics",
          },
        ],
      },
      {
        label: "AI Engines & Persistence (Docker Compose)",
        connector: "·",
        nodes: [
          {
            title: "Gemini & Groq AI",
            badge: "LLM & Voice",
            accent: "border-violet-400/50 from-violet-500/15",
            details: "gemini-3.5-flash-lite · gemini-embedding-2 (3072-dim) · Groq Whisper",
          },
          {
            title: "PostgreSQL 16 + pgvector",
            badge: "Database & RAG",
            accent: "border-amber-400/50 from-amber-500/15",
            details: "conversations · messages · orders · knowledge_chunks · ai_usage_logs",
          },
          {
            title: "Redis 7",
            badge: "Idempotency",
            accent: "border-pink-400/50 from-pink-500/15",
            details: "SET wa:seen:<id> NX EX 86400 · Duplicate webhook protection",
          },
        ],
      },
    ],
  },
  {
    name: "Courses Management System",
    description:
      "A small project that simulates a courses management system built with Node.js and Express, allowing admin to manage courses and students",
    tags: [
      {
        name: "Node.js",
        color: "text-green-600",
      },
      {
        name: "Express",
        color: "text-blue-600",
      },
      {
        name: "MongoDB",
        color: "text-pink-600",
      },
    ],
    image: nodeJsCourse,
    source_code_link:
      "https://github.com/ayman-ezzeldin/backend/tree/main/session%205",
  },
];

const ui_projects = [
  // Dokkan
  {
    name: "Al Dokkan UI",
    category: "UI / Figma",
    description:
      "UI design system and storefront screens for the Al Dokkan online bookstore and services marketplace.",
    tags: [
      {
        name: "Figma",
        color: "text-blue-400",
      },
    ],
    image: dokkan,
    source_demo_link:
      "https://www.figma.com/design/6wJ4zcElWQa47MGtFaMH63/My-designs?node-id=0-1",
  },
];
export {
  services,
  technologies,
  experiences,
  testimonials,
  frontend_projects,
  backend_projects,
  ui_projects,
};
