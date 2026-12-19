/**
 * Placeholder content shown until real content is added in Sanity (/studio).
 * Anything in [square brackets] is waiting for real data from Nest3D.
 */
import type { Industry, LandingPage, Market, Post, Project, Service, Settings, TeamMember, Testimonial } from "./types";

export const settings: Settings = {
  email: "nest.ex.in.811@gmail.com",
  whatsapp: "919107599075",
  whatsappDisplay: "+91 91075 99075",
  offices: [
    { name: "Gandhinagar studio", address: "W-418, Sidhraj Z Square, Kudasan, Gandhinagar, Gujarat" },
    { name: "Mehsana studio", address: "302, Ambizone Complex, Modhera Cross Road, Mehsana, Gujarat" },
  ],
  stats: [
    { value: "[000]+", label: "projects delivered" },
    { value: "[00]", label: "cities with our projects" },
    { value: "[00]", label: "years in business" },
    { value: "[00]", label: "artists in our studio" },
  ],
  replyWithin: "24",
  clientLogos: [null, null, null, null, null, null],
  demo360Url: "https://bunglows-demo.nest3d.in/",
  bookCallUrl: "/get-a-quote#book-call",
};

export const services: Service[] = [
  {
    slug: "still-images",
    number: "01",
    title: "Still images",
    short: "Photoreal exterior and interior 3D renders for brochures, hoardings, ads and approvals.",
    description:
      "Photoreal exterior and interior 3D renders: day, dusk and aerial views, living rooms, kitchens, lobbies and show flats, ready for brochures, hoardings, ads and RERA listings.",
    bullets: ["Exterior: day, dusk and aerial", "Interior: styled with real material samples", "Multiple colour and finish options", "Print sizes up to [8K]"],
    turnaround: "Typical turnaround: [X] working days · From [PRICE]",
    ctaLabel: "Get a quote",
    ctaHref: "/get-a-quote?service=still-images",
    image: null,
    imageLabel: "Still images example",
  },
  {
    slug: "walkthrough-animations",
    number: "02",
    title: "Walkthrough animations",
    short: "Cinematic films that walk buyers from the gate to the balcony.",
    description:
      "Cinematic films from the entrance gate to the balcony view, with music, titles and voice-over for launches, sales offices and social media.",
    bullets: ["30 to 180-second films", "Drone-style exterior shots", "Vertical cuts for Reels and Shorts", "Voice-over in English, Hindi and Gujarati"],
    turnaround: "Typical turnaround: [X] working days · From [PRICE]",
    ctaLabel: "Get a quote",
    ctaHref: "/get-a-quote?service=walkthrough",
    image: null,
    imageLabel: "Walkthrough film still",
  },
  {
    slug: "interactive-vr-sales-tool",
    number: "03",
    title: "Interactive VR sales tool",
    short: "Buyers walk through the flat in real time and change finishes as they go. Built in Unreal Engine.",
    description:
      "A real-time 3D model built in Unreal Engine that buyers walk through on a VR headset, a big screen or in the browser, changing finishes as they go.",
    bullets: ["Headset, big screen and web", "Live finish and furniture options", "Real views from every floor", "Built for site offices and expos"],
    turnaround: "Typical turnaround: [X] working days · From [PRICE]",
    ctaLabel: "Explore the VR sales tool",
    ctaHref: "/interactive-vr",
    image: null,
    imageLabel: "Interactive tool screenshot",
  },
  {
    slug: "360-virtual-tours",
    number: "04",
    title: "360° virtual tours",
    short: "Look around every room from a link, on a phone, tablet, website or VR headset.",
    description:
      "Clickable 360° tours that buyers open from a link and look around every room, on a phone, a website or a VR headset.",
    bullets: ["Hotspots between rooms", "Floor plan navigation", "Embeds on your website and portals", "Works on any phone"],
    turnaround: "Typical turnaround: [X] working days · From [PRICE]",
    ctaLabel: "Get a quote",
    ctaHref: "/get-a-quote?service=360-tour",
    image: null,
    imageLabel: "360° tour preview",
  },
];

const baseProject = {
  summary:
    "[One line: what was built and what the visuals achieved, e.g. 240 luxury flats launched with renders, a walkthrough and a VR sales tool.]",
  client: "[Developer name]",
  servicesDelivered: "Exterior renders, walkthrough film, Interactive VR",
  deliveredIn: "[X] working days",
  brief: "[What the client needed: e.g. visuals for a pre-launch campaign, ready in time for a property expo.]",
  challenge: "[What made it hard: only 2D CAD available, tight deadline, a view that had to sell the sea-facing flats.]",
  approach:
    "[How Nest3D solved it: materials matched to real samples, dusk lighting, a film route that ends on the balcony view.]",
  heroImage: null,
  beforeImage: null,
  afterImage: null,
  gallery: [null, null, null, null, null, null],
  results: [
    { value: "[00]%", label: "[of units booked in launch month]" },
    { value: "[00]", label: "[visuals delivered]" },
    { value: "[00] days", label: "[from brief to final delivery]" },
  ],
  quote: { text: "[Client quote about this project.]", name: "[Client name]", role: "[Role, Company]" },
};

export const projects: Project[] = [
  { ...baseProject, slug: "project-1", title: "[Project name 1]", service: "Still images", category: "Exterior", sector: "Residential tower", city: "Ahmedabad", country: "India", featured: true },
  { ...baseProject, slug: "project-2", title: "[Project name 2]", service: "Still images", category: "Interior", sector: "Luxury villa", city: "Dubai", country: "UAE", featured: true },
  { ...baseProject, slug: "project-3", title: "[Project name 3]", service: "Walkthrough", category: "Walkthrough", sector: "Township", city: "Pune", country: "India", featured: true },
  { ...baseProject, slug: "project-4", title: "[Project name 4]", service: "Still images", category: "Exterior", sector: "Mixed use", city: "Texas", country: "USA" },
  { ...baseProject, slug: "project-5", title: "[Project name 5]", service: "360° tour", category: "360° tour", sector: "Show flat", city: "London", country: "UK" },
  { ...baseProject, slug: "project-6", title: "[Project name 6]", service: "Interactive VR", category: "Interactive VR", sector: "Tower", city: "Mumbai", country: "India" },
  { ...baseProject, slug: "project-7", title: "[Project name 7]", service: "Still images", category: "Interior", sector: "Hotel lobby", city: "Sydney", country: "Australia" },
  { ...baseProject, slug: "project-8", title: "[Project name 8]", service: "Still images", category: "Exterior", sector: "Commercial", city: "Toronto", country: "Canada" },
  { ...baseProject, slug: "project-9", title: "[Project name 9]", service: "360° tour", category: "360° tour", sector: "Clubhouse", city: "Gandhinagar", country: "India" },
];

const lorem = [
  "[Article text goes here. Write this in Sanity: open /studio, choose Insights, and edit this article.]",
  "Good articles answer one buyer question clearly, with real numbers from your projects. Add images from your own work and finish with a clear next step, such as getting a quote.",
];

export const posts: Post[] = [
  { slug: "3d-architectural-rendering-cost", title: "How much do 3D architectural renders cost in 2027?", category: "Pricing", excerpt: "Price ranges for exterior, interior, walkthrough and VR work, what changes the price, and how to compare quotes.", readTime: "[X] min read", publishedAt: "2026-12-19", image: null, body: lorem, featured: true },
  { slug: "walkthroughs-vr-sell-flats-before-construction", title: "How walkthroughs and VR help sell flats before construction", category: "Real estate sales", excerpt: "Why buyers book from visuals, and which visuals move them most at each stage of a launch.", readTime: "[X] min read", publishedAt: "2026-12-18", image: null, body: lorem },
  { slug: "outsourcing-3d-rendering-to-india", title: "Outsourcing 3D rendering to India: a guide for US and UK architects", category: "Outsourcing", excerpt: "Costs, time zones, file formats, NDAs and how to pick a studio you can trust.", readTime: "[X] min read", publishedAt: "2026-12-17", image: null, body: lorem },
  { slug: "vr-sales-tool-vs-show-flat", title: "VR sales tool vs show flat: cost and results compared", category: "Interactive VR", excerpt: "What a physical show flat costs against an interactive VR sales tool, and when each one makes sense.", readTime: "[X] min read", publishedAt: "2026-12-16", image: null, body: lorem },
  { slug: "how-to-brief-a-render-studio", title: "How to brief a render studio: a checklist", category: "For architects", excerpt: "The drawings, references and decisions that get you the right image in the first draft.", readTime: "[X] min read", publishedAt: "2026-12-15", image: null, body: lorem },
  { slug: "3d-walkthrough-cost-explained", title: "3D walkthrough cost explained, second by second", category: "Pricing", excerpt: "How length, scenes, people, landscaping and voice-over change the price of a walkthrough film.", readTime: "[X] min read", publishedAt: "2026-12-14", image: null, body: lorem },
  { slug: "render-angles-residential-launch", title: "10 render angles every residential launch needs", category: "Real estate sales", excerpt: "The exterior, amenity and interior views that sales teams ask for again and again.", readTime: "[X] min read", publishedAt: "2026-12-13", image: null, body: lorem },
];

export const industries: Industry[] = [
  {
    slug: "real-estate-developers",
    name: "Real estate developers",
    eyebrow: "For real estate developers",
    title: "Sell flats before construction starts",
    intro: "Renders, walkthrough films and an Interactive VR sales tool that turn site visits into bookings, in India and abroad.",
    short: "Pre-launch sales, brochures, hoardings, site office VR.",
    heroLabel: "Residential tower render at dusk",
    reasons: [
      { title: "Sell before construction", text: "Buyers book from visuals, so they must look real, current and exciting." },
      { title: "Hit launch dates", text: "Expo and launch dates do not move. Our studio works in shifts to meet them." },
      { title: "One look everywhere", text: "Brochure, hoarding, website, film and VR all come from one 3D model." },
      { title: "RERA and ad ready", text: "Sizes and versions for print, digital ads, portals and social media." },
    ],
    packages: [
      { name: "Launch kit", text: "[8] exterior and interior renders, a [60]-second film and social cuts.", price: "From [PRICE]" },
      { name: "Sales office kit", text: "Interactive VR sales tool, 360° tours and large-format prints.", price: "From [PRICE]" },
      { name: "Full campaign", text: "Everything above, plus a landing page design and ad creatives.", price: "From [PRICE]" },
    ],
    faqs: [
      { q: "How fast can you deliver a launch kit?", a: "[Answer: typical timeline for a launch kit.]" },
      { q: "Do you sign an NDA?", a: "Yes. We sign an NDA before you share any drawings, and files move through secure links." },
      { q: "Can you match our brand and brochure design?", a: "Yes. Share your brand guide and brochure, and we match colours, mood and camera style." },
      { q: "Can we pay per project?", a: "[Answer: payment terms per project and for monthly plans.]" },
    ],
    ctaTitle: "Planning a launch?",
    ctaText: "Share your launch date and drawings. We reply with a plan, a price and a timeline within [24] hours.",
  },
  {
    slug: "architects",
    name: "Architects",
    eyebrow: "For architects",
    title: "Win the competition and the client",
    intro: "Competition boards, client presentations and approval visuals, delivered overnight from your drawings.",
    short: "Competition boards and client presentations, delivered overnight.",
    heroLabel: "Architectural exterior render",
    reasons: [
      { title: "Your files, your software", text: "We work from Revit, SketchUp, 3ds Max, AutoCAD, Rhino and PDF." },
      { title: "Overnight drafts", text: "Send your brief in the evening and review drafts in the morning." },
      { title: "True to the design", text: "Accurate materials, light and scale, so the image shows your intent." },
      { title: "Two rounds included", text: "Two rounds of changes on every image, with clear markup." },
    ],
    packages: [
      { name: "Competition set", text: "[4] hero views and a board-ready aerial.", price: "From [PRICE]" },
      { name: "Client presentation", text: "[6] exterior and interior views with material options.", price: "From [PRICE]" },
      { name: "Approval pack", text: "Elevation-true views for planning and approvals.", price: "From [PRICE]" },
    ],
    faqs: [
      { q: "What files do you need?", a: "Plans, elevations and sections in CAD or PDF, or a 3D model, plus reference images." },
      { q: "Do you sign an NDA?", a: "Yes, before any drawings are shared." },
      { q: "How do revisions work?", a: "Two rounds of changes are included on every image. Mark up the draft and we refine it." },
      { q: "Do you work with small firms?", a: "Yes. Many of our clients are small studios who need a reliable render partner." },
    ],
    ctaTitle: "Have a deadline coming?",
    ctaText: "Send your drawings today. We reply with a price and timeline within [24] hours.",
  },
  {
    slug: "interior-designers",
    name: "Interior designers",
    eyebrow: "For interior designers",
    title: "Let clients approve the room before you build it",
    intro: "Mood-true interior renders and 360° tours that help clients say yes faster.",
    short: "Win approvals faster with mood-true interior renders.",
    heroLabel: "Styled living room render",
    reasons: [
      { title: "Real materials", text: "Styled with your actual material and furniture samples." },
      { title: "Options side by side", text: "Show colour and finish options before anything is ordered." },
      { title: "360° walk-around", text: "Clients look around the room from a link on their phone." },
      { title: "Fast changes", text: "Swap a sofa or a tile in a revision round, not a rebuild." },
    ],
    packages: [
      { name: "Single room", text: "[3] views of one styled room.", price: "From [PRICE]" },
      { name: "Full home", text: "Every room, plus a 360° tour.", price: "From [PRICE]" },
      { name: "Show flat", text: "Show flat visuals for a developer client.", price: "From [PRICE]" },
    ],
    faqs: [
      { q: "Can you use our exact products?", a: "Yes. Send product links or samples and we model them accurately." },
      { q: "How long does one room take?", a: "[Answer: typical turnaround for one room.]" },
      { q: "Can clients view it on a phone?", a: "Yes. 360° tours open from a link on any phone." },
      { q: "Do you sign an NDA?", a: "Yes, on request." },
    ],
    ctaTitle: "Planning a new interior?",
    ctaText: "Send your layout and mood board. We reply with a price and timeline within [24] hours.",
  },
  {
    slug: "hospitality-retail",
    name: "Hospitality and retail",
    eyebrow: "For hospitality and retail",
    title: "Open the hotel before it opens",
    intro: "Hotels, resorts, showrooms and malls, shown in photoreal 3D for investors, brands and guests.",
    short: "Hotels, resorts, showrooms and malls before they open.",
    heroLabel: "Hotel lobby render",
    reasons: [
      { title: "Investor ready", text: "Visuals that make a feasibility study feel real." },
      { title: "Brand true", text: "Matched to brand standards and fit-out guides." },
      { title: "Pre-opening sales", text: "Sell memberships, suites and leases before opening day." },
      { title: "Every channel", text: "Print, web, booking portals and social media." },
    ],
    packages: [
      { name: "Investor deck", text: "[6] hero renders and an aerial.", price: "From [PRICE]" },
      { name: "Pre-opening kit", text: "Renders, a film and a 360° tour.", price: "From [PRICE]" },
      { name: "Leasing kit", text: "Retail unit and mall visuals for leasing teams.", price: "From [PRICE]" },
    ],
    faqs: [
      { q: "Can you follow brand standards?", a: "Yes. Share the brand guide and we follow it." },
      { q: "Do you do aerial and masterplan views?", a: "Yes, including dusk and night aerials." },
      { q: "Can we use the visuals on booking sites?", a: "Yes. We deliver sizes for each portal." },
      { q: "Do you sign an NDA?", a: "Yes, on request." },
    ],
    ctaTitle: "Opening soon?",
    ctaText: "Send your drawings and opening date. We reply with a plan and price within [24] hours.",
  },
];

const marketFaqs = (currency: string) => [
  { q: "How do we pay?", a: `By card or bank wire, in ${currency}. [Confirm payment terms.]` },
  { q: "What files do you need?", a: "Revit, SketchUp, 3ds Max, AutoCAD, Rhino or PDF drawings, plus reference images." },
  { q: "How do revisions work?", a: "Two rounds of changes are included on every image, with clear markup." },
  { q: "Do you work with small firms?", a: "Yes. We work with one-person studios and large developers alike." },
];

const marketPrices = (sym: string) => [
  { name: "Exterior render", price: `${sym}[000]`, text: "Per image. Day or dusk, landscape and people." },
  { name: "Interior render", price: `${sym}[000]`, text: "Per image. Fully styled room." },
  { name: "Walkthrough film", price: `${sym}[000]`, text: "Per 60 seconds of film." },
];

export const markets: Market[] = [
  {
    slug: "usa", country: "United States", currency: "USD", currencySymbol: "$",
    title: "3D rendering for US architects and developers",
    intro: "Photoreal renders and walkthroughs from our studio in India: US-hours calls, prices in USD, and drafts in your inbox by morning.",
    hours: "Calls from [8 AM to 12 PM] Eastern. Your evening brief is worked on overnight.",
    timeline: [{ label: "You send the brief", time: "5:00 PM ET" }, { label: "Our studio starts work", time: "3:30 AM IST" }, { label: "Drafts in your inbox", time: "9:00 AM ET" }],
    prices: marketPrices("$"), faqs: marketFaqs("USD"),
  },
  {
    slug: "uk", country: "United Kingdom", currency: "GBP", currencySymbol: "£",
    title: "3D rendering for UK architects and developers",
    intro: "Photoreal renders and walkthroughs from our studio in India: UK-hours calls, prices in GBP, and drafts ready the next morning.",
    hours: "Calls from [9 AM to 1 PM] UK time. Briefs sent by the afternoon are worked on overnight.",
    timeline: [{ label: "You send the brief", time: "5:00 PM GMT" }, { label: "Our studio starts work", time: "9:00 AM IST" }, { label: "Drafts in your inbox", time: "9:00 AM GMT" }],
    prices: marketPrices("£"), faqs: marketFaqs("GBP"),
  },
  {
    slug: "uae", country: "United Arab Emirates", currency: "AED", currencySymbol: "AED ",
    title: "3D rendering for UAE developers and architects",
    intro: "Photoreal renders, walkthroughs and Interactive VR for Dubai and Abu Dhabi launches, with prices in AED and only 1.5 hours of time difference.",
    hours: "Same working day: our hours overlap almost fully with Gulf time.",
    timeline: [{ label: "You send the brief", time: "10:00 AM GST" }, { label: "Our studio starts work", time: "11:30 AM IST" }, { label: "Drafts in your inbox", time: "[Next day] GST" }],
    prices: marketPrices("AED "), faqs: marketFaqs("AED"),
  },
  {
    slug: "australia", country: "Australia", currency: "AUD", currencySymbol: "A$",
    title: "3D rendering for Australian architects and developers",
    intro: "Photoreal renders and walkthroughs from our studio in India: prices in AUD and drafts ready by your next morning.",
    hours: "Calls from [2 PM to 6 PM] AEST. Afternoon briefs are worked on while you sleep.",
    timeline: [{ label: "You send the brief", time: "4:00 PM AEST" }, { label: "Our studio starts work", time: "11:30 AM IST" }, { label: "Drafts in your inbox", time: "9:00 AM AEST" }],
    prices: marketPrices("A$"), faqs: marketFaqs("AUD"),
  },
  {
    slug: "canada", country: "Canada", currency: "CAD", currencySymbol: "C$",
    title: "3D rendering for Canadian architects and developers",
    intro: "Photoreal renders and walkthroughs from our studio in India: prices in CAD and drafts in your inbox by morning.",
    hours: "Calls from [8 AM to 12 PM] Eastern. Your evening brief is worked on overnight.",
    timeline: [{ label: "You send the brief", time: "5:00 PM ET" }, { label: "Our studio starts work", time: "3:30 AM IST" }, { label: "Drafts in your inbox", time: "9:00 AM ET" }],
    prices: marketPrices("C$"), faqs: marketFaqs("CAD"),
  },
];

export const team: TeamMember[] = [
  { name: "[Name]", role: "Founder and Creative Director", photo: null },
  { name: "[Name]", role: "Head of 3D", photo: null },
  { name: "[Name]", role: "Real-time and VR Lead", photo: null },
  { name: "[Name]", role: "Client Success Manager", photo: null },
];

export const testimonial: Testimonial = {
  text: "[Client quote about the quality of the renders, the speed of delivery and the sales result.]",
  name: "[Client name]",
  role: "[Role, Company, City, Country]",
};

export const landingPages: LandingPage[] = [
  {
    slug: "developer-launch",
    campaign: "[Campaign name]",
    eyebrow: "For real estate developers · [Campaign name]",
    title: "Sell your flats before construction starts",
    offer: "Launch kit: [8] photoreal renders, a [60]-second walkthrough and an Interactive VR sales tool, delivered in [X] weeks.",
    subline: "Reply within [24] hours. Free sample angle for the first [10] developers this month.",
    ticks: ["[000]+ projects delivered", "Fixed price, no surprises", "Two rounds of changes included"],
    reasons: [
      { title: "Book flats from day one", text: "Photoreal visuals let buyers commit before the show flat exists." },
      { title: "Stand out at expos", text: "An Interactive VR walk-through draws crowds to your stall." },
      { title: "Ready for every channel", text: "Brochure, hoarding, portal, Reels and ads from one 3D model." },
    ],
    faqs: [
      { q: "What is included in the launch kit?", a: "[8] renders, a [60]-second walkthrough film and an Interactive VR sales tool. [Confirm.]" },
      { q: "How long does it take?", a: "[X] weeks from complete drawings. [Confirm.]" },
      { q: "Is this offer limited?", a: "The free sample angle is for the first [10] developers this month." },
    ],
    quote: { text: "[Developer quote about faster bookings after launch.]", name: "[Client name]", role: "[Role, Company, City]" },
    closingTitle: "Your launch date is set. Are your visuals?",
    background: null,
  },
];
