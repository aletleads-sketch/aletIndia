export const company = {
  name: "ALET India",
  tagline: "Inspired by Technology",
  email: "sales@aletindia.com",
  phone: "+91-9142379881",
  phoneHref: "tel:+919142379881",
  address:
    "326A, Phase 1, Mayur Vihar Phase I, Pocket 2, Mayur Vihar, New Delhi, Delhi, 110091",
  established: 2020,
};

/** Years of experience = this calendar year minus founding year (2020). */
export function getYearsOfExperience(now = new Date()) {
  return Math.max(1, now.getFullYear() - company.established);
}

export const hero = {
  kicker: "Inspired by Technology",
  title: "Your Trusted Technology Partner",
  lead: "We Lead",
  leadAccent: "the IT Industry",
  rotating: [
    "Mobile Apps",
    "Web Platforms",
    "Cross-platform Apps",
    "UI/UX Experiences",
    "Digital Growth",
  ],
  paragraphs: [
    "We are IT industry experts who provide hassle-free solutions for your business. Our fully responsive, dynamic, and customised web solutions help you grow faster.",
    "Enterprise-level mobility solutions that suit your business goals, built with the latest technologies to keep you one step ahead of the competition.",
  ],
};

export const coreSolutions = [
  {
    title: "Development",
    description:
      "ALET INDIA believes in discovering and developing challenging new platforms. Your industry doesn't matter — we turn your ideas into reality.",
  },
  {
    title: "Enhancement",
    description:
      "ALET INDIA evaluates and enhances your idea to keep your business free from hindrances and running smoothly.",
  },
  {
    title: "Upgrade",
    description:
      "ALET INDIA believes in upgrading its technology to adopt the latest features and tools that turn your idea into reality.",
  },
];

export const services = [
  {
    id: "mobile-apps",
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    nav: "Mobile Application Development",
    group: "Development",
    description:
      "We provide mobile applications of unmatched quality for your ideas and business needs.",
    image: "/images/services/mobile-apps.jpg",
    imageAlt: "Smartphone with mobile applications",
  },
  {
    id: "cross-platform",
    slug: "cross-platform-app-development",
    title: "Cross-platform App Development",
    nav: "Cross-platform App Development",
    group: "Development",
    description:
      "We deliver high-quality cross-platform apps that run smoothly on Android, iOS, and the web.",
    image: "/images/services/cross-platform.jpg",
    imageAlt: "App running across phone and desktop devices",
  },
  {
    id: "web-apps",
    slug: "web-application",
    title: "Web Application Development",
    nav: "Web Application Development",
    group: "Development",
    description:
      "We are experts in developing fully responsive, dynamic websites and web panels.",
    image: "/images/services/web-apps.jpg",
    imageAlt: "Web application code on a developer screen",
  },
  {
    id: "graphic-design",
    slug: "graphic-design",
    title: "Graphic Designing",
    nav: "Graphic Designing",
    group: "Designing",
    description:
      "We design rich, high-quality graphics without compromising on the needs of the user.",
    image: "/images/services/graphic-design.jpg",
    imageAlt: "Graphic design creative workspace",
  },
  {
    id: "ui-design",
    slug: "ux-ui-design",
    title: "UI Designing",
    nav: "UX/UI Designing",
    group: "Designing",
    description:
      "We are experts in designing the highest-quality user experiences and user interfaces.",
    image: "/images/services/ui-design.jpg",
    imageAlt: "UI wireframes being designed on paper",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    nav: "Digital Marketing",
    group: "Digital Marketing",
    description:
      "We drive the best engagement with your customers and clients through our digital marketing ideas.",
    image: "/images/services/digital-marketing.jpg",
    imageAlt: "Digital marketing campaign planning workspace",
    channels: [
      "Pay Per Click",
      "Social Media Marketing",
      "Search Engine Optimisation",
    ],
  },
  {
    id: "ai-data",
    slug: "ai-data-solutions",
    title: "AI & Data Solutions",
    nav: "AI & Data Solutions",
    group: "Development",
    description:
      "Make sense of your data with simple AI tools — smart chatbots, clear dashboards, and easy automation that help your team work faster.",
    image: "/images/services/ai-data.jpg",
    imageAlt: "AI and data analytics workspace",
    channels: ["AI Chatbots", "Data Dashboards", "Process Automation"],
  },
  {
    id: "salesforce",
    slug: "salesforce-solutions",
    title: "Salesforce Solutions",
    nav: "Salesforce Solutions",
    group: "Development",
    description:
      "We set up, customise, and integrate Salesforce so your sales, service, and customer data stay organised in one trusted CRM.",
    image: "/images/services/salesforce.jpg",
    imageAlt: "Salesforce CRM and business collaboration",
    channels: ["Sales Cloud", "Service Cloud", "Custom Apps"],
  },
  {
    id: "gaming",
    slug: "game-development",
    title: "Game Development",
    nav: "Game Development",
    group: "Development",
    description:
      "From casual and multiplayer games to immersive titles, we design, build, and launch games for mobile and cross-platform play.",
    image: "/images/services/gaming.jpg",
    imageAlt: "Game development and esports setup",
    channels: ["Mobile Games", "Multiplayer", "Unity / Unreal"],
  },
];

export const ideology = [
  "Analysis and Planning",
  "Designing and Development",
  "Testing and Deployment",
  "Documentation and Delivery",
];

export const about = {
  title: "About ALET India",
  paragraphs: [
    "Established in 2020, Alet India Softwares is a technology-driven software development and IT consulting company delivering innovative digital solutions to businesses across the globe. With a growing international presence spanning more than 20 countries, we help startups, emerging businesses, and enterprises transform ideas into scalable, secure, and high-performing digital products.",
    "Our expertise spans Custom Software Development, Mobile & Web Application Development, AI & Data Solutions, Salesforce Solutions, Game Development, Cloud Computing, and IT Consulting. By combining technical expertise with a business-first approach, we develop solutions that address real-world challenges, streamline operations, enhance customer experiences, and support long-term business growth.",
    "At Alet India, we embrace emerging technologies and modern engineering practices, including Generative AI, Machine Learning, Intelligent Automation, Cloud-Native Architecture, Microservices, API-First Development, DevSecOps, and CI/CD Automation. Our approach emphasizes performance, security, scalability, and maintainability, ensuring that the solutions we build are prepared for evolving business requirements and technological advancements.",
    "We specialize in building customized mobile, web, and enterprise applications using modern technologies and development frameworks such as Flutter, React Native, Kotlin, Java, React.js, Next.js, and Node.js. From product discovery and UI/UX design to development, quality assurance, deployment, and ongoing enhancement, we provide end-to-end software development services tailored to each client's business objectives.",
    "As part of our expanding capabilities, we are extending our expertise into AI-powered applications, data engineering, advanced analytics, Salesforce CRM implementation and customization, and interactive game development. These services are designed to help organizations make informed decisions, automate business processes, strengthen customer relationships, and explore new opportunities through digital innovation.",
    "Our development approach incorporates Agile methodologies, modern software architecture, automated testing, and continuous integration and delivery practices. By integrating innovation with structured project execution, we aim to deliver reliable, adaptable solutions that create measurable business value.",
    "At Alet India, we believe successful digital transformation extends beyond software development. It requires understanding business challenges, identifying opportunities, and building technology that delivers sustained value.",
    "Whether it's launching a new mobile application, modernizing an enterprise platform, implementing AI-driven solutions, optimizing Salesforce operations, or developing an engaging digital gaming experience, we work collaboratively with our clients throughout their technology journey.",
    "Since 2020, our commitment has remained the same: transforming business possibilities into meaningful digital progress through innovation, collaboration, and technology.",
  ],
  story: [
    {
      type: "title" as const,
      text: "Empowering Businesses Through Technology, Innovation & Digital Transformation",
    },
    {
      type: "p" as const,
      text: "Established in 2020, Alet India Softwares is a technology-driven software development and IT consulting company delivering innovative digital solutions to businesses across the globe. With a growing international presence spanning more than 20 countries, we help startups, emerging businesses, and enterprises transform ideas into scalable, secure, and high-performing digital products.",
    },
    {
      type: "p" as const,
      text: "Our expertise spans Custom Software Development, Mobile & Web Application Development, AI & Data Solutions, Salesforce Solutions, Game Development, Cloud Computing, and IT Consulting. By combining technical expertise with a business-first approach, we develop solutions that address real-world challenges, streamline operations, enhance customer experiences, and support long-term business growth.",
    },
    {
      type: "p" as const,
      text: "At Alet India, we embrace emerging technologies and modern engineering practices, including Generative AI, Machine Learning, Intelligent Automation, Cloud-Native Architecture, Microservices, API-First Development, DevSecOps, and CI/CD Automation. Our approach emphasizes performance, security, scalability, and maintainability, ensuring that the solutions we build are prepared for evolving business requirements and technological advancements.",
    },
    {
      type: "h3" as const,
      text: "Modern Application Development & Engineering Excellence",
    },
    {
      type: "p" as const,
      text: "We specialize in building customized mobile, web, and enterprise applications using modern technologies and development frameworks such as Flutter, React Native, Kotlin, Java, React.js, Next.js, and Node.js. From product discovery and UI/UX design to development, quality assurance, deployment, and ongoing enhancement, we provide end-to-end software development services tailored to each client's business objectives.",
    },
    {
      type: "p" as const,
      text: "As part of our expanding capabilities, we are extending our expertise into AI-powered applications, data engineering, advanced analytics, Salesforce CRM implementation and customization, and interactive game development. These services are designed to help organizations make informed decisions, automate business processes, strengthen customer relationships, and explore new opportunities through digital innovation.",
    },
    {
      type: "p" as const,
      text: "Our development approach incorporates Agile methodologies, modern software architecture, automated testing, and continuous integration and delivery practices. By integrating innovation with structured project execution, we aim to deliver reliable, adaptable solutions that create measurable business value.",
    },
    {
      type: "h3" as const,
      text: "Building Technology That Evolves With Your Business",
    },
    {
      type: "p" as const,
      text: "At Alet India, we believe successful digital transformation extends beyond software development. It requires understanding business challenges, identifying opportunities, and building technology that delivers sustained value.",
    },
    {
      type: "p" as const,
      text: "Whether it's launching a new mobile application, modernizing an enterprise platform, implementing AI-driven solutions, optimizing Salesforce operations, or developing an engaging digital gaming experience, we work collaboratively with our clients throughout their technology journey.",
    },
    {
      type: "p" as const,
      text: "Since 2020, our commitment has remained the same: transforming business possibilities into meaningful digital progress through innovation, collaboration, and technology.",
    },
    {
      type: "closing" as const,
      text: "Your Vision. Our Expertise. A Future Built Together.",
    },
  ],
};

export const stats = [
  { label: "Clients", value: 500 },
  { label: "Projects", value: 500 },
  { label: "Countries", value: 20 },
];

export const clients = [
  { name: "RK Travels", logo: "/images/clients/rk.png" },
  { name: "Tajika", logo: "/images/clients/tajika.png" },
  { name: "All Deliveries", logo: "/images/clients/deliveries.png" },
  { name: "Lenitive Pharmaceuticals", logo: "/images/clients/lenitive.png" },
  { name: "Cricket FantasyBuzz", logo: "/images/clients/cfb.png" },
  { name: "Tripbins", logo: "/images/clients/tripbins.png" },
  { name: "Porters", logo: "/images/clients/porters.png" },
  { name: "Journey Adventure", logo: "/images/clients/ja.jpg" },
];

export const showcase = [
  {
    name: "Tajika",
    src: "/images/work/tajika-1.png",
    alt: "Tajika home services app",
  },
  {
    name: "Tajika",
    src: "/images/work/tajika-2.png",
    alt: "Tajika app services screen",
  },
  {
    name: "Tajika",
    src: "/images/work/tajika-3.png",
    alt: "Tajika app booking screen",
  },
  {
    name: "All Deliveries",
    src: "/images/all-deliveries-website.png",
    alt: "All Deliveries courier and logistics website",
  },
  {
    name: "All Deliveries",
    src: "/images/all_deliveries_app1.jpeg",
    alt: "All Deliveries mobile app home",
  },
  {
    name: "All Deliveries",
    src: "/images/all_deliveries_app2.jpeg",
    alt: "All Deliveries mobile app screen",
  },
  {
    name: "Guri Houses",
    src: "/images/GURI-HOUSES.png",
    alt: "Guri Houses property detail screen",
  },
  {
    name: "Guri Houses",
    src: "/images/GURI-HOUSES-2.png",
    alt: "Guri Houses booking detail screen",
  },
  {
    name: "Quick Savaari",
    src: "/images/QUICK-SAWARI.png",
    alt: "Quick Savaari ride booking app",
  },
  {
    name: "Ramba",
    src: "/images/ROMBA-MOBILE-SHOPPING-APP.png",
    alt: "Ramba clothing shopping app",
  },
  {
    name: "Ramba",
    src: "/images/ROMBA-MOBILE-PRODUCT-DETAIL.png",
    alt: "Ramba product detail shopping screen",
  },
  {
    name: "Refult",
    src: "/images/Refult.png",
    alt: "Refult fashion shopping app",
  },
  {
    name: "Sniper Game",
    src: "/images/sniper-game.png",
    alt: "Sniper Game tactical shooter",
  },
  {
    name: "Ludo Game",
    src: "/images/LUDO-ZONE.png",
    alt: "Ludo Game multiplayer board game",
  },
  {
    name: "Cricket FantasyBuzz",
    src: "/images/cricket-fantasybuzz-1.png",
    alt: "Cricket FantasyBuzz mobile app splash",
  },
  {
    name: "Cricket FantasyBuzz",
    src: "/images/cricket-fantasybuzz-2.png",
    alt: "Cricket FantasyBuzz app menu",
  },
];

export const caseStudies = [
  {
    name: "Tajika",
    category: "Home Services App",
    summary:
      "A home services booking app that lets customers browse services, pick a slot, and book a professional in a few taps.",
    tags: ["Android", "iOS", "UI/UX"],
    color: "from-[#5b4bdb] to-[#8b5cf6]",
    logo: "/images/clients/tajika.png",
    screens: [
      "/images/work/tajika-1.png",
      "/images/work/tajika-2.png",
      "/images/work/tajika-3.png",
    ],
  },
  {
    name: "All Deliveries",
    category: "Courier & Logistics",
    summary:
      "A responsive delivery website where customers book parcel, shopping, and vehicle-hire orders, with a web panel to manage bookings and track deliveries.",
    tags: ["Website", "Web Panel", "Tracking"],
    color: "from-[#c2410c] to-[#f97316]",
    logo: "/images/clients/deliveries.png",
    screens: ["/images/all-deliveries-website.png"],
    landscape: true,
    mockup: true,
  },
  {
    name: "All Deliveries",
    category: "Courier & Logistics",
    summary:
      "An on-demand delivery app for parcel and goods delivery, shop-for-me orders, and vehicle hire with a driver, with live order tracking from pickup to drop.",
    tags: ["Android", "iOS", "Live Tracking"],
    color: "from-[#b91c1c] to-[#ef4444]",
    logo: "/images/clients/deliveries.png",
    screens: ["/images/all_deliveries_home.png", "/images/work/all-deliveries-app-menu.png"],
  },
  {
    name: "Guri Houses",
    category: "Real Estate App",
    summary:
      "Guri Houses is a sleek mobile app that makes property deals simple and transparent. With clear listings, easy booking, and direct owner communication, it delivers a modern, user-friendly experience for buyers and sellers alike.",
    tags: ["Android", "iOS", "UI/UX"],
    color: "from-[#1d4ed8] to-[#3b82f6]",
    logo: "/images/clients/guri-houses.png",
    screens: ["/images/GURI-HOUSES.png", "/images/GURI-HOUSES-2.png"],
  },
  {
    name: "Quick Savaari",
    category: "Ride Booking App",
    summary:
      "Quick Savaari is a fast, reliable ride-booking platform built for convenience. With a simple interface, transparent fare details, and easy booking options, it connects users to affordable cab services in just a few taps. Designed for clarity and trust, Quick Savaari makes everyday travel seamless and hassle-free.",
    tags: ["Android", "iOS", "Maps"],
    color: "from-[#ea580c] to-[#fbbf24]",
    logo: "/images/clients/quick-savaari.png",
    screens: [
      "/images/QUICK-SAWARI.png",
      "/images/QUICK-SAWARI-2.png",
      "/images/QUICK-SAWARI-3.png",
    ],
  },
  {
    name: "Ramba",
    category: "Fashion & Lifestyle",
    summary:
      "Ramba is a modern clothing and lifestyle shopping app built for simplicity and variety. With intuitive navigation, clear product categories, and highlighted discounts, it offers users a seamless way to browse, discover, and purchase fashion essentials. Designed to combine convenience with style, Ramba makes online shopping engaging and effortless.",
    tags: ["E-Commerce", "Android", "iOS"],
    color: "from-[#be185d] to-[#f472b6]",
    logo: "/images/clients/ramba.png",
    screens: [
      "/images/ROMBA-MOBILE-SHOPPING-APP.png",
      "/images/ROMBA-MOBILE-PRODUCT-DETAIL.png",
    ],
  },
  {
    name: "Refult",
    category: "Fashion Brand App",
    summary:
      "Refult is an online clothing brand app designed to bring fashion closer to users with a smooth, modern interface. It offers easy navigation through categories, engaging visuals, and a seamless shopping experience from browsing collections to checkout. Built for style and convenience, Refult makes discovering and purchasing fashion effortless.",
    tags: ["E-Commerce", "Android", "UI/UX"],
    color: "from-[#7c3aed] to-[#c084fc]",
    logo: "/images/clients/refult.jpg",
    screens: [
      "/images/Refult.png",
      "/images/REFULT-2.png",
      "/images/REFULT-3.png",
    ],
  },
  {
    name: "Sniper Game",
    category: "Game Development",
    summary:
      "Sniper Game is a focused first-person tactical shooter that delivers immersive long-range combat and realistic weapon mechanics. Built for precision gameplay and level testing, it features modular environments, detailed ballistics, and tools for rapid iteration to refine maps and AI behavior.",
    tags: ["Unity", "FPS", "Game Design"],
    color: "from-[#14532d] to-[#22c55e]",
    logo: "/images/sniper-game.png",
    screens: ["/images/sniper-game.png"],
    landscape: true,
  },
  {
    name: "Ludo Game",
    category: "Casual Gaming",
    summary:
      "Ludo Game is a vibrant digital adaptation of the classic board game, focused on quick multiplayer matches and competitive play. With a colorful, user-friendly interface and clear entry/prize mechanics, it makes casual and tournament-style Ludo accessible and engaging.",
    tags: ["Multiplayer", "Android", "iOS"],
    color: "from-[#b45309] to-[#f59e0b]",
    logo: "/images/clients/ludo-zone.png",
    screens: ["/images/LUDO-ZONE.png"],
  },
  {
    name: "Cricket FantasyBuzz",
    category: "Fantasy Sports App",
    summary:
      "A fantasy cricket platform where fans build teams, join contests, and follow live match scoring.",
    tags: ["Cross-platform", "Real-time", "Payments"],
    color: "from-[#0e7490] to-[#06b6d4]",
    logo: "/images/clients/cfb.png",
    screens: ["/images/cricket-fantasybuzz-1.png", "/images/cricket-fantasybuzz-2.png"],
  },
];

export const industries = [
  {
    name: "Travel & Tourism",
    image: "/images/industries/travel.jpg",
  },
  {
    name: "Healthcare & Pharma",
    image: "/images/industries/healthcare.jpg",
  },
  {
    name: "Logistics & Delivery",
    image: "/images/industries/logistics.jpg",
  },
  {
    name: "Sports & Fantasy",
    image: "/images/industries/sports.jpg",
  },
  {
    name: "Education",
    image: "/images/industries/education.jpg",
  },
  {
    name: "Home Services",
    image: "/images/industries/home.jpg",
  },
  {
    name: "E-Commerce",
    image: "/images/industries/ecommerce.jpg",
  },
  {
    name: "Health & Fitness",
    image: "/images/industries/fitness.jpg",
  },
  {
    name: "AI & Data",
    image: "/images/industries/ai.jpg",
  },
  {
    name: "Salesforce / CRM",
    image: "/images/industries/crm.jpg",
  },
  {
    name: "Gaming",
    image: "/images/industries/gaming.jpg",
  },
];

export const faqs = [
  {
    question: "What services does Alet India Softwares offer?",
    answer:
      "Alet India Softwares delivers customized technology solutions, including mobile application development, web application development, UI/UX design, software modernization, and digital transformation services. We help businesses turn innovative ideas into reliable, scalable digital products.",
  },
  {
    question: "Why should I choose Alet India Softwares?",
    answer:
      "With experience dating back to 2020, Alet India combines technical expertise, transparent communication, and a client-focused approach. We prioritize understanding your business objectives and delivering solutions that create measurable business value.",
  },
  {
    question: "How much does it cost to develop an application?",
    answer:
      "The cost depends on functionality, complexity, technology choices, integrations, and resource requirements. We evaluate your business needs and provide a customized proposal with estimated costs, timelines, and deliverables.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on the project's scope, features, integrations, and complexity. Once we understand your requirements, we share a project plan with clear milestones and an estimated delivery schedule.",
  },
  {
    question: "Can I hire dedicated developers?",
    answer:
      "For projects requiring ongoing development or specialized technical expertise, we can discuss dedicated resource arrangements based on your requirements, technology stack, and expected engagement duration.",
  },
  {
    question: "How can I track my project's progress?",
    answer:
      "We believe in maintaining transparency throughout the development lifecycle. Depending on the engagement model, clients can receive regular progress reports, milestone updates, product demonstrations, and structured communication to stay informed about project activities.",
  },
  {
    question: "Will I receive the source code and ownership?",
    answer:
      "Source code access, intellectual property rights, and ownership arrangements are defined in the project agreement. We encourage clear contractual terms so clients understand their rights and responsibilities before development begins.",
  },
  {
    question: "Do you provide post-launch maintenance and support?",
    answer:
      "Yes, post-launch support and ongoing maintenance can be included in the engagement. Depending on the agreed scope, services may cover bug fixes, performance improvements, security updates, feature enhancements, and technology upgrades.",
  },
];

export const process = [
  {
    title: "Requirements",
    description:
      "Every application is deeply analysed and evaluated to make sure it behaves as intended.",
  },
  {
    title: "Designing",
    description:
      "We design application interfaces that bring out the true value of the application.",
  },
  {
    title: "Development",
    description:
      "We implement the complete idea of the system and make the application bug-free.",
  },
  {
    title: "Testing",
    description:
      "We test every application thoroughly to deliver a bug-free product.",
  },
  {
    title: "Deliver",
    description:
      "We deliver the product on time, with a user manual, so you can get started without hindrance.",
  },
];

export const testimonials = [
  {
    quote:
      "ALET INDIA is a team of truly devoted people with the best knowledge of their respective fields. Innovative technology is one of the things Alet India values most. Fully satisfied. You guys are awesome! Thanks.",
    name: "RK Sharma",
    role: "Founder of RK Travels",
    image: "/images/people/rk.jpg",
    fit: "cover" as const,
  },
  {
    quote:
      "Alet India has supported my business at every step of its success. Very satisfied with the service.",
    name: "Aadi",
    role: "Founder of Lenitive Pharmaceuticals",
    image: "/images/people/aadi.jpg",
    fit: "cover" as const,
  },
  {
    quote:
      "I heartily appreciate the ALET INDIA team, who offer tremendous service and support. I will recommend this company to everyone.",
    name: "INSIGHT STUDIO",
    role: "Educational Service Provider Company",
    image: "/images/people/insight.png",
    fit: "contain" as const,
  },
  {
    quote:
      "Thanks to ALET INDIA for the amazing support that has taken my business to the next level. You guys are splendid, and I will recommend this company to everyone.",
    name: "Cricket FantasyBuzz",
    role: "Cricket Fantasy Company",
    image: "/images/people/cricket.png",
    fit: "contain" as const,
  },
  {
    quote:
      "Working with ALET INDIA is a pleasant experience. They understand your requirements well and propose solutions that suit you best.",
    name: "Mayank Agarwal",
    role: "CEO of Trisect RPO Group",
    image: "/images/people/mayank.png",
    fit: "contain" as const,
  },
];

/** Award badges. `href` links the badge to its review page and `rating` is shown under it. */
export type Achievement = { src: string; alt: string; href?: string; rating?: string };

export const achievements: Achievement[] = [
  {
    src: "/images/badges/app.png",
    alt: "GoodFirms top mobile app development companies",
    href: "https://www.goodfirms.co/company/alet-india",
    rating: "4.8/5 · 4 reviews on GoodFirms",
  },
  {
    src: "/images/badges/deliver.png",
    alt: "Clients say we deliver on Clutch",
    href: "https://clutch.co/profile/alet-india",
    rating: "4.8/5 · 8 reviews on Clutch",
  },
  {
    src: "/images/badges/partner.png",
    alt: "PayU certified partner",
  },
];

export const portals = [
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01dd316f0c2d0cebff",
  },
  {
    label: "PeoplePerHour",
    href: "https://www.peopleperhour.com/freelancer/alet-india-vyvwmaw",
  },
  {
    label: "Freelancer",
    href: "https://m.freelancer.com/u/ALETIndia",
  },
  {
    label: "Guru",
    href: "https://www.guru.com/freelancers/alet-india",
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Career", href: "/career" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Book a Call", href: "/book-a-call" },
  {
    label: "Brochure",
    href: "/Alet_Brochure.pdf",
  },
];
