// Service pages content. Each entry renders /services/[slug].
// Copy is written for people first, search engines second — keep the primary
// keyword in metaTitle, h1 and the first paragraph, then just talk like a human.
//
// visual: which abstract animation the hero uses
//   "browser" | "search" | "answer" | "phone" | "grid" | "neural" | "compose" | "flow"
// relatedWork: project labels from data/projects.js
// related: other service slugs to cross-link

import { designServices } from "./designServices";

// ---------------------------------------------------------------------
// SEO pricing. One source for the SEO page (plans + audit + add-ons) and
// the standalone /services/seo-audit page.
// Growth and Authority include the full audit free in month one, so the
// $1,290 standalone audit anchors Growth at $850 x 3 months = $2,550.
// Local is the cheap entry point and doesn't include the full audit.
// ---------------------------------------------------------------------
export const SEO_AUDIT = {
  price: 1290,
  turnaround: "5 business days",
  credit: 500,
  href: "/services/seo-audit",
  blurb:
    "A full, hands-on review of where your website stands on Google today, what's holding it back and exactly what to fix first. You keep the report whether we work together after or not.",
  highlights: [
    "On-page and technical audit",
    "Off-page, backlink and authority audit",
    "Local SEO and Google Business Profile review",
    "Competitor and keyword gap analysis",
    "AI search (ChatGPT, Gemini, AI Overviews) check",
    "Prioritised action plan: quick wins, 30 and 90 days",
    "45-minute walkthrough call, recorded",
  ],
  onPage: [
    { title: "Crawl & indexing", description: "Every page crawled. Broken links, redirect chains, orphan pages, canonicals, robots.txt, sitemap and what Google has (and hasn't) indexed." },
    { title: "Speed & Core Web Vitals", description: "LCP, INP and CLS on mobile and desktop, with the specific images, scripts and plugins slowing you down." },
    { title: "Titles, meta & headings", description: "Missing, duplicate or truncated titles and descriptions, heading structure and click-through opportunities." },
    { title: "Content quality", description: "Thin, duplicate and outdated pages, keyword cannibalisation and pages that should be merged, expanded or retired." },
    { title: "Keyword mapping", description: "Which page should rank for which search, the keywords you already nearly rank for and the ones you're missing entirely." },
    { title: "Internal linking & structure", description: "How authority flows through your site, URL structure, navigation and the pages that need more links pointing at them." },
    { title: "Schema & structured data", description: "LocalBusiness, Service, FAQ, Product and review markup, validated and checked for rich result eligibility." },
    { title: "Mobile, images & accessibility", description: "Mobile usability, image sizes and alt text, and the accessibility issues that also hurt rankings." },
  ],
  offPage: [
    { title: "Backlink profile", description: "Total links and referring domains, link quality, anchor text spread and any toxic or spammy links worth disavowing." },
    { title: "Domain authority", description: "Your domain authority and rating benchmarked against the competitors outranking you, and the gap you need to close." },
    { title: "Competitor link gap", description: "Sites linking to your competitors but not to you. A ready-made shortlist of link building targets." },
    { title: "Local citations & NAP", description: "Your business name, address and phone checked across Australian directories for missing or inconsistent listings." },
    { title: "Google Business Profile", description: "Categories, services, photos, posts, Q&A and reviews compared against the businesses in your local map pack." },
    { title: "Reviews & reputation", description: "Review volume, rating, velocity and response rate versus competitors, plus a simple plan to get more." },
    { title: "Brand mentions & AI visibility", description: "Where you're mentioned online, and whether ChatGPT, Gemini and Google's AI Overviews recommend you or a competitor." },
  ],
  deliverables: [
    "Detailed PDF report with scores for every area",
    "Prioritised action plan: quick wins, 30 days, 90 days",
    "Keyword opportunity list with search volumes",
    "Competitor snapshot and backlink target list",
    "45-minute walkthrough call (recorded for your team)",
    "Fixed-price quote for anything you'd like me to implement",
  ],
};

// SEO client results shown in "Proof, not promises" on the SEO pages only.
// Kept out of data/projects.js so they don't appear on the homepage.
export const SEO_PROOF = [
  {
    label: "Summit Geomatics",
    href: "https://summit-geomatics.com",
    imageUrl: "/assets/media/summit-geomatics-seo-san-antonio.jpg",
    services: "#1 on Google for land surveying in San Antonio, Texas",
    year: "SEO",
  },
  {
    label: "Prime Locate",
    href: "https://primelocate.com.au",
    imageUrl: "/assets/media/prime-locate-seo-perth.jpg",
    services: "First page on Google for utility locating in Perth",
    year: "SEO",
  },
];

export const SEO_PLANS = {
  note: "All prices AUD including GST. 3-month minimum, then month to month. Growth and Authority start with the full $1,290 SEO audit in month one, included free.",
  plans: [
    {
      name: "Local",
      slug: "local",
      blurb: "Trades, clinics and local businesses that want the map pack.",
      monthly: 500,
      specs: [
        "Technical health check in month one",
        "Up to 10 tracked keywords",
        "Google Business Profile optimisation",
        "On-page fixes, up to 5 pages a month",
        "20 directory & citation submissions",
        "Monthly plain-English report",
      ],
      extras: [
        "Technical fixes & schema",
        "Search Console & GA4 set up",
        "Review request strategy",
      ],
    },
    {
      name: "Growth",
      slug: "growth",
      blurb: "Businesses competing across Perth for bigger searches.",
      monthly: 850,
      featured: true,
      includesAudit: true,
      specs: [
        "Full $1,290 SEO audit, included free",
        "Everything in Local",
        "Up to 30 tracked keywords",
        "1 new landing page or article a month",
        "2 quality backlinks a month",
        "40 directory & citation submissions",
        "Competitor rank tracking",
      ],
      extras: [
        "Internal linking & content refresh",
        "Core Web Vitals improvements",
        "Monthly 30-minute strategy call",
      ],
    },
    {
      name: "Authority",
      slug: "authority",
      blurb: "Competitive industries and businesses going national.",
      monthly: 1750,
      includesAudit: true,
      specs: [
        "Everything in Growth",
        "Up to 60 tracked keywords",
        "2 new pages or articles a month",
        "5 quality backlinks a month",
        "Domain authority building & digital PR",
        "GEO / AI search visibility",
      ],
      extras: [
        "Backlink clean-up & disavow",
        "Fortnightly strategy calls",
        "Priority turnaround",
      ],
    },
  ],
  addOns: [
    {
      name: "Directory & citation pack",
      slug: "citations",
      price: "$390",
      unit: "one-off",
      description:
        "30 hand-submitted Australian business directories and citation sites, with your name, address and phone made consistent everywhere.",
    },
    {
      name: "Link building",
      slug: "links",
      price: "$450",
      unit: "per month",
      description:
        "4 relevant, quality backlinks a month through outreach, guest articles and local partnerships. No link farms, no PBNs, nothing that risks a penalty.",
    },
    {
      name: "Authority campaign",
      slug: "authority-campaign",
      price: "$1,200",
      unit: "per campaign",
      description:
        "A one-off digital PR push to lift your domain authority: a link-worthy asset, targeted outreach and placements on respected sites.",
    },
    {
      name: "Backlink clean-up",
      slug: "disavow",
      price: "$290",
      unit: "one-off",
      description:
        "Review every link pointing at your site, remove or disavow the toxic ones and stop old spam dragging your rankings down.",
    },
  ],
};

export const services = {
  "web-design": {
    title: "Web Design Perth",
    slug: "web-design",
    tag: "Web Design",
    showInServices: true,
    visual: "browser",
    metaTitle: "Web Designer Perth WA | Freelance Web Design, Award-Winning",
    metaDescription:
      "Custom web design in Perth by an award-winning designer and developer. Fast, beautiful, SEO-ready websites that turn visitors into enquiries. Free 30-min chat.",
    h1: "Web design in Perth that actually brings in work.",
    kicker: "Websites · Perth & Perth Hills",
    images: { square: "services/web-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "Web design in Perth that actually brings in work.",
      subheadline:
        "Beautiful, fast websites that turn curious visitors into real enquiries.",
      description:
        "I design and build custom websites for Perth businesses, startups and global brands — the same hands that have shipped work for Google, the United Nations and Wendy's. No templates, no hand-offs to a junior, no 40-page proposals.",
      cta: "Start your website",
    },
    story:
      "Most websites fail quietly. They look fine, they cost a lot, and nobody calls. I start the other way around — with the one thing you need a visitor to do — and design everything to make that feel obvious. Then I build it properly, so it loads fast, ranks well and doesn't fall over when you want to change a headline.",
    benefits: [
      {
        title: "Designed to convert",
        description:
          "Every section has a job. Clear messaging, honest proof and calls-to-action placed where people are actually ready to act.",
      },
      {
        title: "Fast on every device",
        description:
          "Mobile-first, image-optimised and built on modern frameworks, so pages load in a blink and Google rewards you for it.",
      },
      {
        title: "SEO from day one",
        description:
          "Clean semantic structure, schema markup, metadata and site speed baked in — not bolted on after launch.",
      },
      {
        title: "Yours to run",
        description:
          "A CMS you'll actually enjoy using, a walkthrough on launch day, and a direct line to me when you need a hand.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discover",
        description:
          "A relaxed chat about your business, your customers and what a win looks like. I'll do the homework on your competitors.",
      },
      {
        step: 2,
        title: "Design",
        description:
          "Structure and wireframes first, then full visual design. You see real pages, not mood boards, and we iterate together.",
      },
      {
        step: 3,
        title: "Build",
        description:
          "Hand-built in Next.js or WordPress, tested across devices, tuned for speed, accessibility and search.",
      },
      {
        step: 4,
        title: "Launch & grow",
        description:
          "Go-live, analytics, Search Console and a training session. Then optional ongoing care, SEO and improvements.",
      },
    ],
    features: [
      "Custom design",
      "Responsive build",
      "CMS integration",
      "On-page SEO",
      "Schema markup",
      "Speed optimisation",
      "Analytics & Search Console",
      "Copywriting support",
      "Hosting setup",
      "Launch training",
    ],
    pricing: { starting: "$2,500", timeline: "2–4 weeks" },
    faqs: [
      {
        q: "How much does a website cost in Perth?",
        a: "It depends on what you need — a few focused pages is a very different job to a custom web app. Smaller sites start from around $2,500. After a free chat I'll give you a fixed quote, and you can spread the cost over monthly payments if that's easier.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A typical brochure website takes 2–4 weeks from kickoff to launch. Bigger sites with custom functionality usually take 6–10 weeks. The biggest variable is usually content, so I'll help you plan that early.",
      },
      {
        q: "Do you only work with businesses in the Perth Hills?",
        a: "Not at all. I'm based in Perth and work with businesses all over Perth and WA, plus clients across Australia and overseas. Happy to meet in person if you're local.",
      },
      {
        q: "Will my website be optimised for Google?",
        a: "Yes. Every site ships with technical SEO foundations — fast load times, semantic HTML, metadata, schema markup, an XML sitemap and Google Search Console set up. Ongoing SEO campaigns are available separately.",
      },
      {
        q: "Can I update the website myself?",
        a: "Absolutely. I build on a CMS that suits you — usually WordPress or a headless CMS — and walk you through it on launch day so you can edit pages, add posts and swap images without calling anyone.",
      },
    ],
    relatedWork: ["Wendy's Hamburgers", "DUET", { label: "Cablesmiths", services: "Online store design & build" }],
    related: ["web-development", "ui-ux", "seo", "wordpress"],
  },

  // Developer intent ("web developer perth"): people who need something built
  // or fixed, not just designed. Kept out of the header so the Series of Ten
  // prints stay at ten.
  "web-development": {
    title: "Web Developer Perth",
    slug: "web-development",
    tag: "Web Development",
    showInServices: false,
    art: "rule30",
    metaTitle: "Web Developer Perth WA | Custom Websites, Web Apps & Integrations",
    metaDescription:
      "Freelance web developer in Perth building custom websites, web apps and integrations in React, Next.js, WordPress, Shopify and more. Helped build the Brisbane 2032 site.",
    h1: "A Perth web developer for the parts that need real code.",
    kicker: "React · Next.js · WordPress · Shopify · APIs",
    images: { square: "services/wordpress-developer-perth-travis-weerts.jpg" },
    hero: {
      headline: "A Perth web developer for the parts that need real code.",
      subheadline: "Custom websites, web apps and integrations, built properly the first time.",
      description:
        "I'm a web developer in Perth who also designs, so nothing gets lost between the mockup and the build. I've helped build the Brisbane 2032 Olympic website and the Wendy's Australia launch site, and I build custom sites, portals and integrations for local businesses and startups.",
      cta: "Talk about your build",
    },
    story:
      "Sometimes a template gets you 80% of the way and the last 20% is the bit that matters: a booking flow, a customer portal, a sync with your CRM, a site that's slowed to a crawl. That's where a developer earns their keep. I write clean, documented code in modern frameworks, test it on real devices, and hand it over in a way the next person can actually work with.",
    benefits: [
      { title: "Any platform, done properly", description: "Hand-built in React and Next.js, or on WordPress, Shopify, Squarespace, Wix, Webflow and Joomla, so the site does exactly what your business needs." },
      { title: "Plays nicely with your tools", description: "Bookings, payments, CRMs, inventory and email connected through proper APIs, so data flows without copy and paste." },
      { title: "Fast and stable", description: "Core Web Vitals, accessibility and security looked after from the start, then monitored after launch." },
      { title: "Designer and developer in one", description: "The person who designs it builds it, so details survive and changes don't need a three-way email chain." },
    ],
    process: [
      { step: 1, title: "Scope", description: "A free chat about what you need built, what you already have and what it has to connect to." },
      { step: 2, title: "Plan", description: "A clear technical plan and fixed quote: stack, hosting, integrations and what's in version one." },
      { step: 3, title: "Build", description: "Regular previews on a staging link so you can click around and give feedback as it takes shape." },
      { step: 4, title: "Launch & support", description: "Go-live, monitoring, documentation and ongoing fixes or features when you need them." },
    ],
    features: [
      "React & Next.js",
      "WordPress & WooCommerce",
      "Shopify",
      "Squarespace, Wix & Webflow",
      "Joomla & Drupal",
      "Headless CMS",
      "Web apps & portals",
      "API integrations",
      "Payments & bookings",
      "Performance tuning",
      "Accessibility",
      "Hosting & deployment",
      "Ongoing support",
    ],
    pricing: { starting: null, timeline: "Scoped after a free chat" },
    faqs: [
      {
        q: "What's the difference between a web designer and a web developer?",
        a: "A designer works out how the site looks and flows. A developer writes the code that makes it work. Plenty of small business sites only need light development, but custom features, integrations and web apps need a developer. I do both, so you don't have to coordinate two people.",
      },
      {
        q: "How much does a web developer cost in Perth?",
        a: "It depends on what's being built. A straightforward business website starts from around $2,500, while custom web apps and integrations are quoted after a free chat. You'll always get a fixed quote, and monthly payments are available.",
      },
      {
        q: "Can you fix or speed up my existing website?",
        a: "Yes. I regularly take over existing sites to fix bugs, improve load times, tidy up plugins or add new features, without rebuilding from scratch unless it genuinely makes sense.",
      },
      {
        q: "What platforms and technologies do you work with?",
        a: "Pretty much all the big ones. For custom builds I use React and Next.js, and React Native when you need a mobile app too. For content-managed sites I work with WordPress, WooCommerce, Shopify, Squarespace, Wix, Webflow, Joomla, Drupal and headless CMSs. I'll recommend whatever is simplest for you to run long term, not whatever is trendiest.",
      },
      {
        q: "I'm stuck on an older platform like Joomla. Can you help?",
        a: "Yes. I can maintain and fix an existing Joomla, Drupal or WordPress site, or plan a careful move to something easier to run, with redirects in place so you keep your Google rankings.",
      },
      {
        q: "Can you build a web app, not just a website?",
        a: "Yes. Customer portals, booking systems, dashboards and AI-powered tools are all web apps. I'll help you work out the leanest first version to build.",
      },
    ],
    relatedWork: ["Olympics / Brisbane 2032", "Wendy's Hamburgers", "HBF / Digital Transformation"],
    related: ["web-design", "nextjs", "react-native", "wordpress"],
  },

  brand: {
    title: "Branding Perth",
    slug: "brand",
    tag: "Brand + Design",
    showInServices: true,
    visual: "grid",
    metaTitle: "Branding Agency Perth WA | Logo & Brand Identity Design",
    metaDescription:
      "Brand identity and logo design in Perth from an award-winning designer. Strategy, naming, visual identity and packaging that make people remember you.",
    h1: "Branding in Perth for people who refuse to blend in.",
    kicker: "Brand identity · Logo · Packaging",
    images: { square: "services/branding-perth-travis-weerts.jpg" },
    hero: {
      headline: "Branding in Perth for people who refuse to blend in.",
      subheadline:
        "Distinctive identities that people notice, remember and come back to.",
      description:
        "I craft brand identities for wineries, venues, startups and founders — from naming and strategy through to logos, packaging and the little details people talk about. Work that's been recognised at Cannes, D&AD and The One Show.",
      cta: "Build your brand",
    },
    story:
      "A brand isn't your logo. It's the feeling someone gets the third time they see you. My job is to find the true, slightly unexpected thing about you, and give it a shape — a name, a mark, a colour, a voice — that's impossible to mistake for anyone else.",
    benefits: [
      {
        title: "Memorable identity",
        description:
          "A distinctive mark and visual system customers recognise instantly, on a shelf, a screen or a shirt.",
      },
      {
        title: "Clear positioning",
        description:
          "Strategy that defines who you're for, why you matter and how you sound — so every decision gets easier.",
      },
      {
        title: "Consistent everywhere",
        description:
          "Guidelines and templates that keep your website, socials, packaging and print feeling like one brand.",
      },
      {
        title: "Built to last",
        description:
          "Timeless, flexible systems that grow with you rather than needing a costly rebrand in two years.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery",
        description:
          "Workshops and research into your business, values, audience and competitors. We find what makes you different.",
      },
      {
        step: 2,
        title: "Strategy",
        description:
          "Positioning, personality, messaging and — if you need it — naming. The foundations everything is built on.",
      },
      {
        step: 3,
        title: "Identity",
        description:
          "Logo, typography, colour, imagery and graphic language, explored widely then refined into one confident direction.",
      },
      {
        step: 4,
        title: "Roll-out",
        description:
          "Brand guidelines, templates, packaging, signage and digital assets, delivered ready to use.",
      },
    ],
    features: [
      "Brand strategy",
      "Logo design",
      "Visual identity",
      "Product naming",
      "Packaging design",
      "Brand guidelines",
      "Tone of voice",
      "Marketing collateral",
      "Signage & in-store",
      "Social templates",
    ],
    pricing: { starting: "$1,200", timeline: "3–5 weeks" },
    faqs: [
      {
        q: "How much does branding cost in Perth?",
        a: "Logo and identity projects start from around $1,200, and grow with scope — naming, guidelines, packaging and so on. You'll get a fixed quote after a free chat, with the option to pay monthly.",
      },
      {
        q: "What's the difference between a logo and a brand identity?",
        a: "A logo is one mark. A brand identity is the whole system — logo, colours, typography, imagery, tone of voice and rules for using them — so everything you put out feels consistent and recognisable.",
      },
      {
        q: "Do you design wine labels and packaging?",
        a: "Yes, packaging is one of my favourite things to work on. I've designed labels and packaging for wineries and producers including Cirillo Estate, Fervor, CODA and Lume.",
      },
      {
        q: "Can you help name my business or product?",
        a: "Yes. Naming is offered as part of brand strategy — including shortlists, linguistic checks and initial availability searches for domains and trademarks.",
      },
    ],
    relatedWork: ["Cirillo 1850 Estate", "Fervor", "BOOBOOK Bottles & Bar"],
    related: ["graphic-design", "web-design", "ui-ux"],
  },

  seo: {
    title: "SEO Perth",
    slug: "seo",
    tag: "SEO",
    showInServices: true,
    visual: "search",
    metaTitle: "SEO Perth WA | Local SEO Services That Get You Found on Google",
    metaDescription:
      "SEO services in Perth and the Perth Hills. Technical SEO, local SEO, content and Google Business Profile optimisation that turns searches into phone calls.",
    h1: "SEO in Perth that turns searches into phone calls.",
    kicker: "Search engine optimisation · Local SEO",
    images: { square: "services/seo-perth-travis-weerts.jpg" },
    hero: {
      headline: "SEO in Perth that turns searches into phone calls.",
      subheadline:
        "Get found by the people already searching for exactly what you do.",
      description:
        "Honest, technical, measurable SEO for Perth businesses. I fix what's holding your site back, build pages that deserve to rank, and get your Google Business Profile working as hard as you do.",
      cta: "Get an SEO audit",
      ctaHref: "/services/seo-audit",
    },
    story:
      "Somewhere in Perth, right now, someone is typing exactly what you sell into Google. SEO is just making sure they find you — not a competitor with a worse product and a better website. No smoke, no secret sauce: solid foundations, genuinely useful content and patience.",
    benefits: [
      {
        title: "Be found locally",
        description:
          "Local SEO and Google Business Profile optimisation so you show up in the map pack for searches across Perth.",
      },
      {
        title: "Qualified traffic",
        description:
          "Target the searches that lead to enquiries, not vanity keywords that look good in a report.",
      },
      {
        title: "Technical fixes",
        description:
          "Site speed, Core Web Vitals, crawlability, schema and indexing issues sorted by someone who actually writes code.",
      },
      {
        title: "Clear reporting",
        description:
          "Plain-English monthly updates on rankings, traffic and leads. You'll always know what I did and why.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Audit",
        description:
          "A deep technical and content audit of your site, your competitors and the keywords that matter to your bottom line.",
      },
      {
        step: 2,
        title: "Strategy",
        description:
          "A prioritised roadmap — quick wins first, then the content and authority that compound over time.",
      },
      {
        step: 3,
        title: "Implement",
        description:
          "Technical fixes, on-page optimisation, new landing pages, schema, internal linking and local citations.",
      },
      {
        step: 4,
        title: "Measure & refine",
        description:
          "Track rankings, traffic and conversions monthly, and double down on what's working.",
      },
    ],
    features: [
      "Technical SEO audit",
      "Keyword research",
      "Local SEO",
      "Google Business Profile",
      "On-page optimisation",
      "Content strategy",
      "Schema markup",
      "Core Web Vitals",
      "Link building",
      "Monthly reporting",
    ],
    pricing: { starting: "$500/month", timeline: "Monthly plans or a one-time audit" },
    seoPlans: SEO_PLANS,
    proof: SEO_PROOF,
    faqs: [
      {
        q: "How much does SEO cost in Perth?",
        a: "Monthly SEO plans are $500, $850 or $1,750 a month, with a 3-month minimum, depending on how competitive your industry is and how much content and link building you need. If you just want to know where you stand, a one-time SEO audit is $1,290 and delivered in 5 business days. The Growth and Authority plans include that same audit free in month one.",
      },
      {
        q: "Can I just get a one-time SEO audit?",
        a: "Yes. The one-time SEO audit is $1,290, delivered in 5 business days, and covers on-page, technical, off-page, backlinks, local SEO and AI search. You get a detailed report, a prioritised action plan and a walkthrough call, with no ongoing commitment.",
      },
      {
        q: "Do you do link building and directory submissions?",
        a: "Yes. Growth and Authority plans include monthly backlinks and citation building. You can also add a directory & citation pack ($390), ongoing link building (from $450 a month) or a one-off authority campaign to any plan or audit.",
      },
      {
        q: "How long does SEO take to work?",
        a: "Technical fixes can show results within weeks, but meaningful ranking and traffic growth usually takes 3–6 months. SEO compounds — the work you do now keeps paying off for years.",
      },
      {
        q: "What is local SEO?",
        a: "Local SEO helps you appear for searches with local intent, like “web designer near me” or “plumber Kalamunda”. It focuses on your Google Business Profile, reviews, local citations and location-specific pages.",
      },
      {
        q: "Do you guarantee first page rankings?",
        a: "No honest SEO can guarantee rankings — Google controls that. What I do guarantee is transparent, best-practice work, clear reporting and a strategy focused on leads, not just positions.",
      },
      {
        q: "Do I also need GEO (AI search optimisation)?",
        a: "Increasingly, yes. People now ask ChatGPT, Gemini and Google's AI Overviews for recommendations. Good SEO is the foundation, and GEO builds on it so AI tools understand and cite your business too.",
      },
    ],
    // Object form overrides the project's services caption on this page
    relatedWork: [{ label: "Olympics / Brisbane 2032", services: "On-page SEO optimisation" }],
    related: ["geo", "web-design", "wordpress"],
  },

  // One-off product page, linked from the SEO plans and shareable on its
  // own (/seo-audit redirects here). Kept out of the header and the
  // "Platforms & tech" lists via group: "offer".
  "seo-audit": {
    title: "SEO Audit Perth",
    slug: "seo-audit",
    tag: "SEO Audit",
    group: "offer",
    showInServices: false,
    art: "signal",
    metaTitle: "SEO Audit Perth WA | One-Time Website SEO Audit & Report",
    metaDescription:
      "A one-time SEO audit for Perth businesses. On-page, technical, backlinks, domain authority, local SEO and AI search, delivered as a detailed report and action plan in 5 business days. $1,290 fixed.",
    h1: "A one-time SEO audit that tells you exactly what to fix.",
    kicker: "One-time audit · Fixed price · 5 business days",
    images: { square: "services/seo-perth-travis-weerts.jpg" },
    hero: {
      headline: "A one-time SEO audit that tells you exactly what to fix.",
      subheadline:
        "Find out where your website really stands on Google, and what's stopping it ranking.",
      description:
        "I go through your site page by page, then look at everything happening off it: backlinks, domain authority, directories, your Google Business Profile and the competitors beating you. You get a detailed report, a prioritised plan and a call to walk through it. One fixed price, no ongoing contract.",
      cta: "Book my SEO audit",
      ctaHref: "/contact?service=seo&plan=seo-audit",
    },
    story:
      "Most SEO problems aren't mysterious. They're a slow page here, a missing listing there, a competitor with forty more backlinks and a Google profile nobody's touched since 2019. The audit puts all of it in one place, in plain English, ranked by what will move the needle first... so you can fix it yourself, hand it to your developer or have me do it.",
    benefits: [
      {
        title: "On-page and off-page",
        description:
          "Not just a robot crawl. Your content, code and structure, plus your backlinks, authority, citations and local presence.",
      },
      {
        title: "Done by a developer",
        description:
          "I write code, so technical findings come with the actual cause and the actual fix, not a vague warning from a tool.",
      },
      {
        title: "Prioritised, not overwhelming",
        description:
          "Every issue ranked by impact and effort, so you know the five things to do this week and what can wait.",
      },
      {
        title: "Yours to keep",
        description:
          "No lock-in. Use the report with any developer or agency, or get it free as part of the Growth SEO plan.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Book & brief",
        description:
          "Book the audit and answer a short questionnaire about your business, your customers and your competitors. Read-only access to Search Console and Analytics helps if you have it.",
      },
      {
        step: 2,
        title: "On-page audit",
        description:
          "Days 1 to 2. A full crawl plus a manual review of speed, content, keywords, structure and schema.",
      },
      {
        step: 3,
        title: "Off-page audit",
        description:
          "Days 3 to 4. Backlinks, domain authority, competitor link gaps, directories, Google Business Profile, reviews and AI visibility.",
      },
      {
        step: 4,
        title: "Report & walkthrough",
        description:
          "Day 5. Your report and action plan land in your inbox, then we jump on a 45-minute call to go through it together.",
      },
    ],
    features: [
      "Technical SEO crawl",
      "Core Web Vitals",
      "On-page & content review",
      "Keyword research & mapping",
      "Schema markup check",
      "Backlink profile analysis",
      "Domain authority benchmark",
      "Competitor link gap",
      "Local citations & NAP audit",
      "Google Business Profile review",
      "AI search visibility",
      "Prioritised action plan",
    ],
    pricing: { starting: "$1,290", timeline: "One-time · 5 business days", fixed: true },
    audit: SEO_AUDIT,
    proof: SEO_PROOF,
    faqs: [
      {
        q: "How much does an SEO audit cost?",
        a: "The one-time SEO audit is a fixed $1,290 AUD including GST. That covers the full on-page and off-page audit, the written report, the action plan and a 45-minute walkthrough call.",
      },
      {
        q: "Why isn't the audit free?",
        a: "Free audits are usually an automated tool report used as a sales pitch. This is several days of hands-on work by a developer, covering things tools miss, and the report is genuinely useful whether or not you hire me afterwards.",
      },
      {
        q: "What's the difference between on-page and off-page SEO?",
        a: "On-page is everything on your website: speed, content, keywords, structure and code. Off-page is everything elsewhere that tells Google you're trustworthy: backlinks, domain authority, directory listings, your Google Business Profile and reviews. The audit covers both.",
      },
      {
        q: "What do you need from me?",
        a: "Your website address, a short questionnaire about your business and competitors, and ideally read-only access to Google Search Console and Analytics. If you don't have those set up, that's fine, it'll go in the report.",
      },
      {
        q: "Can you fix the issues you find?",
        a: "Yes. The report includes a fixed-price quote for any fixes you'd like me to handle. If you move to a monthly SEO plan within 30 days, $500 of the audit comes off your first month.",
      },
      {
        q: "Do you do link building and directory submissions too?",
        a: "Yes. After the audit you can add a directory & citation pack ($390), ongoing link building (from $450 a month) or an authority campaign to grow your domain authority. The audit tells you which of those you actually need.",
      },
    ],
    relatedWork: [{ label: "Olympics / Brisbane 2032", services: "On-page SEO optimisation" }],
    related: ["seo", "geo", "web-design"],
  },

  geo: {
    title: "GEO — AI Search Optimisation Perth",
    slug: "geo",
    tag: "GEO / AI Search",
    showInServices: true,
    visual: "answer",
    metaTitle:
      "GEO Perth WA | AI Search Optimisation for ChatGPT & Google",
    metaDescription:
      "Get recommended by ChatGPT, Gemini, Perplexity and Google AI Overviews. Generative Engine Optimisation (GEO) for Perth businesses from a designer who builds with AI.",
    h1: "Get recommended by ChatGPT, not just found on Google.",
    kicker: "Generative Engine Optimisation · AI search",
    images: { square: "services/geo-ai-search-perth-travis-weerts.jpg" },
    hero: {
      headline: "Get recommended by ChatGPT, not just found on Google.",
      subheadline:
        "Generative Engine Optimisation for the way people search now.",
      description:
        "More and more customers skip the search results and just ask an AI. GEO makes sure ChatGPT, Gemini, Perplexity and Google's AI Overviews understand what you do, trust you, and name you in the answer.",
      cta: "Check your AI visibility",
    },
    story:
      "Ask an AI “who's the best ___ in Perth?” and it'll give you three names. That's the new front page — and it's tiny. I've been building with AI models since before it was cool, so I know what they read, what they trust and why they pick one business over another. GEO is how you become one of those three names.",
    benefits: [
      {
        title: "Show up in AI answers",
        description:
          "Structure your site and content so large language models can read, understand and confidently cite you.",
      },
      {
        title: "Become the trusted source",
        description:
          "Build the entity signals, mentions and authoritative content that AI tools use to decide who to recommend.",
      },
      {
        title: "Future-proof your SEO",
        description:
          "GEO and SEO reinforce each other — the same work lifts your Google rankings and your AI visibility.",
      },
      {
        title: "Measure what AI says",
        description:
          "Regular prompt testing across ChatGPT, Gemini, Perplexity and Claude to track how you're being described.",
      },
    ],
    process: [
      {
        step: 1,
        title: "AI visibility audit",
        description:
          "I test dozens of real customer prompts across the major AI tools to see if, and how, you're mentioned today.",
      },
      {
        step: 2,
        title: "Entity & content plan",
        description:
          "Define the facts, topics and questions AI needs to associate with you, and find the gaps competitors fill.",
      },
      {
        step: 3,
        title: "Implement",
        description:
          "Structured data, FAQ and answer-ready content, llms.txt, profile consistency and authority-building mentions.",
      },
      {
        step: 4,
        title: "Track & iterate",
        description:
          "Monthly prompt tracking and reporting so you can see your share of AI answers grow over time.",
      },
    ],
    features: [
      "AI visibility audit",
      "Prompt tracking",
      "Entity optimisation",
      "Structured data",
      "Answer-ready content",
      "FAQ strategy",
      "llms.txt setup",
      "Brand mention building",
      "Google AI Overviews",
      "Monthly reporting",
    ],
    pricing: { starting: "$500/month", timeline: "Ongoing · audit in 1 week" },
    faqs: [
      {
        q: "What is GEO (Generative Engine Optimisation)?",
        a: "GEO is the practice of optimising your website and online presence so AI tools like ChatGPT, Gemini, Perplexity and Google's AI Overviews understand your business and recommend it in their answers.",
      },
      {
        q: "How is GEO different from SEO?",
        a: "SEO helps you rank in a list of links. GEO helps you get named inside an AI-written answer. They overlap heavily — GEO puts extra weight on clear facts, structured data, answer-style content and being mentioned by sources AI trusts.",
      },
      {
        q: "Can you guarantee ChatGPT will recommend my business?",
        a: "No one can guarantee what an AI model says. What I can do is measurably improve how clearly and how often AI tools describe and cite your business, and report on it every month.",
      },
      {
        q: "Do I need GEO if I'm a local Perth business?",
        a: "Yes — local recommendations are one of the most common things people ask AI. If a competitor is the business ChatGPT names for your suburb and service, that's leads you never see.",
      },
    ],
    relatedWork: ["Melbourne Airport Activation", "IOOKI Labs"],
    related: ["seo", "ai-development", "web-design"],
  },

  "app-design": {
    title: "App Design Perth",
    slug: "app-design",
    tag: "App Design",
    showInServices: true,
    visual: "phone",
    metaTitle: "App Design Perth WA | iOS & Android UI/UX Design",
    metaDescription:
      "Mobile app design in Perth by a designer featured by Apple. Research-led iOS and Android UI/UX, prototypes and design systems people love to use.",
    h1: "App design in Perth, from a designer featured by Apple.",
    kicker: "iOS · Android · Product design",
    images: { square: "services/app-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "App design in Perth, from a designer featured by Apple.",
      subheadline:
        "Mobile apps that feel obvious, delightful and worth opening twice.",
      description:
        "I design iOS and Android apps for startups and brands — from the first napkin sketch to App Store-ready screens. My work has been featured by Apple and one recent app hit #5 in Shopping on the Australian App Store.",
      cta: "Design your app",
    },
    story:
      "Great apps feel like they read your mind. That doesn't happen by accident — it comes from watching real people get confused, then quietly removing everything that confused them. I design apps that respect people's time, look beautiful doing it, and are actually buildable.",
    benefits: [
      {
        title: "People-first design",
        description:
          "Research, journeys and usability testing so the app solves real problems the way people expect.",
      },
      {
        title: "Native feel",
        description:
          "Designs that follow iOS and Android conventions where it matters and break them only when it delights.",
      },
      {
        title: "Clickable prototypes",
        description:
          "Test the whole experience on your phone before a single line of production code is written.",
      },
      {
        title: "Dev-ready systems",
        description:
          "A tidy Figma design system and specs that make development faster, cheaper and more consistent.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Research",
        description:
          "Understand your users, competitors and goals. Define the core jobs your app has to nail.",
      },
      {
        step: 2,
        title: "Flows & wireframes",
        description:
          "Map the journeys and lay out every screen in low fidelity, so we get the bones right fast.",
      },
      {
        step: 3,
        title: "Visual design",
        description:
          "Bring it to life with typography, colour, motion and a reusable component system.",
      },
      {
        step: 4,
        title: "Prototype & test",
        description:
          "Interactive prototypes tested with real people, refined, and handed over ready to build.",
      },
    ],
    features: [
      "User research",
      "User journeys",
      "Wireframes",
      "iOS & Android UI",
      "Interactive prototypes",
      "Design systems",
      "Motion design",
      "Usability testing",
      "App Store assets",
      "Developer handover",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      {
        q: "How much does app design cost?",
        a: "Every app is different, so I don't publish a one-size price. We start with a free consult to understand what's involved, then I'll send a fixed quote — and you can pay it off monthly rather than all up front.",
      },
      {
        q: "Can you also build the app?",
        a: "Yes. I design and develop, so you can take the design straight into build with the same person — no lost-in-translation hand-off. See my app development service.",
      },
      {
        q: "Do you design for both iOS and Android?",
        a: "Yes. I design to each platform's guidelines where it matters, while keeping a single consistent brand and component system across both.",
      },
      {
        q: "What do I get at the end of an app design project?",
        a: "Final screens, an interactive prototype, a Figma design system with components and styles, and everything a developer needs to build it accurately.",
      },
    ],
    relatedWork: ["Hunter Markets", "Smilebooth", "Mystic"],
    related: ["app-development", "ui-ux", "brand"],
  },

  "app-development": {
    title: "App Development Perth",
    slug: "app-development",
    tag: "App Development",
    showInServices: true,
    visual: "flow",
    metaTitle: "App Development Perth WA | iOS & Android App Developer",
    metaDescription:
      "iOS and Android app development in Perth. Cross-platform apps built fast and properly, from MVP to App Store launch, by a designer-developer featured by Apple.",
    h1: "App development in Perth, from idea to App Store.",
    kicker: "iOS · Android · React Native",
    images: { square: "services/app-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "App development in Perth, from idea to App Store.",
      subheadline: "Cross-platform apps built fast, built properly, built to grow.",
      description:
        "I build iOS and Android apps for founders and brands — marketplaces, AI-powered tools, activations and everything in between. One recent indie launch, Hunter Markets, reached #5 in Shopping on the Australian App Store.",
      cta: "Build your app",
    },
    story:
      "You don't need a 20-person agency to launch a great app. You need someone who can design it, build it, and tell you honestly what to leave out of version one. I work in small, fast loops so you're holding a real app on your phone in weeks, not quarters.",
    benefits: [
      {
        title: "One codebase, two stores",
        description:
          "Cross-platform development for iOS and Android that saves time and budget without feeling generic.",
      },
      {
        title: "MVP in weeks",
        description:
          "Lean scoping and fast iteration get your idea in front of real users quickly, then improve from data.",
      },
      {
        title: "Built to scale",
        description:
          "Solid architecture, cloud backends, payments, auth and analytics set up right from the start.",
      },
      {
        title: "Launch handled",
        description:
          "App Store and Google Play submission, review wrangling and post-launch support all taken care of.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Plan",
        description:
          "Scope the MVP, choose the right stack and map the architecture so there are no surprises later.",
      },
      {
        step: 2,
        title: "Build",
        description:
          "Weekly builds on your phone via TestFlight, so you see progress and steer as we go.",
      },
      {
        step: 3,
        title: "Test",
        description:
          "Device testing, performance tuning and QA to make sure it's fast, stable and secure.",
      },
      {
        step: 4,
        title: "Launch & support",
        description:
          "Store submission, launch, monitoring and an ongoing roadmap for updates and new features.",
      },
    ],
    features: [
      "iOS development",
      "Android development",
      "React Native / Expo",
      "Backend & APIs",
      "Payments & subscriptions",
      "Authentication",
      "Push notifications",
      "AI integrations",
      "App Store submission",
      "Ongoing support",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      {
        q: "How much does it cost to build an app in Perth?",
        a: "Honestly, it depends on the app — a focused MVP and a full marketplace are very different builds. We start with a free consult, I scope it properly and send a fixed quote, and you can spread payments monthly. I'll also tell you what to leave out of version one to keep it lean.",
      },
      {
        q: "How long does it take to build an app?",
        a: "A lean MVP can be on the App Store in 6–12 weeks. More complex apps take 3–6 months. Weekly test builds mean you're never waiting in the dark.",
      },
      {
        q: "Native or cross-platform?",
        a: "For most startups and businesses, cross-platform (React Native) is the smart choice — one codebase, both stores, near-native performance. I'll recommend native only when your app genuinely needs it.",
      },
      {
        q: "Do you sign an NDA?",
        a: "Of course. Happy to sign an NDA before we discuss your idea in detail.",
      },
    ],
    relatedWork: ["Hunter Markets", "OZZ FM", "Melbourne Airport Activation"],
    related: ["react-native", "android-app-development", "ios-app-development", "app-design"],
  },

  "ai-development": {
    title: "AI Development Perth",
    slug: "ai-development",
    tag: "AI Development",
    showInServices: true,
    visual: "neural",
    metaTitle: "AI Development Perth WA | Custom AI Apps, Agents & Automation",
    metaDescription:
      "Custom AI development in Perth. AI agents, chatbots, automation and generative AI experiences from a Top 5 Australian AI startup founder. Practical AI that ships.",
    h1: "AI development in Perth that's useful, not just clever.",
    kicker: "AI agents · Automation · Generative AI",
    images: { square: "services/ai-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "AI development in Perth that's useful, not just clever.",
      subheadline:
        "Practical AI products, agents and automations that save time and wow people.",
      description:
        "I've been building with AI for years — from a Top 5 Australian AI startup to conversational AI at Melbourne Airport and generative photobooths at the Australian Open. I help businesses find where AI genuinely helps, then build it.",
      cta: "Explore AI for your business",
    },
    story:
      "Everyone's being told they need AI. Most people actually need one boring, painful task to disappear — or one moment that makes customers say “how did it know that?” I'll help you find which, skip the hype, and build something that works in the real world, not just in a demo.",
    benefits: [
      {
        title: "Automate the boring",
        description:
          "AI agents and workflows that handle repetitive admin, triage, data entry and reporting.",
      },
      {
        title: "Smarter customer experiences",
        description:
          "Chat and voice assistants trained on your business, available 24/7, sounding like you.",
      },
      {
        title: "Generative experiences",
        description:
          "Memorable AI-powered activations, art and content tools that get people talking.",
      },
      {
        title: "Grounded & safe",
        description:
          "Thoughtful prompt design, evaluation and guardrails so outputs are accurate and on-brand.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Opportunity mapping",
        description:
          "Find the use cases with the biggest payoff and lowest risk. Sometimes the answer is “don't use AI here”.",
      },
      {
        step: 2,
        title: "Prototype",
        description:
          "A working proof-of-concept in days, using your real data, so you can feel the value before investing.",
      },
      {
        step: 3,
        title: "Build",
        description:
          "Production-ready integration with your systems, plus evaluation, monitoring and guardrails.",
      },
      {
        step: 4,
        title: "Launch & improve",
        description:
          "Roll out, train your team, measure results and keep improving as models get better.",
      },
    ],
    features: [
      "AI strategy",
      "AI agents",
      "Chatbots & voice AI",
      "Workflow automation",
      "LLM integration",
      "RAG / knowledge bases",
      "Computer vision",
      "Generative AI experiences",
      "Prompt engineering",
      "Evaluation & guardrails",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      {
        q: "What kind of AI can you build for my business?",
        a: "Common projects include customer service chatbots trained on your content, internal AI agents that automate admin and reporting, AI features inside apps and websites, and generative AI experiences for marketing and events.",
      },
      {
        q: "How much does AI development cost?",
        a: "It depends on the problem. Often the best start is a small proof-of-concept, so you can see the value before investing more. After a free consult I'll send a fixed quote, with monthly payment options available.",
      },
      {
        q: "Is my data safe?",
        a: "Yes. I use enterprise-grade APIs that don't train on your data, follow least-privilege access, and can deploy within your own cloud environment when required.",
      },
      {
        q: "Which AI models do you work with?",
        a: "I work across the leading models — Claude, GPT, Gemini and open-source options — and choose based on accuracy, cost, speed and privacy requirements for your project.",
      },
    ],
    relatedWork: [
      "Melbourne Airport Activation",
      "Wilson / Australian Open AI Photobooth",
      "Paint with your mind",
    ],
    related: ["app-development", "geo", "ui-ux"],
  },

  "ui-ux": {
    title: "UI/UX Design Perth",
    slug: "ui-ux",
    tag: "UI/UX Design",
    showInServices: true,
    visual: "compose",
    metaTitle: "UI/UX Design Perth WA | User Experience & Interface Designer",
    metaDescription:
      "UI/UX design in Perth for websites, apps and digital products. Research, wireframes, prototypes and interfaces for brands like HBF, the UN and Wendy's.",
    h1: "UI/UX design in Perth that makes complicated feel simple.",
    kicker: "User experience · Interface design",
    images: { square: "services/ui-ux-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "UI/UX design in Perth that makes complicated feel simple.",
      subheadline:
        "Interfaces people understand instantly and enjoy coming back to.",
      description:
        "I've spent nearly two decades designing digital experiences for HBF, the United Nations, Wendy's, VML and dozens of startups. Good UX is invisible — people just get where they're going and feel good about it.",
      cta: "Improve your experience",
    },
    story:
      "Every confusing button costs you something — a sale, a sign-up, a little bit of trust. UX is the craft of noticing those moments and smoothing them out. UI is making the result feel considered and beautiful. I do both, so nothing gets lost between the thinking and the pixels.",
    benefits: [
      {
        title: "Higher conversions",
        description:
          "Clearer journeys and fewer obstacles turn more visitors into customers and more users into regulars.",
      },
      {
        title: "Cheaper to build",
        description:
          "Testing ideas in prototypes catches expensive mistakes before development starts.",
      },
      {
        title: "Accessible to everyone",
        description:
          "Inclusive, WCAG-minded design that works for more people and protects your brand.",
      },
      {
        title: "Consistent at scale",
        description:
          "Design systems that keep products coherent as teams and features grow.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Research",
        description:
          "Interviews, analytics and heuristic reviews to understand what people need and where they struggle.",
      },
      {
        step: 2,
        title: "Architecture",
        description:
          "Information architecture, user flows and wireframes that make the structure obvious.",
      },
      {
        step: 3,
        title: "Interface",
        description:
          "High-fidelity UI, interaction design and motion that bring clarity and personality.",
      },
      {
        step: 4,
        title: "Test & refine",
        description:
          "Prototype testing with real users, then iterate until the experience feels effortless.",
      },
    ],
    features: [
      "UX audits",
      "User research",
      "Information architecture",
      "User flows",
      "Wireframes",
      "UI design",
      "Interactive prototypes",
      "Design systems",
      "Accessibility review",
      "Usability testing",
    ],
    pricing: { starting: "$1,000", timeline: "2–6 weeks" },
    faqs: [
      {
        q: "What's the difference between UI and UX design?",
        a: "UX (user experience) is how something works — the structure, flows and ease of use. UI (user interface) is how it looks and feels — layout, typography, colour and interaction. Great products need both.",
      },
      {
        q: "Can you audit my existing website or app?",
        a: "Yes. A UX audit reviews your product against usability best practice and your analytics, then delivers a prioritised list of improvements you can act on straight away.",
      },
      {
        q: "Do you work with in-house development teams?",
        a: "All the time. I deliver Figma files, design systems and specs your developers can build from, and stay involved during build to answer questions.",
      },
      {
        q: "What tools do you use?",
        a: "Primarily Figma for design and prototyping, plus code prototypes when interactions need to be felt to be judged.",
      },
    ],
    relatedWork: [
      "HBF / Digital Transformation",
      "United Nations / Don't Choose Extinction",
      "Space Collective",
    ],
    related: ["web-design", "app-design", "brand"],
  },

  "graphic-design": {
    title: "Graphic Design Perth",
    slug: "graphic-design",
    tag: "Graphic Design",
    showInServices: true,
    visual: "grid",
    metaTitle: "Graphic Design Perth Hills | Print, Poster & Marketing Design",
    metaDescription:
      "Graphic design in Perth and the Perth Hills. Posters, print, packaging, social and marketing design that's bold, beautiful and on-brand. Fast turnaround.",
    h1: "Graphic design in Perth with a bit of nerve.",
    kicker: "Print · Posters · Marketing design",
    images: { square: "services/graphic-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "Graphic design in Perth with a bit of nerve.",
      subheadline:
        "Posters, print, packaging and campaigns that stop people mid-scroll.",
      description:
        "From festival posters to product launches, I design graphics that look great, say one thing clearly and feel unmistakably yours. Clients include Darlington Arts Festival, Incubus' Make Yourself Foundation and local businesses across Perth.",
      cta: "Start a design project",
    },
    story:
      "Good graphic design does one job: it gets noticed, then gets understood. I like work with a bit of personality — confident type, unexpected colour, a clear idea — but always in service of your message and your brand, not my portfolio.",
    benefits: [
      {
        title: "Stands out",
        description:
          "Bold, considered design that earns attention on walls, shelves and feeds.",
      },
      {
        title: "Says it clearly",
        description:
          "Hierarchy and copy that communicate in seconds, not paragraphs.",
      },
      {
        title: "On brand",
        description:
          "Everything consistent with your identity, so each piece builds recognition.",
      },
      {
        title: "Print-ready",
        description:
          "Files prepared properly for print and digital, with printer liaison if you need it.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Brief",
        description:
          "Understand the goal, the audience, the format and the deadline.",
      },
      {
        step: 2,
        title: "Concepts",
        description:
          "A few distinct creative directions to react to — no endless rounds of tiny tweaks.",
      },
      {
        step: 3,
        title: "Refine",
        description:
          "Develop the chosen direction into polished, final artwork.",
      },
      {
        step: 4,
        title: "Deliver",
        description:
          "Print-ready and digital files in every size you need, plus printer coordination.",
      },
    ],
    features: [
      "Poster design",
      "Print design",
      "Packaging",
      "Social media graphics",
      "Event branding",
      "Brochures & flyers",
      "Signage",
      "Illustration",
      "Presentation design",
      "Print management",
    ],
    pricing: { starting: "$300", timeline: "1–2 weeks" },
    faqs: [
      {
        q: "How much does graphic design cost in Perth?",
        a: "Single pieces like a poster or flyer start from around $300. Campaigns and multi-piece projects are quoted on scope — and I'm happy to work to a budget.",
      },
      {
        q: "Can you organise printing?",
        a: "Yes. I work with trusted Perth printers and can manage the whole process, from paper stock to delivery.",
      },
      {
        q: "Do you offer ongoing design support?",
        a: "Yes — monthly design retainers are available for businesses that need regular social, marketing and print work.",
      },
    ],
    relatedWork: [
      "Darlington Arts Festival",
      "Incubus / Make yourself Foundation",
      "CODA",
    ],
    related: [
      "packaging-design",
      "wine-label-design",
      "poster-design",
      "brochure-design",
      "menu-design",
      "signage-design",
      "social-media-design",
      "illustration",
      "presentation-design",
      "business-card-design",
      "report-design",
      "freelance-graphic-designer",
      "brand",
    ],
  },

  wordpress: {
    title: "WordPress Developer Perth",
    slug: "wordpress",
    tag: "WordPress",
    showInServices: true,
    visual: "browser",
    metaTitle: "WordPress Developer Perth WA | Custom WordPress Websites",
    metaDescription:
      "Custom WordPress development in Perth. Fast, secure, easy-to-edit WordPress and WooCommerce websites built from scratch — no bloated themes.",
    h1: "WordPress development in Perth, minus the bloat.",
    kicker: "Custom themes · WooCommerce · Care plans",
    images: { square: "services/wordpress-developer-perth-travis-weerts.jpg" },
    hero: {
      headline: "WordPress development in Perth, minus the bloat.",
      subheadline:
        "Custom WordPress sites that are fast, secure and a joy to edit.",
      description:
        "I build custom WordPress and WooCommerce websites from scratch — no page-builder soup, no 40 plugins, no mystery. Just a fast, secure site you can update yourself in minutes.",
      cta: "Start your WordPress site",
    },
    story:
      "WordPress gets a bad rap because most WordPress sites are built badly — a heavy theme, a pile of plugins and a prayer. Built properly, it's brilliant: flexible, affordable and easy for your team to run. That's the version I build.",
    benefits: [
      {
        title: "Easy to edit",
        description:
          "Custom blocks designed around your content, so updating pages is simple and nothing breaks.",
      },
      {
        title: "Fast & lean",
        description:
          "Hand-coded themes without bloat, so pages load quickly and score well on Core Web Vitals.",
      },
      {
        title: "Secure",
        description:
          "Hardened setup, minimal plugins, automatic backups and updates to keep you safe.",
      },
      {
        title: "Room to grow",
        description:
          "WooCommerce, memberships, bookings and integrations whenever you're ready.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Requirements",
        description:
          "Understand your content, features, integrations and who'll be editing the site.",
      },
      {
        step: 2,
        title: "Design & build",
        description:
          "Custom design, then a hand-built theme with tailored editing blocks.",
      },
      {
        step: 3,
        title: "Migrate",
        description:
          "Move your existing content, redirects and SEO value across without losing rankings.",
      },
      {
        step: 4,
        title: "Train & launch",
        description:
          "Launch, a training session for your team and optional ongoing care plans.",
      },
    ],
    features: [
      "Custom themes",
      "Gutenberg blocks",
      "WooCommerce",
      "Site migration",
      "SEO redirects",
      "Speed optimisation",
      "Security hardening",
      "Backups",
      "Care plans",
      "Team training",
    ],
    pricing: { starting: "$2,500", timeline: "2–4 weeks" },
    faqs: [
      {
        q: "How much does a WordPress website cost?",
        a: "Custom WordPress websites start from around $2,500 for a small site. Larger sites and WooCommerce stores are quoted on scope after a free chat, with monthly payment options.",
      },
      {
        q: "Can you fix or speed up my existing WordPress site?",
        a: "Yes. I offer WordPress performance and security tune-ups, plugin clean-ups and theme fixes for existing sites.",
      },
      {
        q: "Will I lose my Google rankings if we rebuild?",
        a: "Not if it's done properly. I map and redirect every important URL, carry over metadata and monitor Search Console after launch to protect your rankings.",
      },
      {
        q: "Do you offer WordPress maintenance?",
        a: "Yes — care plans include updates, backups, uptime monitoring, security and a bank of time for small changes each month.",
      },
      {
        q: "Do you host WordPress sites too?",
        a: "Yes. WordPress hosting on Australian servers with cPanel, daily backups, staging and free migration starts at $49 a month. See the WordPress hosting page for plans.",
      },
    ],
    relatedWork: ["The Raveonettes", "DUET", "Space Collective"],
    related: ["wordpress-hosting", "web-design", "woocommerce", "seo"],
  },

  // ---------------------------------------------------------------------
  // Platform pages: real pages for search, listed on /services and in the
  // footer, but kept out of the header dropdown (showInServices: false).
  // ---------------------------------------------------------------------

  // Hosting is a product, not a project, so it carries `hosting` plans
  // (monthly + annual) that ServicePage renders as a pricing table.
  // Priced against AU hosts in Oct 2026: VentraIP WordPress renews at
  // ~$18.50/mo, Perth Web Hosting $25-49/mo ex GST, managed hosting from
  // Perth agencies starts around $50/mo.
  "wordpress-hosting": {
    title: "WordPress Hosting Perth",
    slug: "wordpress-hosting",
    tag: "WordPress Hosting",
    group: "platform",
    showInServices: false,
    art: "layers",
    metaTitle: "WordPress Hosting Perth WA | Fast, Managed, Australian Servers",
    metaDescription:
      "Fast WordPress hosting for Perth businesses. Australian servers, cPanel, free SSL, daily backups, staging and real local support. Plans from $49/month or save with annual billing.",
    h1: "WordPress hosting in Perth, looked after by a human.",
    kicker: "cPanel · Australian servers · Daily backups",
    images: { square: "services/wordpress-developer-perth-travis-weerts.jpg" },
    hero: {
      headline: "WordPress hosting in Perth, looked after by a human.",
      subheadline:
        "Fast, secure WordPress hosting on Australian servers, with someone local who actually picks up.",
      description:
        "Every plan comes with cPanel, one-click WordPress, the latest PHP, free SSL, email and daily backups. No intro price that doubles at renewal, no ticket queue overseas. Just quick hosting and a Perth developer who knows WordPress inside out.",
      cta: "Move my site across",
    },
    story:
      "Cheap hosting is cheap until something breaks. Then you're stuck in a chat queue while your site's down and your plugins are fighting each other. I host WordPress sites on fast Australian servers, keep them backed up and patched, and when you need help you're talking to the same person who can fix the code.",
    benefits: [
      {
        title: "Quick in Australia",
        description:
          "NVMe storage, LiteSpeed caching and Australian data centres, so pages load fast for your Perth and east coast customers.",
      },
      {
        title: "Everything a WordPress person wants",
        description:
          "cPanel, SSH, WP-CLI, Git, staging, PHP version switching, phpMyAdmin and Let's Encrypt SSL. All the knobs, none of the upsells.",
      },
      {
        title: "Backed up and locked down",
        description:
          "Daily off-site backups, malware scanning, a web application firewall and automatic security patches.",
      },
      {
        title: "Free migration",
        description:
          "I'll move your existing WordPress site, email and DNS across for free, with no downtime and no lost rankings.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Pick a plan",
        description:
          "Choose monthly or annual. Not sure which plan fits? Send me your current site and I'll tell you honestly.",
      },
      {
        step: 2,
        title: "Free migration",
        description:
          "I copy your site, database and email across, test it on a temporary link and check everything works.",
      },
      {
        step: 3,
        title: "Switch over",
        description:
          "DNS gets pointed at the new server at a quiet time, SSL goes live and your site keeps running the whole way through.",
      },
      {
        step: 4,
        title: "Looked after",
        description:
          "Backups, updates and monitoring run in the background. If something looks off, I usually know before you do.",
      },
    ],
    features: [
      "cPanel control panel",
      "One-click WordPress install",
      "PHP 8.2, 8.3 & 8.4 (switchable)",
      "MariaDB / MySQL databases",
      "phpMyAdmin",
      "Free SSL certificates",
      "NVMe SSD storage",
      "LiteSpeed web server & cache",
      "Free CDN (Cloudflare)",
      "Daily off-site backups",
      "One-click staging sites",
      "SSH, WP-CLI & Git access",
      "SFTP & file manager",
      "Business email accounts",
      "Malware scanning & firewall",
      "Automatic WordPress core updates",
      "WooCommerce ready",
      "99.9% uptime monitoring",
      "Australian data centres",
      "Free site migration",
      "Local Perth support",
    ],
    pricing: { starting: "$49/mo", timeline: "Monthly or annual" },
    hosting: {
      // Annual = 10 x monthly, i.e. two months free.
      note: "All prices AUD including GST. Same price when you renew. Cancel monthly plans any time.",
      plans: [
        {
          name: "Starter",
          blurb: "One small business site or portfolio.",
          monthly: 49,
          annual: 490,
          specs: [
            "1 WordPress site",
            "10 GB NVMe storage",
            "Unmetered bandwidth",
            "5 email accounts",
            "Free SSL",
            "Daily backups, kept 14 days",
          ],
          extras: [
            "cPanel & one-click WordPress",
            "PHP 8.x, SSH & WP-CLI",
            "Malware scanning",
            "Free migration",
          ],
        },
        {
          name: "Business",
          blurb: "Busy sites, small shops and growing teams.",
          monthly: 89,
          annual: 890,
          featured: true,
          specs: [
            "Up to 5 WordPress sites",
            "40 GB NVMe storage",
            "Unmetered bandwidth",
            "Unlimited email accounts",
            "Free SSL",
            "Daily backups, kept 30 days",
          ],
          extras: [
            "Everything in Starter",
            "One-click staging",
            "Cloudflare CDN set up",
            "Plugin & theme updates handled",
            "Uptime monitoring",
          ],
        },
        {
          name: "Managed",
          blurb: "WooCommerce and sites that can't go down.",
          monthly: 149,
          annual: 1490,
          specs: [
            "Up to 10 WordPress sites",
            "100 GB NVMe storage",
            "Unmetered bandwidth",
            "Unlimited email accounts",
            "Free SSL",
            "Hourly backups, kept 30 days",
          ],
          extras: [
            "Everything in Business",
            "WooCommerce tuned",
            "Monthly speed & security check",
            "30 min of small edits each month",
            "Priority same-day support",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "How much does WordPress hosting cost in Perth?",
        a: "Plans start at $49 a month, or $490 a year if you pay annually (two months free). Business is $89 a month and Managed is $149 a month. All prices include GST, and unlike most big hosts they don't jump up at renewal.",
      },
      {
        q: "Do I get cPanel?",
        a: "Yes. Every plan includes full cPanel, so you can manage files, databases, email, DNS, SSL and PHP settings yourself, or leave it all to me.",
      },
      {
        q: "Which PHP versions do you support?",
        a: "PHP 8.2, 8.3 and 8.4, switchable per site from cPanel. Older versions can be enabled temporarily while we update an old theme or plugin.",
      },
      {
        q: "Where are the servers?",
        a: "In Australian data centres, so your site is quick for Australian visitors and your data stays onshore. A Cloudflare CDN sits in front for visitors overseas.",
      },
      {
        q: "Can you move my existing WordPress site?",
        a: "Yes, for free on every plan. I migrate the site, database, email and DNS, test everything on a temporary link first and switch over without downtime.",
      },
      {
        q: "What's the difference between monthly and annual billing?",
        a: "Same plan, same features. Monthly can be cancelled any time. Annual is paid up front and works out to two months free.",
      },
      {
        q: "Is email included?",
        a: "Yes. Starter includes 5 business email accounts and Business and Managed include unlimited accounts on your own domain, with webmail and IMAP for your phone and laptop. Microsoft 365 or Google Workspace can be set up instead if you prefer.",
      },
      {
        q: "Do I need the Managed plan?",
        a: "Only if your site makes you money every hour, like a WooCommerce store, or you'd rather never think about updates. Most brochure sites are perfectly happy on Starter or Business.",
      },
    ],
    relatedWork: ["The Raveonettes", "DUET", "Space Collective"],
    related: ["wordpress", "woocommerce", "web-design", "seo"],
  },

  "react-native": {
    title: "React Native Developer Perth",
    slug: "react-native",
    tag: "React Native",
    group: "platform",
    showInServices: false,
    art: "touch",
    metaTitle: "React Native Developer Perth | Android & iOS App Development",
    metaDescription:
      "React Native developer in Perth building Android and iOS apps from one codebase. Cross-platform app development, Google Play and App Store launch, Expo and APIs.",
    h1: "React Native development in Perth for Android and iOS apps.",
    kicker: "React Native · Expo · Android · iOS",
    images: { square: "services/app-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "React Native development in Perth for Android and iOS apps.",
      subheadline: "One codebase, both app stores, and an app that still feels native.",
      description:
        "I'm a React Native developer in Perth building cross-platform apps for Android and iOS. Hunter Markets, a marketplace app I co-designed and built with the Hunter Markets and Dilate teams, launched on both platforms from one codebase and reached #5 in Shopping on the Australian App Store.",
      cta: "Build your app",
    },
    story:
      "Most businesses don't need two separate apps built by two separate teams. React Native lets one codebase run on Android phones and iPhones, so you launch on Google Play and the App Store at the same time, for a lot less than building twice. The trick is making it feel at home on each platform: Android back gestures, material touches, iOS conventions and fast scrolling on cheaper Android devices, not just the latest iPhone.",
    benefits: [
      { title: "Android and iOS together", description: "One React Native codebase ships to Google Play and the App Store, so no one on Android gets a second-class app." },
      { title: "Less to build, less to maintain", description: "Shared code means lower build costs, faster updates and one set of bugs to fix instead of two." },
      { title: "Native where it counts", description: "Camera, maps, payments, push notifications and native modules when an app needs to go beyond the basics." },
      { title: "Tested on real devices", description: "Checked on a range of Android phones and iPhones, including older and budget devices your customers actually use." },
    ],
    process: [
      { step: 1, title: "Scope", description: "Work out the leanest version one, the features that matter and which platforms to launch on first." },
      { step: 2, title: "Design", description: "App screens designed for Android and iOS conventions, with a clickable prototype to test early." },
      { step: 3, title: "Build", description: "React Native and Expo development with test builds on your phone every week, on both Android and iOS." },
      { step: 4, title: "Launch", description: "Google Play and App Store submission, review wrangling, analytics and ongoing updates." },
    ],
    features: [
      "React Native",
      "Expo",
      "Android app development",
      "iOS app development",
      "Google Play submission",
      "App Store submission",
      "Push notifications",
      "Payments & subscriptions",
      "APIs & backends",
      "Over-the-air updates",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      { q: "What is React Native?", a: "React Native is a framework from Meta for building mobile apps with one codebase that runs on both Android and iOS. Apps from companies like Shopify, Discord and Microsoft use it, and it's a smart choice for most startups and businesses." },
      { q: "Can you build an Android app?", a: "Yes. I build Android apps with React Native, usually alongside an iOS version from the same code. If you only need Android for now, we can launch on Google Play first and add iOS later without starting again." },
      { q: "Is React Native as good as a native app?", a: "For most apps, users can't tell the difference. React Native renders real native components, and native modules handle anything platform-specific. I'll tell you honestly if your app is one of the rare cases that needs fully native code." },
      { q: "How much does a React Native app cost in Perth?", a: "It depends on the features, but building once for Android and iOS is much cheaper than building two native apps. After a free consult I'll scope it and send a fixed quote, with monthly payments available." },
      { q: "Can you take over or update an existing React Native app?", a: "Yes. I can upgrade old React Native versions, fix crashes, move an app to Expo or add new features to an app another developer started." },
      { q: "Do you also build the website?", a: "Yes. React Native and React share a lot, so I often build the app and its website or web dashboard together, with a consistent design across both." },
    ],
    relatedWork: ["Hunter Markets", "OZZ FM", "Mystic"],
    related: ["android-app-development", "ios-app-development", "app-development", "web-development"],
  },

  "android-app-development": {
    title: "Android App Developer Perth",
    slug: "android-app-development",
    tag: "Android Apps",
    showInServices: false,
    art: "rule30",
    metaTitle: "Android App Development Perth | Android App Developer WA",
    metaDescription:
      "Android app developer in Perth building apps for Google Play. Android app design and development, Play Store launch and updates, with iOS from the same codebase if you need it.",
    h1: "Android app development in Perth, built for Google Play.",
    kicker: "Android · Google Play · Kotlin · React Native",
    images: { square: "services/app-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "Android app development in Perth, built for Google Play.",
      subheadline: "Android apps that feel right on every phone, not just the flagship ones.",
      description:
        "I design and build Android apps for Perth businesses and startups, from first idea to Google Play. Hunter Markets, a marketplace app I co-designed and built with the Hunter Markets and Dilate teams, launched on Android and iOS together.",
      cta: "Build your Android app",
    },
    story:
      "Android runs on thousands of different phones, from the newest Pixel and Samsung down to the budget handset a lot of your customers actually own. A good Android app has to feel fast and familiar on all of them: the back gesture works, notifications behave, and nothing breaks on a smaller screen. I design and test for that range, then handle the Google Play side so launch day is smooth.",
    benefits: [
      { title: "Made for real Android phones", description: "Tested across screen sizes, Android versions and cheaper devices, not just the latest flagship." },
      { title: "Feels like Android", description: "Back navigation, Material design patterns and Android notification behaviour handled properly." },
      { title: "Google Play handled", description: "Developer account setup, store listing, screenshots, testing tracks and review, all taken care of." },
      { title: "iOS when you're ready", description: "Built cross-platform where it makes sense, so adding an iPhone version later doesn't mean starting again." },
    ],
    process: [
      { step: 1, title: "Scope", description: "Who the app is for, the leanest version one and whether to launch Android first or both platforms together." },
      { step: 2, title: "Design", description: "Screens designed around Android conventions, with a clickable prototype to test early." },
      { step: 3, title: "Build", description: "Development with test builds on your Android phone through Google Play's internal testing." },
      { step: 4, title: "Launch", description: "Google Play submission, launch, crash monitoring and ongoing updates." },
    ],
    features: [
      "Android app design",
      "Android app development",
      "React Native",
      "Kotlin & native modules",
      "Google Play listing",
      "Internal & beta testing",
      "Push notifications",
      "In-app payments",
      "APIs & backends",
      "Updates & support",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      { q: "How much does an Android app cost in Perth?", a: "It depends on what the app needs to do. A focused first version costs far less than a full platform. After a free consult I'll scope it and send a fixed quote, and monthly payments are available." },
      { q: "Should I build for Android or iPhone first?", a: "It depends on your customers. Android has a big share of phones in Australia and most of the world, while iPhone users tend to spend more in apps. Building cross-platform usually means you don't have to choose." },
      { q: "Native Android or React Native?", a: "For most business apps, React Native gives you Android and iOS from one codebase with a native feel. I'll use native Kotlin modules for anything that needs deeper access to the phone, and tell you honestly if your app needs to be fully native." },
      { q: "Can you publish my app on Google Play?", a: "Yes. I set up the store listing, testing tracks and release process, handle Google's review and stick around for updates after launch." },
      { q: "Can you fix or update an existing Android app?", a: "Yes. I can update apps to meet Google Play's latest requirements, fix crashes and performance issues, or add new features to an app someone else built." },
    ],
    relatedWork: ["Hunter Markets"],
    related: ["react-native", "ios-app-development", "app-design", "app-development"],
  },

  "ios-app-development": {
    title: "iOS App Developer Perth",
    slug: "ios-app-development",
    tag: "iOS Apps",
    showInServices: false,
    art: "touch",
    metaTitle: "iOS App Developer Perth | iPhone App Development WA",
    metaDescription:
      "iOS app developer in Perth with work featured by Apple. iPhone and iPad app design and development, TestFlight, App Store submission and launch, with Android from the same code.",
    h1: "iPhone app development in Perth, from someone Apple has featured.",
    kicker: "iOS · iPhone · iPad · App Store",
    images: { square: "services/app-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "iPhone app development in Perth, from someone Apple has featured.",
      subheadline: "iOS apps with the polish people expect from an iPhone.",
      description:
        "I design and build iPhone and iPad apps for Perth businesses and founders. MYSTIC*, a photo app I conceived, designed and launched, was featured by Apple across App Stores worldwide, and Hunter Markets reached #5 in Shopping on the Australian App Store.",
      cta: "Build your iPhone app",
    },
    story:
      "iPhone users notice details. The way a screen slides in, how a button feels, whether the app respects Dark Mode and Dynamic Type. Those details are a big part of what gets an app good reviews, and sometimes noticed by Apple. I design and build with Apple's Human Interface Guidelines in mind, ship test builds to your phone through TestFlight, and handle App Store review so launch doesn't stall.",
    benefits: [
      { title: "Apple-level polish", description: "Interfaces that follow Apple's guidelines and feel at home on iPhone and iPad." },
      { title: "On your phone every week", description: "TestFlight builds so you can try the real app as it grows, not just look at screenshots." },
      { title: "App Store review handled", description: "Listing, screenshots, privacy details and review wrangling taken care of, so launch day isn't a guessing game." },
      { title: "Android too, if you want it", description: "Cross-platform builds mean an Android version can share most of the same code." },
    ],
    process: [
      { step: 1, title: "Scope", description: "The problem the app solves, who it's for and the leanest version one worth launching." },
      { step: 2, title: "Design", description: "iOS screens and a clickable prototype you can try on your iPhone before any code." },
      { step: 3, title: "Build", description: "Development with weekly TestFlight builds, tested on a range of iPhones and iPads." },
      { step: 4, title: "Launch", description: "App Store submission, review, launch and ongoing updates as iOS changes." },
    ],
    features: [
      "iPhone app design",
      "iOS app development",
      "iPad apps",
      "React Native & Swift",
      "TestFlight builds",
      "App Store submission",
      "Sign in with Apple",
      "In-app purchases",
      "Push notifications",
      "Updates & support",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      { q: "How much does an iPhone app cost in Perth?", a: "It depends on the features. A lean first version is very different to a full marketplace. After a free consult I'll scope it properly and send a fixed quote, with monthly payment options." },
      { q: "How do I get my app featured by Apple?", a: "There's no guaranteed way, but Apple looks for apps that are well designed, genuinely useful and take advantage of what iPhone does well. My app MYSTIC* was featured worldwide, and I bring that same attention to detail to every iOS project." },
      { q: "Can you get my app through App Store review?", a: "Yes. I prepare the listing, privacy details and review notes, and handle any back-and-forth with Apple so your launch doesn't get stuck." },
      { q: "Do I need an Apple developer account?", a: "Yes, it should be in your business's name so you own the app. I'll walk you through setting it up, which costs about US$99 a year." },
      { q: "Can you build for Android at the same time?", a: "Yes. Using React Native, most of the code is shared, so you can launch on the App Store and Google Play together." },
    ],
    relatedWork: ["Mystic", "Hunter Markets", "OZZ FM"],
    related: ["react-native", "android-app-development", "app-design", "app-development"],
  },

  "freelance-app-developer": {
    title: "Freelance App Developer Perth",
    slug: "freelance-app-developer",
    tag: "Freelance App Developer",
    showInServices: false,
    art: "touch",
    metaTitle: "Freelance App Developer Perth | iOS & Android, Direct to You",
    metaDescription:
      "Freelance app developer in Perth who designs and builds iOS and Android apps end to end. Featured by Apple. Work directly with the developer, fixed quotes and monthly payments.",
    h1: "A freelance app developer in Perth who designs it and builds it.",
    kicker: "Freelance · iOS · Android · React Native",
    images: { square: "services/app-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "A freelance app developer in Perth who designs it and builds it.",
      subheadline: "Agency-quality apps, with one person you can actually call.",
      description:
        "I'm a freelance app developer in Perth who designs and builds iPhone and Android apps from first sketch to App Store. My app MYSTIC* was featured by Apple worldwide, and the Hunter Markets app reached #5 in Shopping on the Australian App Store. You work with me directly, the whole way through.",
      cta: "Talk about your app",
    },
    story:
      "Most app projects go wrong in the gaps: between the strategist and the designer, the designer and the developer, the developer and the person who has to keep it running. As a freelancer I cover all of it, so the decisions you make in week one still make sense at launch. You get a fixed quote, regular builds on your own phone and one person who knows every screen of your app.",
    benefits: [
      { title: "Designer and developer in one", description: "The person who designs your screens writes the code, so nothing gets lost in a hand-off." },
      { title: "Direct contact", description: "No account managers or project coordinators. You message me, I answer." },
      { title: "Lean on purpose", description: "No agency overheads, so more of your budget goes into the app itself." },
      { title: "Agencies welcome", description: "Happy to build white-label for Perth agencies, like the Hunter Markets app I built with Dilate." },
    ],
    process: [
      { step: 1, title: "Free chat", description: "Your idea, who it's for and what the smallest useful version looks like." },
      { step: 2, title: "Fixed quote", description: "Scope, timeline and price agreed up front, with monthly payment options." },
      { step: 3, title: "Design & build", description: "A clickable prototype first, then weekly test builds on your phone." },
      { step: 4, title: "Launch & support", description: "App Store and Google Play submission, then updates as your users ask for more." },
    ],
    features: [
      "iOS app development",
      "Android app development",
      "React Native",
      "App design & prototyping",
      "MVPs for startups",
      "White-label agency builds",
      "Backend & admin dashboards",
      "Payments & subscriptions",
      "App Store & Google Play launch",
      "Ongoing updates & support",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      { q: "How much does a freelance app developer cost in Perth?", a: "Usually less than an agency for the same app, because you're not paying for account managers and office overheads. Every app is different, so after a free chat I send a fixed quote, and you can pay it off monthly." },
      { q: "Can one freelancer really build a whole app?", a: "For most business apps and startup MVPs, yes. I design, build and launch apps end to end, and bring in trusted specialists if a project needs extra hands, so you still have one point of contact." },
      { q: "Do you build for iPhone and Android?", a: "Yes. I usually build with React Native, which gives you an iPhone app and an Android app from one codebase, and use native code where the app needs it." },
      { q: "Who owns the app and the code?", a: "You do. The App Store and Google Play accounts are set up in your business's name, and you get the full source code at the end." },
      { q: "Do you work with Perth agencies?", a: "Yes. I build apps under agency brands and alongside in-house teams. Hunter Markets was built in collaboration with Dilate." },
      { q: "Are you only in the Perth Hills?", a: "No. I'm based in the Perth Hills and work with businesses across Perth, from the CBD to Joondalup and Rockingham, and remotely Australia wide. Happy to meet in person around Perth." },
    ],
    relatedWork: ["Hunter Markets", "Mystic", "OZZ FM"],
    related: ["app-development", "ios-app-development", "android-app-development", "react-native"],
  },

  nextjs: {
    title: "Next.js Developer Perth",
    slug: "nextjs",
    tag: "Next.js",
    group: "platform",
    showInServices: false,
    art: "structure",
    metaTitle: "Next.js Developer Perth | React & Headless Website Development",
    metaDescription:
      "Next.js developer in Perth building fast React websites and web apps with headless CMSs. Helped build the Brisbane 2032 Olympic site in Next.js. Free chat.",
    h1: "Next.js development in Perth for fast, modern websites.",
    kicker: "Next.js · React · Headless CMS · Vercel",
    images: { square: "services/web-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "Next.js development in Perth for fast, modern websites.",
      subheadline: "React websites and web apps that load fast and rank well.",
      description:
        "I'm a Next.js developer in Perth. I helped build the Brisbane 2032 Olympic and Paralympic Games website in Next.js as part of the VML team, and this site is built with it too. I use it for business websites, headless CMS builds and web apps that need to be quick.",
      cta: "Talk Next.js",
    },
    story:
      "Next.js is the framework a lot of the web's fastest sites run on. Pages can be pre-built so they load instantly, search engines see real content, and it scales from a five-page site to a full web app without changing tools. Paired with a headless CMS, your team still gets an easy editor while the front end stays fast and fully custom.",
    benefits: [
      { title: "Seriously fast", description: "Static and server rendering, image optimisation and edge hosting for great Core Web Vitals." },
      { title: "Built for search", description: "Real HTML for Google and AI search, structured data and metadata handled per page." },
      { title: "Easy to edit", description: "A headless CMS like Sanity, Contentful or WordPress so your team can update content safely." },
      { title: "Room to grow", description: "Add logins, dashboards, payments or AI features later on the same codebase." },
    ],
    process: [
      { step: 1, title: "Plan", description: "Content, integrations and whether static, server or hybrid rendering fits best." },
      { step: 2, title: "Design", description: "Custom design in Figma, shaped into a reusable component system." },
      { step: 3, title: "Build", description: "Next.js and React development with preview links for every change." },
      { step: 4, title: "Launch", description: "Deployment on Vercel or your preferred host, analytics and ongoing support." },
    ],
    features: [
      "Next.js",
      "React",
      "TypeScript",
      "Headless CMS",
      "Tailwind CSS",
      "Static & server rendering",
      "API integrations",
      "Vercel hosting",
      "Technical SEO",
      "Migrations",
    ],
    pricing: { starting: null, timeline: "Scoped after a free chat" },
    faqs: [
      { q: "What is Next.js?", a: "Next.js is a React framework for building websites and web apps. It's known for speed and SEO because pages can be pre-rendered, and it's used by companies of every size." },
      { q: "Is Next.js good for a small business website?", a: "It can be, especially if speed, custom design or future features matter. For a simple site you'll edit a lot yourself, WordPress or Squarespace may be simpler, and I'll tell you honestly which suits you." },
      { q: "Can I edit a Next.js website myself?", a: "Yes. I connect it to a headless CMS so you can edit pages, posts and images in a friendly editor without touching code." },
      { q: "Can you move my WordPress site to Next.js?", a: "Yes. I can keep WordPress as the editor and build a faster Next.js front end, or move everything across, with redirects so you keep your Google rankings." },
      { q: "Where is a Next.js site hosted?", a: "Usually on Vercel, which is built by the team behind Next.js, but Netlify, AWS and other hosts work too." },
    ],
    relatedWork: ["Olympics / Brisbane 2032"],
    related: ["web-development", "web-design", "seo", "ai-development"],
  },

  joomla: {
    title: "Joomla Developer Perth",
    slug: "joomla",
    tag: "Joomla",
    group: "platform",
    showInServices: false,
    art: "layers",
    metaTitle: "Joomla Developer Perth | Joomla Support, Upgrades & Migrations",
    metaDescription:
      "Joomla developer in Perth for fixes, security updates, Joomla 3 to 5 upgrades, redesigns and migrations to WordPress or other platforms. Fixed quotes, free first chat.",
    h1: "Joomla development and support in Perth.",
    kicker: "Joomla · Upgrades · Fixes · Migrations",
    images: { square: "services/wordpress-developer-perth-travis-weerts.jpg" },
    hero: {
      headline: "Joomla development and support in Perth.",
      subheadline: "Keep your Joomla site running, or move on from it safely.",
      description:
        "Plenty of Perth businesses still run on Joomla, and the developer who built it has long since moved on. I help keep those sites secure and working, upgrade them to the latest Joomla, or plan a clean move to a platform that's easier to run.",
      cta: "Get Joomla help",
    },
    story:
      "Older Joomla sites tend to become a worry: out-of-date versions, extensions that no longer get updates, and a nagging feeling something will break. You don't always need to start again. Sometimes the right answer is a careful upgrade and a tidy-up. Sometimes it's time to move. I'll look at what you have and give you a straight answer either way.",
    benefits: [
      { title: "Security first", description: "Core and extension updates, backups and hardening so your site isn't an easy target." },
      { title: "Upgrades without drama", description: "Joomla 3 and 4 sites upgraded to Joomla 5, with extensions and templates checked along the way." },
      { title: "Fixes and changes", description: "Broken pages, forms, templates and extensions sorted, plus new content and features." },
      { title: "A way out if you want one", description: "Migrations to WordPress or another platform, with redirects so you keep your Google rankings." },
    ],
    process: [
      { step: 1, title: "Health check", description: "A look at your Joomla version, extensions, hosting and backups." },
      { step: 2, title: "Recommendation", description: "Fix, upgrade or migrate, with a fixed quote for whichever makes sense." },
      { step: 3, title: "Do the work", description: "Changes made on a staging copy first, so your live site keeps running." },
      { step: 4, title: "Look after it", description: "Ongoing updates and support if you'd like someone keeping an eye on it." },
    ],
    features: [
      "Joomla support",
      "Security updates",
      "Joomla 5 upgrades",
      "Extension fixes",
      "Template changes",
      "Backups & hardening",
      "Speed improvements",
      "Redesigns",
      "Migration to WordPress",
      "SEO redirects",
    ],
    pricing: { starting: null, timeline: "Quoted after a quick look" },
    faqs: [
      { q: "My Joomla developer has disappeared. Can you take over?", a: "Yes. With your hosting and admin access I can review the site, get it backed up and secure, and take over updates and changes." },
      { q: "Should I upgrade Joomla or move to another platform?", a: "If your site works well and mostly needs updating, an upgrade is often the cheaper option. If it's hard to edit or relies on abandoned extensions, moving to WordPress or another platform can save money long term. I'll give you an honest recommendation." },
      { q: "Is an old Joomla site a security risk?", a: "It can be. Old Joomla versions and extensions stop receiving security fixes, which makes them a common target. Getting it updated or migrated is worth doing sooner rather than later." },
      { q: "Will I lose my Google rankings if I move off Joomla?", a: "Not if it's done carefully. I map old URLs to new ones with redirects and carry across titles and content so search engines follow the move." },
    ],
    relatedWork: [],
    related: ["web-development", "wordpress", "drupal", "seo"],
  },

  drupal: {
    title: "Drupal Developer Perth",
    slug: "drupal",
    tag: "Drupal",
    group: "platform",
    showInServices: false,
    art: "layers",
    metaTitle: "Drupal Developer Perth | Drupal Support, Upgrades & Migrations",
    metaDescription:
      "Drupal developer in Perth for support, Drupal 7 migrations, upgrades to the latest Drupal, theming and integrations. Fixed quotes and a free first chat.",
    h1: "Drupal development and support in Perth.",
    kicker: "Drupal · Drupal 7 migrations · Theming",
    images: { square: "services/wordpress-developer-perth-travis-weerts.jpg" },
    hero: {
      headline: "Drupal development and support in Perth.",
      subheadline: "Support, upgrades and migrations for Drupal sites of every age.",
      description:
        "Drupal powers a lot of government, university, association and enterprise websites. I help Perth organisations keep Drupal sites secure and up to date, move off Drupal 7, and improve the design and editing experience.",
      cta: "Get Drupal help",
    },
    story:
      "Drupal is powerful, but upgrades between major versions are real projects, and Drupal 7 has reached end of life. If you're still on it, or your site has grown hard to manage, you need someone who'll look at the content, modules and integrations and plan a sensible path forward, whether that's the latest Drupal or a different platform altogether.",
    benefits: [
      { title: "Off Drupal 7", description: "A planned migration to the latest Drupal or another platform, content and URLs intact." },
      { title: "Kept secure", description: "Core and module updates, backups and monitoring so the site stays supported." },
      { title: "Better to edit", description: "Cleaner content types, editor-friendly layouts and less training needed for your team." },
      { title: "Modern front end", description: "Theme refreshes, accessibility improvements or a headless Next.js front end when speed matters." },
    ],
    process: [
      { step: 1, title: "Audit", description: "Drupal version, modules, custom code, content model and integrations." },
      { step: 2, title: "Plan", description: "Upgrade, rebuild or migrate, with a fixed quote and a clear timeline." },
      { step: 3, title: "Build", description: "Work done on staging with your team reviewing as we go." },
      { step: 4, title: "Launch & support", description: "Careful go-live with redirects, then ongoing updates and support." },
    ],
    features: [
      "Drupal support",
      "Drupal 7 migrations",
      "Drupal 10 & 11 upgrades",
      "Module updates",
      "Theming",
      "Accessibility",
      "Integrations",
      "Headless Drupal",
      "Migration to WordPress",
      "SEO redirects",
    ],
    pricing: { starting: null, timeline: "Quoted after an audit" },
    faqs: [
      { q: "We're still on Drupal 7. What should we do?", a: "Drupal 7 no longer receives official security support, so it's time to plan a move. That might be the latest Drupal, or a simpler platform if you don't need everything Drupal offers. I'll help you weigh it up." },
      { q: "Is upgrading Drupal a big job?", a: "Moving between minor versions of modern Drupal is usually straightforward. Jumping from Drupal 7 is closer to a rebuild, because the content and modules need to be migrated. An audit tells us exactly what's involved." },
      { q: "Can you take over support of our Drupal site?", a: "Yes. I can review the codebase, set up proper backups and staging, and handle updates and changes from there." },
      { q: "Should we stay on Drupal?", a: "If you have complex content, lots of editors or strict permission needs, Drupal is a strong choice. If not, WordPress or another platform may be cheaper to run. I'll give you an honest recommendation." },
    ],
    relatedWork: [],
    related: ["web-development", "nextjs", "joomla", "wordpress"],
  },

  shopify: {
    title: "Shopify Developer Perth",
    slug: "shopify",
    tag: "Shopify",
    group: "platform",
    showInServices: false,
    art: "structure",
    metaTitle: "Shopify Developer Perth WA | Custom Shopify Stores & Themes",
    metaDescription:
      "Shopify developer in Perth building custom stores, themes and apps that sell. Store setup, theme design, migrations and speed fixes from an award-winning designer.",
    h1: "Shopify development in Perth for stores that actually sell.",
    kicker: "Shopify · Online stores · Themes",
    images: { square: "services/web-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "Shopify development in Perth for stores that actually sell.",
      subheadline: "Custom Shopify stores that look like your brand, not a template.",
      description:
        "I design and build Shopify stores for Perth brands and makers, from first launch to full custom themes. Clean product pages, a checkout that converts, and a store you can run yourself.",
      cta: "Start your store",
    },
    story:
      "Most Shopify stores look the same because they start from the same theme and stop there. Yours should feel like walking into your shop. I design around your products and your customers, then build it properly so it's fast, easy to manage and ready to grow.",
    benefits: [
      { title: "Built to convert", description: "Product pages, collections and checkout flows designed around how people actually buy." },
      { title: "Unmistakably yours", description: "Custom theme design so your store feels like your brand, not everyone else's." },
      { title: "Fast and findable", description: "Lean code, optimised images and solid SEO foundations so customers can find you and stay." },
      { title: "Easy to run", description: "Set up so you can add products, run sales and edit pages without calling anyone." },
    ],
    process: [
      { step: 1, title: "Plan", description: "Products, customers, shipping, payments and the apps you actually need." },
      { step: 2, title: "Design", description: "Store layout and custom theme design, shaped around your products." },
      { step: 3, title: "Build", description: "Theme development, product import, integrations and testing across devices." },
      { step: 4, title: "Launch", description: "Go live, analytics, training and ongoing support as you grow." },
    ],
    features: ["Store setup", "Custom theme design", "Theme development", "Product import", "Payments & shipping", "App integrations", "Store migration", "Speed optimisation", "Shopify SEO", "Training"],
    pricing: { starting: "$2,500", timeline: "2–5 weeks" },
    faqs: [
      { q: "How much does a Shopify store cost in Perth?", a: "Store setups start from around $2,500, and custom theme builds are quoted on scope after a free chat. Monthly payment options are available." },
      { q: "Can you move my store to Shopify from another platform?", a: "Yes. I migrate products, customers, orders and SEO redirects from WooCommerce, Squarespace, Wix and others, so you keep your rankings." },
      { q: "Can you customise my existing Shopify theme?", a: "Absolutely. I can refine an existing theme, fix speed issues or build custom sections without starting from scratch." },
      { q: "Do you build custom Shopify apps?", a: "For specific needs, yes. Often an existing app does the job, so I'll recommend the simplest option first." },
    ],
    relatedWork: [{ label: "Cablesmiths", services: "Shopify store design & build" }, "Hunter Markets", "BOOBOOK Bottles & Bar"],
    related: ["web-design", "woocommerce", "amazon-storefront", "seo"],
  },

  "amazon-storefront": {
    title: "Amazon Storefront Developer",
    slug: "amazon-storefront",
    tag: "Amazon Storefront",
    group: "platform",
    showInServices: false,
    art: "structure",
    metaTitle: "Amazon Storefront Developer Perth | Amazon Brand Store Design",
    metaDescription:
      "Amazon storefront developer and designer in Perth. Custom Amazon Brand Stores, A+ Content and listing images that make your brand look as good on Amazon as it does on your own site.",
    h1: "An Amazon storefront developer who makes your brand look like a brand.",
    kicker: "Amazon Brand Store · A+ Content · Ecommerce",
    images: { square: "services/web-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "An Amazon storefront developer who makes your brand look like a brand.",
      subheadline: "Branded Amazon storefronts that feel like your own shop, not a search results page.",
      description:
        "I design and build Amazon Brand Stores for Australian brands... the custom storefront, the pages behind it and the A+ Content on every product. Same eye for detail as the online stores I build, like the Cablesmiths store I designed and built with Dilate.",
      cta: "Talk about your storefront",
    },
    story:
      "Most Amazon storefronts are a logo and a grid of products, so shoppers bounce back to search and buy from whoever is cheapest. A proper branded storefront tells people who you are, groups your range the way customers actually shop and keeps them browsing your products instead of a competitor's. I plan it like a website, design it like a campaign and build it inside Amazon's Store Builder so you can keep it up to date.",
    benefits: [
      { title: "Looks like your brand", description: "Custom tiles, imagery and layouts so your Amazon storefront matches your website and packaging." },
      { title: "Built to keep shoppers", description: "Clear categories, hero products and cross-links so people browse your range instead of clicking away." },
      { title: "A+ Content to match", description: "Product detail pages with branded A+ modules, comparison charts and lifestyle images that answer questions before they're asked." },
      { title: "One person for web and Amazon", description: "I also build Shopify and custom online stores, so your website and your Amazon storefront feel like one brand." },
    ],
    process: [
      { step: 1, title: "Plan", description: "Your range, your best sellers and how customers search for what you sell." },
      { step: 2, title: "Design", description: "Storefront structure, page layouts, tiles and imagery designed around your products." },
      { step: 3, title: "Build", description: "Built in Amazon's Store Builder, tested on desktop and the Amazon app, then submitted for approval." },
      { step: 4, title: "Launch & refine", description: "Go live, check the Store Insights and keep improving pages as your range grows." },
    ],
    features: [
      "Amazon Brand Store design",
      "Store Builder setup",
      "Multi-page storefronts",
      "A+ Content",
      "Premium A+ Content",
      "Listing & lifestyle images",
      "Brand Story modules",
      "Seasonal & promo pages",
      "Store Insights review",
      "Shopify & website to match",
    ],
    pricing: { starting: null, timeline: "Scoped after a free consult" },
    faqs: [
      { q: "What is an Amazon storefront?", a: "An Amazon storefront (Amazon calls it a Brand Store) is your own branded, multi-page shop inside Amazon, with its own URL. It lets you show your full range, tell your brand story and keep shoppers on your products instead of a competitor's." },
      { q: "Do I need Amazon Brand Registry?", a: "Yes. Amazon Brand Stores and A+ Content are only available to brands enrolled in Amazon Brand Registry, which usually means having a registered or pending trademark. If you're not there yet, I can help you plan the storefront while that's sorted." },
      { q: "How much does an Amazon storefront cost?", a: "It depends on how many pages and products you have and whether you need new photography or A+ Content. After a free chat I send a fixed quote, with monthly payment options." },
      { q: "Can you make my Amazon storefront match my website?", a: "That's the idea. I design and build websites and Shopify stores too, so I can carry the same look, tone and imagery across your site and your Amazon storefront." },
      { q: "Do you work with agencies?", a: "Yes. I regularly design and build under agency brands, like the Cablesmiths online store I built with Dilate." },
      { q: "Are you only in Perth?", a: "I'm based in Perth and work with brands right across Australia and overseas, all remotely. Amazon storefronts don't need a meeting room." },
    ],
    relatedWork: [{ label: "Cablesmiths", services: "Online store design & build" }, "Hunter Markets"],
    related: ["shopify", "woocommerce", "web-design", "brand"],
  },

  woocommerce: {
    title: "WooCommerce Developer Perth",
    slug: "woocommerce",
    tag: "WooCommerce",
    group: "platform",
    showInServices: false,
    art: "layers",
    metaTitle: "WooCommerce Developer Perth WA | WordPress E-commerce",
    metaDescription:
      "WooCommerce developer in Perth. Custom WordPress online stores, payment and shipping setup, speed fixes and migrations. Own your store, keep your flexibility.",
    h1: "WooCommerce development in Perth, on a store you fully own.",
    kicker: "WooCommerce · WordPress e-commerce",
    images: { square: "services/wordpress-developer-perth-travis-weerts.jpg" },
    hero: {
      headline: "WooCommerce development in Perth, on a store you fully own.",
      subheadline: "Flexible WordPress stores without monthly platform lock-in.",
      description:
        "I build and fix WooCommerce stores for Perth businesses that want the freedom of WordPress with a proper online shop. Fast, secure, and easy to manage.",
      cta: "Start your store",
    },
    story:
      "WooCommerce is brilliant when it's built well and painful when it isn't. Too many plugins, a slow theme and a fragile checkout cost you sales every day. I build lean, custom stores that load fast and keep working when you need them most.",
    benefits: [
      { title: "You own it", description: "Your store, your data, your hosting. No platform deciding what you can do." },
      { title: "Fast checkout", description: "A streamlined checkout and lean code so fewer customers drop off." },
      { title: "Content and commerce together", description: "Blog, pages and products in one place, great for SEO." },
      { title: "Secure and maintained", description: "Hardened setup, backups and care plans so you can sleep at night." },
    ],
    process: [
      { step: 1, title: "Audit or plan", description: "Review your current store or map out a new one." },
      { step: 2, title: "Design", description: "Custom store design around your products and brand." },
      { step: 3, title: "Build", description: "Custom theme, payments, shipping, integrations and testing." },
      { step: 4, title: "Launch & care", description: "Go live with monitoring, backups and ongoing support." },
    ],
    features: ["Custom WooCommerce themes", "Payments & shipping", "Subscriptions", "Speed optimisation", "Plugin clean-up", "Security hardening", "Store migration", "SEO setup", "Care plans", "Training"],
    pricing: { starting: "$2,500", timeline: "2–5 weeks" },
    faqs: [
      { q: "Should I choose WooCommerce or Shopify?", a: "Shopify is simpler to run; WooCommerce gives you more control and no platform fees. After a quick chat about your products and plans, I'll recommend the right fit honestly." },
      { q: "Can you speed up my slow WooCommerce store?", a: "Yes. Most slow stores suffer from heavy themes and too many plugins. I clean up, optimise and often rebuild key templates for a big speed boost." },
      { q: "How much does a WooCommerce store cost?", a: "Stores start from around $2,500 depending on products and features. You'll get a fixed quote after a free chat, with monthly payment options." },
    ],
    relatedWork: ["The Raveonettes", "Space Collective"],
    related: ["wordpress", "shopify", "web-design", "seo"],
  },

  squarespace: {
    title: "Squarespace Designer Perth",
    slug: "squarespace",
    tag: "Squarespace",
    group: "platform",
    showInServices: false,
    art: "system",
    metaTitle: "Squarespace Designer Perth WA | Custom Squarespace Websites",
    metaDescription:
      "Squarespace designer in Perth. Custom Squarespace websites, redesigns and SEO for small businesses, creatives and studios that want something better than the template.",
    h1: "Squarespace design in Perth that doesn't look like a template.",
    kicker: "Squarespace · Small business websites",
    images: { square: "services/ui-ux-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "Squarespace design in Perth that doesn't look like a template.",
      subheadline: "Easy to run, beautiful to look at, built to be found.",
      description:
        "Squarespace is a great choice for small businesses and creatives who want a site they can manage themselves. I make it look and work like it was custom built.",
      cta: "Start your site",
    },
    story:
      "Squarespace makes it easy to get online and hard to stand out. I take the parts that make it great, the easy editing and solid hosting, and add the design, structure and SEO that turn a nice-looking site into one that brings in work.",
    benefits: [
      { title: "Looks custom", description: "Thoughtful layouts, typography and custom code where it counts." },
      { title: "You stay in control", description: "Edit text, images and products yourself in minutes." },
      { title: "SEO set up properly", description: "Titles, structure, speed and Google Business Profile, done right." },
      { title: "Quick to launch", description: "Squarespace's foundations mean you can be live faster." },
    ],
    process: [
      { step: 1, title: "Chat", description: "Your business, your audience and what you want the site to do." },
      { step: 2, title: "Design", description: "Page structure and visual design tailored to your brand." },
      { step: 3, title: "Build", description: "Built in Squarespace with custom styling and SEO setup." },
      { step: 4, title: "Handover", description: "Training so you can confidently run it yourself." },
    ],
    features: ["Custom Squarespace design", "Template customisation", "Custom CSS", "Squarespace Commerce", "Booking integrations", "SEO setup", "Google Business Profile", "Migrations", "Training", "Ongoing support"],
    pricing: { starting: "$800", timeline: "1–3 weeks" },
    faqs: [
      { q: "How much does a Squarespace website cost?", a: "Squarespace sites start from around $800 for a small site. Larger sites and stores are quoted after a free chat." },
      { q: "Can you improve my existing Squarespace site?", a: "Yes. Redesigns, SEO fixes and refreshes are a great way to get more from the site you already have." },
      { q: "Is Squarespace good for SEO?", a: "Yes, when it's set up properly. Structure, content and page speed matter far more than the platform." },
    ],
    relatedWork: ["Darlington Arts Festival", "Space Collective"],
    related: ["web-design", "wix", "seo", "brand"],
  },

  webflow: {
    title: "Webflow Developer Perth",
    slug: "webflow",
    tag: "Webflow",
    group: "platform",
    showInServices: false,
    art: "rule30",
    metaTitle: "Webflow Developer Perth WA | Custom Webflow Websites",
    metaDescription:
      "Webflow designer and developer in Perth. Custom Webflow websites with rich interactions, a CMS your team will love and SEO built in. From an award-winning designer.",
    h1: "Webflow development in Perth for sites that move.",
    kicker: "Webflow · Interactions · CMS",
    images: { square: "services/app-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "Webflow development in Perth for sites that move.",
      subheadline: "Custom design, rich interactions and a CMS your team will actually use.",
      description:
        "Webflow gives you custom-coded quality with no-code editing. I design and build Webflow sites for startups and brands that want to look sharp and move fast.",
      cta: "Start your Webflow site",
    },
    story:
      "Webflow sits in a sweet spot: the design freedom of custom code with an editor your marketing team won't fear. I use it to build sites with real craft in the details, smooth interactions, clean structure and pages that rank.",
    benefits: [
      { title: "Pixel-perfect design", description: "No template constraints. Your design, built exactly." },
      { title: "Rich interactions", description: "Scroll and hover animations that make the brand feel alive." },
      { title: "Marketing-friendly CMS", description: "Your team can publish pages and posts without a developer." },
      { title: "Clean, fast output", description: "Semantic structure and fast hosting for strong SEO." },
    ],
    process: [
      { step: 1, title: "Discover", description: "Goals, content and how your team will use the site." },
      { step: 2, title: "Design", description: "Full visual design and interaction concepts." },
      { step: 3, title: "Build", description: "Webflow build with CMS collections, interactions and SEO." },
      { step: 4, title: "Launch", description: "Go live, training and ongoing improvements." },
    ],
    features: ["Custom Webflow design", "Webflow development", "Interactions & animation", "CMS setup", "Webflow e-commerce", "Migrations to Webflow", "SEO setup", "Integrations", "Training", "Ongoing support"],
    pricing: { starting: "$2,500", timeline: "2–5 weeks" },
    faqs: [
      { q: "How much does a Webflow website cost?", a: "Webflow sites start from around $2,500. Larger sites with CMS and custom interactions are quoted after a free chat, with monthly payment options." },
      { q: "Can you move my site to Webflow?", a: "Yes. I migrate content and set up redirects from WordPress, Squarespace, Wix and others so you keep your search rankings." },
      { q: "Is Webflow good for SEO?", a: "Very. It produces clean code, fast pages and gives full control over metadata and structure." },
    ],
    relatedWork: ["Olympics / Brisbane 2032", "VML / Foundation Day"],
    related: ["web-design", "framer", "ui-ux", "seo"],
  },

  wix: {
    title: "Wix Designer Perth",
    slug: "wix",
    tag: "Wix",
    group: "platform",
    showInServices: false,
    art: "touch",
    metaTitle: "Wix Designer Perth WA | Wix Website Design & SEO",
    metaDescription:
      "Wix website designer in Perth. Custom Wix sites, redesigns and Wix SEO for small businesses. Or a smooth move off Wix when you've outgrown it.",
    h1: "Wix website design in Perth, done properly.",
    kicker: "Wix · Small business websites",
    images: { square: "services/app-design-perth-travis-weerts.jpg" },
    hero: {
      headline: "Wix website design in Perth, done properly.",
      subheadline: "Make the most of Wix, or move on when you've outgrown it.",
      description:
        "Lots of Perth businesses start on Wix. I help them make it look professional and get found, and when the time comes, migrate to something bigger without losing rankings.",
      cta: "Improve your Wix site",
    },
    story:
      "There's nothing wrong with Wix. There's a lot wrong with most Wix sites. With good structure, sharp design and proper SEO, it can work hard for a small business. And if you've outgrown it, I'll be honest about that too.",
    benefits: [
      { title: "Professional design", description: "A clean, considered look that builds trust at first glance." },
      { title: "Wix SEO", description: "Proper titles, structure, speed and local SEO so customers find you." },
      { title: "Easy editing", description: "Keep the simplicity of Wix with a site that's easy to update." },
      { title: "A way forward", description: "A smooth migration plan if you're ready to move platforms." },
    ],
    process: [
      { step: 1, title: "Review", description: "What's working, what isn't and where you want to go." },
      { step: 2, title: "Design", description: "A fresh structure and design for your Wix site." },
      { step: 3, title: "Build", description: "Built and optimised in Wix with SEO set up properly." },
      { step: 4, title: "Handover", description: "Training and support so you can run it yourself." },
    ],
    features: ["Wix website design", "Wix redesigns", "Wix SEO", "Wix Stores", "Booking setup", "Local SEO", "Migration off Wix", "Speed tidy-up", "Training", "Ongoing support"],
    pricing: { starting: "$800", timeline: "1–3 weeks" },
    faqs: [
      { q: "Can you make my Wix website look more professional?", a: "Yes. A redesign with better structure, typography and imagery makes a huge difference to trust and enquiries." },
      { q: "Should I move off Wix?", a: "Not always. If Wix does what you need, a redesign and SEO fix may be enough. If you need more flexibility, I'll plan a migration that protects your rankings." },
      { q: "How much does Wix website design cost?", a: "Wix projects start from around $800. You'll get a fixed quote after a free chat." },
    ],
    relatedWork: ["Darlington Arts Festival"],
    related: ["squarespace", "web-design", "seo"],
  },

  framer: {
    title: "Framer Developer Perth",
    slug: "framer",
    tag: "Framer",
    group: "platform",
    showInServices: false,
    art: "field",
    metaTitle: "Framer Developer Perth WA | Framer Websites for Startups",
    metaDescription:
      "Framer designer and developer in Perth. Beautiful, animated Framer websites and landing pages for startups and product launches, live in days not months.",
    h1: "Framer websites in Perth for startups that need to launch yesterday.",
    kicker: "Framer · Landing pages · Startups",
    images: { square: "services/ai-development-perth-travis-weerts.jpg" },
    hero: {
      headline: "Framer websites in Perth for startups that need to launch yesterday.",
      subheadline: "Beautiful, animated sites and landing pages, live in days.",
      description:
        "Framer is perfect for startups and product launches: design-led, animated and fast to ship. I design and build Framer sites that look like a funded company from day one.",
      cta: "Launch your site",
    },
    story:
      "When you're launching something new, speed matters as much as polish. Framer lets me design and ship a beautiful, animated site in days, then hand it over so your team can keep iterating without waiting on a developer.",
    benefits: [
      { title: "Launch fast", description: "From idea to live site in days, not months." },
      { title: "Motion built in", description: "Smooth animations and interactions that make a strong first impression." },
      { title: "Easy to iterate", description: "Your team can tweak copy and pages as the product evolves." },
      { title: "SEO ready", description: "Clean structure, metadata and fast hosting from the start." },
    ],
    process: [
      { step: 1, title: "Brief", description: "The product, the audience and the one thing the site must do." },
      { step: 2, title: "Design", description: "Design directly in Framer, with motion from the start." },
      { step: 3, title: "Build", description: "Responsive build, CMS, forms and SEO." },
      { step: 4, title: "Ship", description: "Launch, analytics and a quick handover." },
    ],
    features: ["Framer design", "Framer development", "Landing pages", "Animation & interactions", "CMS setup", "Waitlist & forms", "SEO setup", "Analytics", "Migrations", "Training"],
    pricing: { starting: "$1,200", timeline: "1–3 weeks" },
    faqs: [
      { q: "How much does a Framer website cost?", a: "Framer landing pages start from around $1,200. Full sites are quoted after a free chat." },
      { q: "Framer or Webflow?", a: "Framer is faster for design-led startup sites and landing pages; Webflow suits larger, CMS-heavy sites. I'll recommend the right one for your project." },
      { q: "Can my team edit a Framer site?", a: "Yes. Framer's editor is very approachable, and I'll set things up so your team can update content safely." },
    ],
    relatedWork: ["IOOKI Labs", "Xingo", "Looksee"],
    related: ["webflow", "web-design", "ui-ux", "brand"],
  },

  ...designServices,
};

// "$X fixed" for one-off products, "From $X" when a starting price is
// published, otherwise a quote prompt
export const priceLabel = (service) =>
  service.pricing.fixed
    ? `${service.pricing.starting} fixed`
    : service.pricing.starting
      ? `From ${service.pricing.starting}`
      : "Custom quote";

export const servicesList = Object.keys(services);

export const getService = (slug) => {
  return services[slug] || null;
};

export const getAllServices = () => {
  return Object.values(services);
};
