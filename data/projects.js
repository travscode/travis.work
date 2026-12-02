const currentYear = new Date().getFullYear().toString();

// Each project gets a page at /work/<slug>. Optional extras:
//   slug:    override the URL (defaults to the label, slugified)
//   details: markdown for the project page. Either a path in /content
//            ("work/hunter-markets.md") or a markdown string. Frontmatter can
//            set headline, intro, stats (animated numbers), quote, highlights.
export const projects = [
  {
    label: "Perth Web Design & App Developer | Consultant",
    useH1: true,
    year: currentYear,
    imageUrl: "/assets/media/welcome4.jpg",
    // services: "Consultant, App Development, Gen AI, AI Development, Creative Direction, Branding & Identity, UI/UX",
    title:
      "Hello... I'm Travis, an award-winning Perth based digital designer, developer and creative consultant who loves bringing ideas to life.",
    // other:
    //   "Over the last 20 years, I've built all kinds of digital stuff — from apps for startups and record labels to projects for Google and the UN. My work's been featured by Apple and picked up awards from Cannes, D&AD, Spike, The One Show, AWARD Awards, and the ACS. I've worked with top agencies like VML and Wunderman Thompson, helping brands like Wendy's, KitKat, HBF and Heinz bring their ideas to life.<br /><br />I love stepping into the unknown, knowing that real change often arrives shrouded in misunderstanding. I don't chase titles or jobs. I aim for roles that unite and uplift, always focused on the greater mission. I try to be a person of purpose — the type others turn to when limits need to be redefined. <br /><br />If you're tired of having a dream inside your head that you need to be reality, you've come to the right place. ",
    other:
      "Ever since I can remember, I've been designing and building digital things... apps for startups, websites for bands, record labels, local venues, businesses and the occasional project for the likes of the Aussie Open, Google and the UN. Along the way, some of the work's been featured by Apple and recognised by a few industry awards (like Cannes, D&AD, Spike, The One Show, AWARD Awards), which has been nice. I've also had the chance to work with awesome teams like VML and Wunderman Thompson, helping brands such as Wendy's, KitKat, HBF and Heinz turn ideas into things people can actually use.<br /><br />I'm most comfortable working in the grey areas... the early, messy stages where things aren't fully defined yet. I'm less interested in titles and more interested in doing meaningful work with good people, especially when there's a bigger purpose behind it. <br /><br />If you've got something in your head that's been hard to turn into something real, I can help you take the next step.",
    tags: [
      "Design",
      "Development",
      "AI",
      "Consultant",
      "UI/UX",
      "Creative Direction",
      "Brand Identity",
      "Web Development",
      "AI Development",
    ],
  },
  {
    label: "Houston Texans / Find Your H-Town",
    details: "work/houston-texans-find-your-h-town.md",
    year: "2026",
    imageUrl: "/assets/media/houston_texans_find_your_htown_blue_tile_project.jpg",
    videoUrl:
      "/assets/media/houston_texans_bluetileproject_collab_with_travis_weerts.mp4",
    portrait: true,
    services: "Web Development, UI/UX, Interactive Maps, Campaign",
    client: "Houston Texans + Bud Light",
    agency: "Blue Tile Project",
    agencyLink: "https://bluetileproject.org",
    link: "https://www.houstontexans.com/fans/findyourhtown",
    linkLabel: "Join the hunt",
    date: "Nov 2026",
    notes:
      "Find Your H-Town is a citywide scavenger hunt with the NFL's Houston Texans and Blue Tile Project, celebrating the reveal of the Texans' new blue tile-inspired jerseys. 25 blue tile signs hidden all over Houston, with tickets, sideline passes, tailgate gear and even Bud Light beer for a year up for grabs.<br /><br /><a href='https://www.houstontexans.com/fans/findyourhtown' class='underline'>Join the hunt</a><br /><a href='https://bluetileproject.org' class='underline'>Check out the Blue Tile Project</a>",
  },
  {
    label: "Paint with our minds",
    details: "work/paint-with-your-mind.md",
    year: "2026",
    imageUrl: "/assets/media/paint_with_your_mind_by_travis_weerts.jpg",
    videoUrl:
      "/assets/media/paint_with_your_mind_by_travis_weerts_murdoch_university.mp4",
    services: "AI Sentiment analysis, Digital Art, UI/UX, Innovation",
    link: "https://medium.com/@travisaweerts/visualising-emotions-using-a-i-to-painting-with-your-mind-f3d6896589df",
    notes:
      "Check out the medium link for a deep dive on this project. It originally started in 2022 for Murdoch University, but it's continually evolving. Recently also shown at Scitech in Perth.<br /><br />Want it at your event? <a href='/paint' class='underline'>Book the experience</a><br /><br />To play with it: <br /><a href='https://paint.travis.work/canvas/scitech-october-2026' class='underline'>Start painting</a>",
    date: "Oct 2026",
    client: "Murdoch University + SciTech",
    agency: "Wunderman Thompson",
  },
  {
    label: "Hunter Markets",
    details: "work/hunter-markets.md",
    year: "2026",
    videoUrl: "/assets/media/huntermarkets.mp4",
    imageUrl: "/assets/media/huntermarkets.jpg",
    services: "App Development, UI/UX, iOS, Android",
    client: "Hunter Markets",
    agency: "Dilate",
    agencyLink: "https://dilate.com.au/",
    link: "https://apps.apple.com/au/app/hunter-markets/id6752556791",
    date: "Jun 2026",
    notes:
      "A collab with the Hunter Markets & Dilate teams to design and build their social marketplace app for iOS and Android. We launched with Sopha Dopha selling her wardrobe for charity, and somehow our little indie app shot to #5 in Shopping on the Australian App Store almost overnight. Pretty surreal.",
  },
  {
    label: "Wilson / Australian Open AI Photobooth",
    details: "work/wilson-australian-open-ai-photobooth.md",
    year: "2026",
    videoUrl: "/assets/media/aussieopen.mp4",
    imageUrl: "/assets/media/aussieopen.jpg",
    services: "UI/UX",
    client: "Wilson & Australian Open",
    agency: "Two-Eyed People",
    agencyLink: "https://twoeyedpeople.com/",
    date: "Jan 2026",
    notes:
      "I collaborated with Two-Eyed People on a project for Wilson / AO. I did UI/UX development for an AI-powered photobooth activation for Wilson at the Australian Open. The experience used generative AI to create stylized, tennis-themed portraits for fans. #dreamjob",
  },

  {
    label: "Melbourne Airport Activation",
    details: "work/melbourne-airport-activation.md",
    year: "2025",
    imageUrl: "/assets/media/melbourne_airport.png",
    videoUrl:
      "/assets/media/melbourne_airport_travis_weerts_conversational_ai.mp4",
    services:
      "Conversational AI, App Development, Prompt Engineering, Computer Vision, UI/UX",
    agency: "Two-Eyed People",
    agencyLink: "https://twoeyedpeople.com/",
    date: "Christmas 2025",
    client: "Melbourne Airport",
    link: "https://medium.com/@travisaweerts/are-we-talking-to-the-walls-now-0fe158b442ea",
    notes:
      "I built a live voice real-time AI agent for Melbourne Airport to help travelers with wayfinding using natural voice. I developed the full application, integrating real-time voice processing, phoneme lip-syncing, and privacy-safe facial recognition. The result was a 'talking Christmas koala' that turned a standard kiosk interaction into an engaging, human-like experience.",
  },

  {
    label: "Olympics / Brisbane 2032",
    details: "work/olympics-brisbane-2032.md",
    year: "2024",
    imageUrl: "/assets/media/olympics.png",
    services: "Web Development, NextJS, UI/UX",
    date: "April 2024",
    client: "The Olympics Brisbane 2032",
    agency: "VML",
    agencyLink: "https://vml.com/",
    link: "https://olympics.com/brisbane2032",
    notes:
      "I helped build the website for the Olympics Brisbane 2032. I can't believe I just got to write that sentence.",
  },
  {
    label: "United Nations / Don't Choose Extinction",
    details: "work/united-nations-dont-choose-extinction.md",
    year: "2022",
    imageUrl:
      "/assets/media/united_nations_undp_jack_black_dicaprio_dont_choose_extinction_travis_weerts_sl2.webp",
    services: "UI/UX Design, Web Development",
    date: "2022",
    client: "United Nations",
    agency: "VML / Wunderman Thompson",
    agencyLink: "https://wundermanthompson.com/",
    link: "https://www.undp.org/press-releases/dinosaur-disrupts-cannes-lions-climate-action-message-dont-choose-extinction",
    notes:
      "Multi award winning global campaign to raise awareness about climate change and extinction, which reached an audience of 1.8 billion views worldwide.<br /><br />The World of Excuses is a digital eco-system that aims to propel people beyond awareness, and inspire the world to move from apathy to action and help save the planet. The experience allows users to click into each excuse that threaten our survival, pictured as asteroids looming above the earth that threaten to do the same. Within each they will find information and tools to provide direct action. The tools include a Chrome Plugin Thesaurus Rex, designed to help people navigated the terms around fossil fuels online, The Voice of Reason, an Alexa skill that disarmingly rebuts every climate change myth or excuse; a spin on The Birds and The Bees with an e-book that gives children the arguments they need to convince their parents and peers. All rolled out by the United Nations in the largest campaign they've ever done.",
  },
  {
    label: "CODA",
    details: "work/coda.md",
    year: "2025",
    imageUrl: "/assets/media/coda.webp",
    services: "Brand Identity, Product Design, Package Design",
    date: "Mid 2025",
    client: "Skigh Wines",
    agency: "Independent",
    link: "https://www.skighwine.com.au/",
    notes:
      "I led the redesign of the highly acclaimed Coda range for Skigh Wines, crafting a bold, refined aesthetic that reinforced the label's core identity. The objective was to elevate the visual language while honoring the brand's established character, resulting in a sophisticated design that speaks to both modern sensibilities and timeless quality.",
  },
  {
    label: "HBF / Digital Transformation",
    details: "work/hbf-digital-transformation.md",
    year: "2024",
    imageUrl: "/assets/media/hbf.jpg",
    services: "UI/UX Design, Web Development, Digital Experience",
    date: "2024",
    client: "HBF Health Insurance",
    agency: "Wunderman Thompson",
    agencyLink: "https://wundermanthompson.com/",
    link: "https://www.hbf.com.au",
    notes:
      "UI/UX design and web development for HBF's comprehensive digital transformation - a multi-year program serving over 1 million members. <br /><br />The project involved migrating from legacy mainframe systems to modern cloud-based infrastructure, including a complete website redesign, enhanced myHBF member portal, and streamlined digital experience across all touchpoints. Key deliverables included front-of-house member interfaces and back-of-house employee systems with a new 'single pane of glass' for customer service teams. <br /><br />The transformation enables seamless self-service interactions across HBF's website, mobile app, and member portal, with 80% of member interactions now happening through digital channels. The new systems provide intuitive claim submissions, payment management, and personalized health insights while supporting HBF's scaled agile operating model with business-led Tribes and Squads.",
  },
  {
    label: "Smilebooth",
    details: "work/smilebooth.md",
    year: "2013",
    imageUrl: "/assets/media/smilebooth_travis_weerts2.webp",
    services: "App Design, Graphic Design, Development, UI/UX",
    date: "2010-2013",
    link: "https://smilebooth.com",
    agency: "Independent",
    client: "Smilebooth",
    notes:
      "I was lucky enough to be one of the OGs at Smilebooth. Back in the early days, I was the go-to tech guy—working on the apps, websites, server stuff, social sharing, event software, all of it. No joke, Smilebooth is still one of the things I'm most proud of being a part of. Total bucket list kind of project. It was a wild ride. The photos you see are just scratching the surface of some of the familiar faces I got to see in the booth, including Jeff Bridges — and for the record, he's probably my all-time favorite actor. So it was pretty cool. But honestly, seeing people like that is pretty normal around a Smilebooth. So many amazing people, brands, and celebrities just naturally gravitate towards it. There is something about Smilebooth that is pure magic.",
  },
  {
    label: "Fervor",
    details: "work/fervor.md",
    year: "2024",
    imageUrl: "/assets/media/fervor.webp",
    services: "Brand Identity, Product Design, Product Naming",
    date: "March 2024",
    client: "Fervor Wines",
    agency: "Independent",
    link: "https://fervorwines.com.au/",
    notes:
      "I had the privilege of helping launch Fervor Wines, creating their brand identity, naming, and product packaging design. Inspired by Mike and Callum's passion for cool climate winemaking and the deep relationships they've built over 25 years across Western Australia and Victoria, the brand needed to feel authentic, spirited, and rooted in connection. The name \"Fervor\" captures the energy and love they pour into their craft. The visual identity and packaging reflect the elegance of the Great Southern Region, balanced with a sense of exploration and modern design, setting the tone for a label that feels both classic and vibrant — just like the wines themselves.",
  },

  {
    label: "VML / Foundation Day",
    details: "work/vml-foundation-day.md",
    year: "2024",
    imageUrl: "/assets/media/vml_foundation_day_travis_weerts.jpg",
    services:
      "Ideation, UI/UX, WebGL, Spotify Integration, Voice Modeling, Chat",
    date: "2024",
    client: "VML",
    agency: "VML",
    agencyLink: "https://vml.com/",
    link: "https://foundationday.vml.com/",
    notes:
      'Last year, I designed and built the VML Foundation Day website, helping take the spirit of Foundation Day "on tour" with a music-driven campaign that amplified the energy of a global Day of Good. As VML offices around the world rolled up their sleeves to give back, the site became a rallying point — connecting teams, sharing stories, and turning 24 hours of service into a worldwide movement.',
  },
  {
    label: "IOOKI Labs",
    details: "work/iooki-labs.md",
    year: "2024",
    imageUrl: "/assets/media/iooki.png",
    services:
      "AI Development, Voice Modeling, Brand Identity, Web Development, UIUX",
    date: "Late 2024 - 2025",
    client: "IOOKI Labs",
    agency: "Independent",
    link: "https://iooki.io",
    notes:
      "IOOKI Labs is a creative technology studio exploring the edges of AI, voice, and computer vision. We design and build next-generation experiences that blend imagination and innovation — from voice-driven AI agents to augmented reality and beyond. At IOOKI Labs, we believe the future belongs to the curious, the brave, and the ones willing to build what doesn't exist yet.",
  },
  {
    label: "OZZ FM",
    details: "work/ozz-fm.md",
    year: "2025",
    imageUrl: "/assets/media/oz2.jpg",
    services:
      "App Development, AI Development, Creative Direction, Brand Identity, UI/UX",
    date: "Launching soon...",
    client: "OZ Music",
    agency: "Independent",
    linkLabel: "Link",
    link: "https://ozz.fm",
    notes:
      "Ever wanted to run your own unique radio station? Now you can. Ozz FM lets you create live AI-generated stations, craft your DJ persona, engage listeners in real time, and build a collective sound together. It's radio reimagined — dynamic, unpredictable, and unmistakably Oz. <br /><br />Artwork in screenshot by <br /><a href='https://soundcloud.com/the-found-sound-orchestra' class='underline cursor-pointer hover:text-tw-accent hover:cursor-pointer' target='_blank'>The Found Sound Orchestra</a>",
  },

  {
    label: "Xingo",
    details: "work/xingo.md",
    year: "2025",
    imageUrl: "/assets/media/xingo2.jpg",
    services:
      "AI Development, Voice Modeling, UI/UX, Brand Identity, Concepting, Ideation",
    date: "April 2025",
    agency: "Independent",
    link: "https://xingo.ai",
    notes:
      "I helped shape Xingo from the ground up — taking it from a raw idea to a fully realized product. I led the journey across product strategy, design, and development, crafting a platform that blends AI with real-world interpreter training. I also played a key role in refining the pitch, which ultimately helped Xingo earn a spot as a Top 5 Finalist in the AI for GOOD awards, backed by the United Nations. <br /><br />Xingo is an AI-powered interpreter training platform, offering self-paced, assessment-aligned modules and realistic role-play simulations to prepare candidates for certification and elevate ongoing professional practice. <br /><br /><a href='https://aiforgood.itu.int/event/ai-for-good-innovation-factory-australia/' target='_blank'><img src='/assets/media/top5_2.png' alt='Xingo award badge' title='Xingo award badge' height='60' style='margin-top: 15px; height: 65px;' /></a>",
  },

  {
    label: "Wendy's Hamburgers",
    details: "work/wendys-hamburgers.md",
    year: "2025",
    videoUrl: "/assets/media/wendys.mp4",
    imageUrl: "/assets/media/wendys_website_travis_weerts.jpeg",
    services: "Web Design, UI/UX",
    date: "January 2025",
    client: "Wendy's International",
    agency: "VML",
    agencyLink: "https://vml.com/",
    link: "https://www.wendyshamburgers.com.au",
    notes:
      "While working for VML, I built the Australian website for Wendy's Hamburgers to promote their launch in Australia.",
  },

  {
    label: "Mystic",
    details: "work/mystic.md",
    year: "2017",
    imageUrl: "/assets/media/mystic.png",
    services: "App Development, UI/UX, Brand Identity, Marketing",
    date: "November 2017",
    linkLabel: "Demo",
    link: "https://youtu.be/ryY7R7X_Pys",
    agency: "Independent",
    notes:
      "MYSTIC* is a unique photo editing app that's more than just an app. It gives you the ability to open your eyes to the little things that make life so special. It was a concept I created and designed, and I'm very proud of it. It was even selected and featured by Apple globally across all of their app stores. It charted in the top 10 across dozens of countries, and even went as far as #2 in Germany. <br /><br />Watch demo video on Youtube (link above). <br /><br /><img src='/assets/media/featured_by_apple_travis_weerts_mystic.png' alt='MYSTIC* app featured by Apple' title='Featured by Apple' height='60' style='margin-top: 15px; height: 65px;' />",
  },
  // {
  //   label: "Skigh Wines",
  //   year: "2025",
  //   imageUrl: "/assets/media/skigh.png"
  // },
  {
    label: "Looksee",
    details: "work/looksee.md",
    year: "2025",
    imageUrl: "/assets/media/looksee.jpg",
    services: "Creative Direction, Brand Identity, App Development, UIUX",
    date: "May 2025",
    agency: "Independent",
    link: "https://trylooksee.com",
    notes:
      "Want to see how new floors, blinds or lights will actually look in your space... before you hit “buy”? That's LookSee, an AI interior visualiser from a small founding team I'm part of. The beta is now open to everyone at <a href='https://trylooksee.com' class='underline'>trylooksee.com</a>, so jump in and start styling.",
  },

  // {
  //   label: "Udio Systems",
  //   year: "2025",
  //   imageUrl: "/assets/media/udio3.png",
  //   services: "Consultanting, UI/UX Design, Product Development, User Research",
  //   date: "February 2025",
  //   client: "Udio Systems",
  //   agency: "Independent",
  //   link: "https://udiosystems.com",
  //   notes: "I worked with Udio to consult on product development, refine their UI/UX, and help evolve their class management platform into a seamless, all-in-one solution. The goal was to streamline complex operations — from bookings to customer interactions — into a user experience that feels intuitive, efficient, and empowering for businesses. Through strategic UX improvements and product development insights, we focused on simplifying workflows, enhancing customer journeys, and positioning Udio as the go-to platform for elevating class-based businesses."
  // },

  {
    label: "BOOBOOK Bottles & Bar",
    details: "work/boobook-bottles-and-bar.md",
    year: "2024",
    imageUrl: "/assets/media/boobook.png",
    services: "Branding, Identity, ",
    date: "June 2024",
    client: "BOOBOOK",
    agency: "Independent",
    link: "https://boobookbottlesandbar.com.au/",
    notes:
      "I partnered with Boobook to deliver brand consulting, identity design, and UI/UX for their fresh new bar and bottle shop concept, housed in Perth's oldest liquor store. The brand needed to feel both timeless and adventurous — a nod to its historic roots while embracing a lively, modern spirit. I crafted a visual identity and digital experience that celebrated Boobook's curated collection of the world's best bottles, making it easy for customers to discover, sip, and take home something special. Every touchpoint was designed to feel welcoming, characterful, and effortlessly cool — just like the experience of stepping inside Boobook itself.",
  },
  {
    label: "Space Collective",
    details: "work/space-collective.md",
    year: "2024",
    imageUrl: "/assets/media/spacecollective.png",
    services: "UI/UX Design, Web Design, Brand Identity",
    date: "August 2024",
    client: "Space Collective",
    agency: "Independent",
    link: "https://spacecollective.com.au/",
    notes:
      "I partnered with Space Collective to shape their brand identity, strategic brand design, UI/UX, and website design. As a leading architecture practice in Western Australia, they needed a brand presence that reflected their collaborative spirit, creative intelligence, and commitment to raising the standard of housing and public design. The visual identity was crafted to feel confident yet refined, balancing imagination with pragmatism — just like their work. The website experience was designed to be clean, architectural, and immersive, guiding users through their portfolio while showcasing the deep research and distinctive character behind each project. Every element of the design reinforced Space Collective's role as a thoughtful, forward-thinking leader in shaping places that truly belong.",
  },

  {
    label: "DUET",
    details: "work/duet.md",
    year: "2024",
    imageUrl: "/assets/media/duet2.png",
    services: "UI/UX Design, Web Design",
    date: "September 2024",
    client: "DUET Property Group",
    agency: "Wunderman Thompson",
    agencyLink: "https://wundermanthompson.com/",
    link: "https://duetproperty.com.au/",
    notes:
      "I led the UI/UX design for Duet, a real estate property group built around the idea of creating instant connections between people and homes. The goal was to design a digital experience that felt as intuitive and emotional as the moment someone finds \"the one.\" I crafted a clean, elegant interface that balanced warmth with sophistication, making it easy for users to explore properties while feeling personally guided. Every interaction was designed to reflect Duet's deep understanding of community, connection, and the care they bring to matching people with places they'll call home.",
  },
  // {
  //   label: "Formula 1 / Mercedes / FTX",
  //   year: "2023",
  //   imageUrl: "/assets/media/ftx_f1.png"
  // },

  {
    label: "Personal train art",
    details: "work/personal-train-art.md",
    year: "2024",
    imageUrl: "/assets/media/train.png",
    services: "Illustration, Digital Art",
    date: "May 2024",
    client: "Personal Project",
    agency: "Independent",
    linkLabel: "Link",
    link: "https://instagram.com/tr_____av",
    notes:
      "Personal art project exploring what I could create while in transit on my daily train rides with just an iPad and a pencil.",
  },

  {
    label: "Incubus / Make yourself Foundation",
    details: "work/incubus-make-yourself-foundation.md",
    year: "2005",
    imageUrl: "/assets/media/incubus.png",
    services: "Brand Identity, Print Design",
    date: "October 2005",
    client: "Incubus",
    agency: "Independent",
    link: "https://makeyourselffoundation.org",
    notes:
      'Back in the day, I had the honour of helping Incubus create a new website for their charity foundation project: "The Make Yourself Foundation". I was responsible for the design & build of the website. To this day, I still can\'t believe I was lucky enough to have the opportunity to work with them. And full disclaimer, I have no affiliation with the current site.',
  },

  {
    label: "Darlington Arts Festival",
    details: "work/darlington-arts-festival.md",
    year: "2024",
    imageUrl: "/assets/media/darlingtonarts.png",
    services: "Print Design, Graphic Design, Consulting",
    date: "April 2024",
    client: "Darlington Arts Committee",
    agency: "Independent",
    link: "https://darlingtonartsfestival.com",
    notes:
      "I am a committee member for the Darlington Arts Festival, and I am responsible for the design of the festival's print materials. I am also a consultant for the festival where I'm responsible for helping artists design their festival materials.",
  },
  {
    label: "The Raveonettes",
    details: "work/the-raveonettes.md",
    year: "2006",
    imageUrl: "/assets/media/raveonettes_travis_weerts.png",
    services: "Web design, Web Development",
    date: "March 2006",
    client: "The Raveonettes",
    agency: "Columbia Records",
    link: "https://theraveonettes.komi.io/",
    notes:
      "This one is a blast from the past when bands made websites to release their albums. I worked for a number of bands back in the day, but working for the Raveonettes was a memorable experience. I am a big fan of their music, and I was lucky enough to work with them on a project that would help them promote their music. And full disclaimer, I have no affiliation with the current site.",
  },
  // {
  //   label: "STEAM",
  //   year: "2023",
  //   imageUrl: "/assets/media/steam2.png"
  // },

  {
    label: "Lume",
    details: "work/lume.md",
    year: "2022",
    imageUrl: "/assets/media/lume.png",
    services: "Brand Identity, Packaging",
    date: "November 2022",
    client: "Lume",
    agency: "QUESO",
    notes:
      "This was a project I worked on for a client who was looking to create a new concept for a dim sum restaurant. The concept was to create something that was a new elegant take on the classic dim sum experience.",
  },
  {
    label: "Cirillo 1850 Estate",
    details: "work/cirillo-1850-estate.md",
    year: "2025",
    imageUrl: "/assets/media/cirillo3.png",
    services: "Brand, Packaging, In-store display",
    date: "April 2025",
    client: "Cirillo Estate Wines",
    agency: "The Legit Wine Company",
    link: "https://cirilloestatewines.com.au",
    notes:
      "I really enjoyed working on this project. Working with the team to create an in-store display that was both functional and aesthetically pleasing for such an iconic wine estate was a dream gig.",
  },
  {
    label: "Cablesmiths",
    details: "work/cablesmiths.md",
    year: "2019",
    imageUrl: "/assets/media/cablesmiths_custom_audio_cables_web_design.jpg",
    services: "Web Design, Web Development, Shopify, Ecommerce",
    client: "Cablesmiths",
    agency: "Dilate",
    agencyLink: "https://dilate.com.au/",
    link: "https://cablesmiths.com",
    linkLabel: "Visit cablesmiths.com",
    // Listed on /work and service pages only, not the homepage gallery
    hideOnHome: true,
    notes:
      "I designed and built the online store for Cablesmiths, the Australian maker of custom pro audio and video cables, through the agency Dilate. A Shopify store built around a big, technical range... guitar, microphone, pro audio and SDI video cables, easy to browse and easy to buy.",
  },
  // {
  //   label: "Pellar",
  //   year: "2024",
  //   imageUrl: "/assets/media/14.png"
  // },
  // {
  //   label: "Prime Locate",
  //   year: "2024",
  //   imageUrl: "/assets/media/15.png"
  // },
  // {
  //   label: "loom",
  //   year: "2023",
  //   imageUrl: "/assets/media/loom.png"
  // },
  // {
  //   label: "Dilate",
  //   year: "2024",
  //   imageUrl: "/assets/media/16.png"
  // },
  // {
  //   label: "The MEH Gala / Anglicare",
  //   year: "2024",
  //   imageUrl: "/assets/media/mehgala.png"
  // },

  // ... add more projects
];
