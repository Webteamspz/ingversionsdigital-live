const CALENDLY = "https://calendly.com/ingversionsdigital/30min";

const projectAssure = ["Free 30-minute call", "Price agreed before we start", "No long contract"];

export const servicePageCopy = {
  secondaryCta: { label: "See pricing", href: "/pricing" },
  assure: ["Free 30-minute call", "First test build free", "No long contract"],
  includedEyebrow: "What you get",
  topicsLabel: "Also covers",
  fitEyebrow: "Is this for you?",
  fitHeading: "Who this works for",
  fitYes: "A good fit",
  fitNo: "Not yet",
  pricingEyebrow: "Pricing",
  seeAllPricing: "See full pricing",
  exploreEyebrow: "Keep exploring",
  exploreHeading: "Related services and reading",
  readingHeading: "Related reading",
  urlBase: "ingversionsdigital.com",
};

export default {
  "ab-testing": {
    eyebrow: "Experimentation",
    title: "A/B Testing",
    h1: "A/B Testing for Shopify Stores",
    keywords: [
      "Split testing",
      "Conversion rate optimization",
      "Shopify CRO",
      "Hypothesis-driven",
      "Variant design",
      "Test QA",
      "Data-backed decisions",
    ],
    intro:
      "Stop guessing what your visitors want. We research, design, build and run structured A/B tests on your Shopify store, then build the winners into your theme.",
    seoKeywords: [
      "A/B testing services",
      "Shopify A/B testing",
      "split testing",
      "conversion rate optimization",
      "CRO agency",
      "ecommerce experimentation",
      "A/B testing agency Surat",
      "A/B testing company India",
      "CRO agency Surat",
      "CRO agency Gujarat",
      "best A/B testing agency",
    ],
    seoTitle: "A/B Testing & CRO Experiments for Shopify | Ingversions",
    seoDescription:
      "A/B testing agency in Surat, India for Shopify and ecommerce brands: research-led hypotheses, designed and coded variants, full QA and clear results.",
    showResults: true,
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "Simple monthly plans",
    pricingSub:
      "Choose by how many tests you want to run each month. Every plan includes strategy, test builds, full QA and reporting.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What's included",
    included: [
      {
        title: "Research & hypotheses",
        desc: "We study your data and how shoppers use the store to find what's holding conversions back, then turn it into testable ideas.",
      },
      {
        title: "Designed variants",
        desc: "Every variant is designed in Figma for mobile and desktop before a line of code is written.",
      },
      {
        title: "Clean test builds",
        desc: "Variants are coded, reviewed, kept in Git and set up in your testing tool.",
      },
      {
        title: "QA before launch",
        desc: "Each test is checked across devices and browsers so the data you collect is trustworthy.",
      },
      {
        title: "Loom walkthroughs",
        desc: "You get a recorded walkthrough of every test, so you always know what changed and why.",
      },
      {
        title: "Clear reporting",
        desc: "Results are reported in plain language, with a recommendation on what to ship next.",
      },
    ],
    posts: [
      {
        slug: "multivariate-vs-ab-testing",
        title: "Multivariate vs A/B Testing: When to Use Which",
      },
      {
        slug: "how-long-to-run-ab-test",
        title: "How Long Should You Run an A/B Test? A Practical Framework",
      },
      {
        slug: "calculate-statistical-significance",
        title: "How to Calculate Statistical Significance in Tests",
      },
      {
        slug: "sample-ratio-mismatch-ab-testing",
        title: "Sample Ratio Mismatch: The Silent A/B Test Killer",
      },
      {
        slug: "reading-ab-test-results-without-fooling-yourself",
        title: "Reading A/B Test Results Without Fooling Yourself",
      },
      { slug: "ab-testing-mistakes-cost-money", title: "A/B Testing Mistakes That Cost You Money" },
    ],
    faqHeading: "A/B Testing FAQs",
    faq: [
      {
        q: "What is A/B testing on a Shopify store?",
        a: "A/B testing shows two versions of a page, such as the current product page and a changed one, to different visitors at the same time, then compares how many of each group buy. The version that converts better wins and goes live for everyone. It replaces guesswork with measured results from your own shoppers.",
      },
      {
        q: "How long does an A/B test run?",
        a: "Until it reaches enough traffic and conversions to give a reliable answer. We agree the target before launch, so tests aren't stopped early on a lucky streak.",
      },
      {
        q: "Will testing slow down my store?",
        a: "Variants are built to be lightweight and are QA'd before launch, so visitors get a fast, flicker-free experience.",
      },
      {
        q: "Which testing tools do you use?",
        a: "We work in your existing testing tool, such as Convert, or help you choose and set one up.",
      },
      {
        q: "What happens when a test wins?",
        a: "We recommend the winner, and can build it permanently into your theme so the gain sticks.",
      },
    ],
  },
  "shopify-development": {
    eyebrow: "Shopify & Shopify Plus",
    title: "Shopify Development",
    h1: "Custom Shopify Development",
    keywords: [
      "Shopify themes",
      "Shopify Plus",
      "Custom sections",
      "Store speed",
      "Theme customization",
      "No page builders",
    ],
    intro:
      "Custom Shopify themes and features built natively for speed and conversions. No page builders, no bloat: just a store that's fast, flexible and easy for your team to run.",
    seoKeywords: [
      "Shopify development",
      "Shopify developer",
      "custom Shopify theme",
      "Shopify Plus development",
      "Shopify theme customization",
      "Shopify speed optimization",
      "Shopify developer Surat",
      "Shopify agency Surat",
      "Shopify development company Gujarat",
      "Shopify development agency India",
      "Shopify experts",
    ],
    seoTitle: "Shopify Development & Custom Themes | Ingversions Digital",
    seoDescription:
      "Shopify and Shopify Plus development agency in Surat, India: custom themes, sections and features built for speed, conversions and easy editing.",
    flow: "shopify",
    pricing: "engagement",
    assure: projectAssure,
    pricingHeading: "Pricing that fits the project",
    pricingSub:
      "Every project is quoted to its scope. Choose the engagement that suits how you like to work.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What's included",
    included: [
      {
        title: "Custom themes",
        desc: "Themes designed for your brand and built natively in Shopify.",
      },
      {
        title: "Theme sections",
        desc: "Reusable sections your team can edit in the theme editor without a developer.",
      },
      {
        title: "Store features",
        desc: "Custom functionality built to fit how your store actually sells.",
      },
      {
        title: "Speed & performance",
        desc: "Lean code and optimized images so pages load fast on every device.",
      },
      {
        title: "Shopify Plus",
        desc: "Support for Plus stores, from checkout customization to multi-store setups.",
      },
      {
        title: "Handover & support",
        desc: "A full handover when we launch, and ongoing support when you need it.",
      },
    ],
    posts: [
      {
        slug: "optimizing-shopify-core-web-vitals",
        title: "Optimizing Shopify Core Web Vitals for SEO",
      },
      {
        slug: "shopify-technical-seo-checklist",
        title: "Shopify SEO: A Technical Checklist for 2026",
      },
      {
        slug: "shopify-store-speed-optimization-checklist",
        title: "Speeding Up Your Shopify Store: A Practical Checklist",
      },
      {
        slug: "migrating-to-shopify-plus",
        title: "Migrating to Shopify Plus: What You Need to Know",
      },
      {
        slug: "headless-shopify-is-it-right-for-your-brand",
        title: "Headless Shopify: Is It Right for Your Brand?",
      },
      {
        slug: "shopify-theme-customizations-boost-sales",
        title: "5 Shopify Theme Customizations That Boost Sales",
      },
      {
        slug: "shopify-canvas-ai-store-builder",
        title: "Shopify Canvas: Build Your Store by Chatting With AI",
      },
      { slug: "shopify-canvas-first-look", title: "Inside Shopify Canvas: A Hands-On First Look" },
      {
        slug: "shopify-canvas-vs-theme-editor",
        title: "Shopify Canvas vs the Theme Editor: What Actually Changes?",
      },
    ],
    related: {
      heading: "More on Shopify development",
      links: [
        {
          label: "Shopify development company in India",
          href: "/shopify-development-company-india",
        },
        { label: "Shopify Plus development and QA", href: "/shopify-plus-development-qa" },
        { label: "Shopify CRO agency", href: "/shopify-cro-agency" },
        { label: "Case studies", href: "/case-studies" },
      ],
    },
    faqHeading: "Shopify Development FAQs",
    faq: [
      {
        q: "What does Shopify development include?",
        a: "Shopify development is building and changing the parts of a Shopify store that the theme editor cannot: custom theme sections, product page layouts, Liquid templates, app integrations and speed fixes. We build natively in Shopify, without page builders, so the store stays fast and your team can still edit it.",
      },
      {
        q: "Can you work on my existing theme?",
        a: "Yes. We can extend and improve your current theme, or build a new one if that's the better long-term option.",
      },
      {
        q: "Do you use page builders?",
        a: "No. We build natively in Shopify, which keeps your store faster and easier to maintain.",
      },
      {
        q: "Will I be able to edit the store myself?",
        a: "Yes. We build editable sections so your team can update content without touching code.",
      },
      {
        q: "Do you work with Shopify Plus?",
        a: "Yes, we build for both standard Shopify and Shopify Plus stores.",
      },
      {
        q: "How much does Shopify development cost?",
        a: "Small jobs fit a block of hours: 20 hours is $600 and 50 hours is $1,400, valid for 90 days. Fixed-price Shopify projects, such as theme builds, migrations and speed fixes, start at $1,500. We agree the price before we start.",
      },
      {
        q: "Do you work with stores in the US and the UK?",
        a: "Yes. We take on ecommerce brands in the US, the UK and India. Our team is based in Surat, India, and calls are online.",
      },
    ],
  },
  "quality-assurance": {
    eyebrow: "Ship With Confidence",
    title: "Quality Assurance",
    h1: "Shopify & Website Quality Assurance",
    keywords: [
      "Cross-browser testing",
      "Mobile testing",
      "Bug reporting",
      "Checkout testing",
      "Regression testing",
      "Release sign-off",
    ],
    intro:
      "End-to-end QA for Shopify and ecommerce sites that catches bugs before your customers do. We test every page, flow and device that matters, log what's broken and retest every fix before it goes live.",
    seoKeywords: [
      "Shopify QA testing",
      "website quality assurance",
      "cross-browser testing",
      "ecommerce QA",
      "regression testing",
      "mobile testing",
      "QA testing company Surat",
      "Shopify QA services India",
      "website testing services Gujarat",
      "ecommerce QA agency",
    ],
    seoTitle: "Website & Shopify Quality Assurance | Ingversions Digital",
    seoDescription:
      "Shopify and website QA testing from Surat, India: cross-device testing, clear bug reports and verified fixes before launch, for brands worldwide.",
    flow: "qa",
    pricing: "engagement",
    assure: projectAssure,
    pricingHeading: "Pricing that fits the project",
    pricingSub:
      "Every project is quoted to its scope. Choose the engagement that suits how you like to work.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What's included",
    included: [
      {
        title: "Test planning",
        desc: "We map the pages, flows and features that need checking before anything is tested.",
      },
      {
        title: "Cross-device testing",
        desc: "Testing across the browsers and devices your visitors actually use.",
      },
      {
        title: "Functional testing",
        desc: "Every flow, from browsing to checkout, checked against a clear checklist.",
      },
      {
        title: "Clear bug reports",
        desc: "Each issue is logged with screenshots and steps to reproduce.",
      },
      {
        title: "Fix verification",
        desc: "Every fix is retested before it's closed, so nothing slips through.",
      },
      {
        title: "Release sign-off",
        desc: "A final check and approval before your changes go live.",
      },
    ],
    posts: [
      {
        slug: "accessibility-testing-wcag-ecommerce",
        title: "Accessibility Testing: WCAG Compliance for E-commerce Sites",
      },
      {
        slug: "qa-checklist-before-launching-store",
        title: "Essential QA Checklists Before Launching Your Store",
      },
      {
        slug: "regression-testing-shopify-releases",
        title: "Regression Testing Strategies for Frequent Shopify Releases",
      },
      {
        slug: "cross-browser-testing-nightmares",
        title: "Cross-Browser Testing Nightmares and How to Avoid Them",
      },
      {
        slug: "prelaunch-qa-process-that-scales",
        title: "Building a Pre-Launch QA Process That Scales",
      },
      {
        slug: "automated-ui-testing-ecommerce",
        title: "Automated UI Testing for E-commerce Websites",
      },
    ],
    faqHeading: "Quality Assurance FAQs",
    faq: [
      {
        q: "What is website quality assurance (QA)?",
        a: "Quality assurance is checking a website or new feature before customers see it: every page, form, cart and checkout step, across the browsers and devices people actually use. Each bug is logged with steps to reproduce it, fixed, and retested, so problems are caught before they cost sales.",
      },
      {
        q: "Can you QA work built by another team?",
        a: "Yes. We can test any site or feature, whoever built it, and report back to your developers.",
      },
      {
        q: "Which devices do you test on?",
        a: "We agree a device and browser list based on your visitors, covering mobile, tablet and desktop.",
      },
      {
        q: "Do you fix the bugs you find?",
        a: "We can. Our developers can fix issues directly, or we hand clear reports to your team.",
      },
      {
        q: "Do you QA A/B tests?",
        a: "Yes, every test we run is QA'd before launch, and we can QA tests built by others too.",
      },
      {
        q: "How much does QA cost?",
        a: "For Shopify stores, a block of 20 hours is $600 and 50 hours is $1,400, valid for 90 days. For one release or launch we can quote a fixed price. QA is already included in every A/B testing plan.",
      },
    ],
  },
  "wordpress-development": {
    eyebrow: "Custom Builds",
    title: "WordPress Development",
    h1: "Custom WordPress Development",
    keywords: [
      "Custom WordPress themes",
      "Gutenberg blocks",
      "Site speed",
      "Responsive design",
      "WordPress support",
    ],
    intro:
      "Custom WordPress themes and sites built for performance and easy editing. A fast, secure site your team can update without fighting the editor.",
    seoKeywords: [
      "WordPress development",
      "custom WordPress theme",
      "WordPress developer",
      "Gutenberg blocks",
      "WordPress speed optimization",
    ],
    seoTitle: "Custom WordPress Development | Ingversions Digital",
    seoDescription:
      "Custom WordPress development: fast, secure themes and Gutenberg blocks your team can edit easily, built for SEO and Core Web Vitals, with full QA before launch.",
    flow: "wordpress",
    pricing: "engagement",
    assure: projectAssure,
    hidePrices: true,
    pricingHeading: "Pricing that fits the project",
    pricingSub:
      "Every project is quoted to its scope. Choose the engagement that suits how you like to work.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What's included",
    included: [
      {
        title: "Custom themes",
        desc: "Themes designed for your brand and built from the ground up.",
      },
      {
        title: "Easy editing",
        desc: "Flexible blocks and layouts your team can manage without a developer.",
      },
      { title: "Speed & performance", desc: "Lean, well-structured code so pages load fast." },
      {
        title: "Responsive design",
        desc: "Every page built to work across mobile, tablet and desktop.",
      },
      {
        title: "Plugins & integrations",
        desc: "The plugins and tools you need, set up and kept to a minimum.",
      },
      { title: "Launch & support", desc: "A smooth go-live, plus ongoing support and updates." },
    ],
    faqHeading: "WordPress Development FAQs",
    faq: [
      {
        q: "What is custom WordPress development?",
        a: "Custom WordPress development means building a theme and page blocks for your site specifically, instead of using a generic theme or a heavy page builder. The result loads faster, looks exactly as designed, and gives your team simple editing controls for the content they change most.",
      },
      {
        q: "Can you redesign my existing WordPress site?",
        a: "Yes. We can rebuild or refresh your current site while keeping your content.",
      },
      {
        q: "Will I be able to update content myself?",
        a: "Yes. We build editable blocks and layouts so your team stays in control.",
      },
      {
        q: "Do you use page builders?",
        a: "We build custom themes, which keeps the site faster and easier to maintain.",
      },
      {
        q: "Do you offer support after launch?",
        a: "Yes, we can handle updates, fixes and new features after go-live.",
      },
      {
        q: "How much does a WordPress site cost?",
        a: "Every project is quoted to its scope, and we agree the price before we start. Show us your site on a free 30-minute call and we'll tell you what it takes.",
      },
    ],
  },
  "landing-page-personalization": {
    eyebrow: "Personalization",
    title: "Landing Page Personalization",
    h1: "Landing Page Personalization for Ecommerce",
    keywords: [
      "Dynamic content",
      "Audience targeting",
      "Ad-to-page matching",
      "Landing page design",
      "Conversion lift",
    ],
    intro:
      "Ecommerce landing pages that adapt to who's visiting. We tailor messaging, offers and layouts to each audience so more of your traffic turns into customers.",
    seoKeywords: [
      "landing page personalization",
      "personalized landing pages",
      "Shopify personalization",
      "ad to landing page match",
      "conversion optimization",
    ],
    seoTitle: "Landing Page Personalization | Ingversions Digital",
    seoDescription:
      "Landing page personalization for Shopify and ecommerce brands: messaging, offers and layouts matched to each audience and ad, A/B tested to lift conversions.",
    flow: "landing-page",
    pricing: "engagement",
    pricingHeading: "Pricing that fits the project",
    pricingSub:
      "Every project is quoted to its scope. Choose the engagement that suits how you like to work.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What's included",
    included: [
      {
        title: "Audience mapping",
        desc: "We identify the audiences and traffic sources worth tailoring pages for.",
      },
      {
        title: "Tailored messaging",
        desc: "Headlines, offers and proof matched to what each audience cares about.",
      },
      {
        title: "Page design",
        desc: "Landing pages designed for phones first, with one clear action to take.",
      },
      {
        title: "Dynamic content",
        desc: "Content that changes based on campaign, source or visitor type.",
      },
      {
        title: "Testing",
        desc: "Personalized pages tested against your default page to see which one sells more.",
      },
      { title: "Ongoing optimization", desc: "We keep refining pages as results come in." },
    ],
    posts: [
      {
        slug: "personalization-tactics-lift-conversions",
        title: "Personalization Tactics That Actually Lift Conversion Rate",
      },
      {
        slug: "psychology-high-converting-landing-pages",
        title: "The Psychology of High-Converting Landing Pages",
      },
      { slug: "designing-product-pages-that-sell", title: "Designing Product Pages That Sell" },
      {
        slug: "micro-commitments-better-funnels",
        title: "Micro-Commitments: The Secret to Better Funnels",
      },
    ],
    faqHeading: "Personalization FAQs",
    faq: [
      {
        q: "What is landing page personalization?",
        a: "Landing page personalization changes what a visitor sees based on who they are or where they came from, such as matching the headline and offer to the ad they clicked. Visitors see a page that matches their reason for arriving. That often helps sales, but not every time, so we A/B test each change to find out.",
      },
      {
        q: "What can be personalized?",
        a: "Headlines, images, offers, layouts and calls to action, based on campaign, traffic source or visitor type.",
      },
      {
        q: "Does this work with my ads?",
        a: "Yes. We can match landing pages to your ad campaigns so the message carries through from click to page.",
      },
      {
        q: "How do you know it's working?",
        a: "We test personalized pages against your default page, so every change is measured.",
      },
      {
        q: "Do I need a new website?",
        a: "No. Personalized pages can be built on your existing Shopify or WordPress site.",
      },
    ],
  },

  "shopify-cro-agency": {
    eyebrow: "Shopify CRO Agency",
    title: "Shopify CRO Agency for DTC Brands",
    keywords: [
      "Shopify CRO",
      "Conversion rate optimization",
      "A/B testing",
      "Shopify Plus",
      "Product page testing",
      "Checkout optimization",
    ],
    intro:
      "You're paying for traffic that doesn't convert. We're a Shopify CRO (conversion rate optimization) agency that finds why, tests the fix, and ships the winners into your theme, so your existing ad spend brings in more revenue.",
    seoKeywords: [
      "Shopify CRO agency",
      "conversion rate optimization agency",
      "conversion rate optimization services",
      "Shopify conversion rate optimization",
      "ecommerce CRO agency",
      "Shopify Plus CRO",
      "CRO services",
      "CRO agency in Surat",
      "CRO agency Gujarat",
      "CRO agency India",
      "best Shopify CRO agency",
    ],
    seoTitle: "Shopify CRO Agency for DTC Brands | Ingversions",
    seoDescription:
      "Shopify CRO agency for DTC brands. We research, design, build and QA your A/B tests. 52 tests run for Rapid Radios. Your first test build is free.",
    showResults: true,
    fit: {
      yes: [
        "Your store is on Shopify or Shopify Plus.",
        "You get about 30,000 sessions a month or more.",
        "You pay for traffic and want more sales from it.",
        "You want proof before a change goes live for everyone.",
      ],
      no: [
        "You have fewer sessions. Start with an audit or development work instead.",
        "You want a full redesign without testing it.",
        "You need a promise that every test wins. Nobody can honestly give that.",
      ],
    },
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "CRO plans with clear prices",
    pricingSub:
      "Pick the testing speed that fits your traffic. Every plan includes full QA on every test.",
    cta: { label: "Claim Your Free Test Build", href: CALENDLY },
    includedHeading: "What you get from our CRO program",
    included: [
      {
        title: "Conversion research",
        desc: "Analytics, heatmaps, session recordings and reviews to find where shoppers drop off and why.",
      },
      {
        title: "Prioritized test roadmap",
        desc: "Ideas ranked by expected impact and effort, so the biggest wins get tested first.",
      },
      {
        title: "Figma variant designs",
        desc: "Every variation designed for mobile and desktop before any code is written.",
      },
      {
        title: "Clean test builds",
        desc: "Variants coded, pushed to Git and set up in your testing tool.",
      },
      {
        title: "Full QA on every test",
        desc: "Checked across devices and browsers so your data can be trusted.",
      },
      {
        title: "Winners shipped",
        desc: "Winning variations built permanently into your Shopify theme so the lift sticks.",
      },
    ],
    related: {
      heading: "Proof and next steps",
      links: [
        {
          label: "Rapid Radios case study: 52 A/B tests",
          href: "/case-studies/rapid-radios-shopify-cro-case-study",
        },
        {
          label: "Ruff Greens case study: 54 A/B tests",
          href: "/case-studies/ruff-greens-shopify-cro-case-study",
        },
        { label: "CRO agency for UK brands", href: "/shopify-cro-agency-uk" },
        { label: "CRO agency in India", href: "/shopify-cro-agency-india" },
        { label: "Free A/B test calculator", href: "/ab-test-calculator" },
      ],
    },
    posts: [
      {
        slug: "cro-agency-cost",
        title: "How Much Does a CRO Agency Cost in the US, UK and India?",
      },
      {
        slug: "shopify-conversion-rate-benchmarks",
        title: "What Is a Good Shopify Conversion Rate in 2026?",
      },
    ],
    faqHeading: "Shopify CRO FAQs",
    faq: [
      {
        q: "What is Shopify CRO?",
        a: "Shopify CRO (conversion rate optimization) means getting more of the people who already visit your store to buy. You find where shoppers drop off, test a change against the current page, and keep it only if it wins.",
      },
      {
        q: "What does a Shopify CRO agency actually do?",
        a: "We find where your store loses buyers, test fixes with A/B tests, and keep the changes that measurably lift conversions and revenue.",
      },
      {
        q: "How much traffic do I need?",
        a: "About 30,000 sessions a month for reliable A/B test results. Below that, start with an audit or development work. Our free A/B test calculator shows how long a test would take on your store.",
      },
      {
        q: "Do you work with Shopify Plus?",
        a: "Yes, we work with both Shopify and Shopify Plus stores.",
      },
      {
        q: "Is the first test really free?",
        a: "Yes. We design, build and QA your first test at no cost, so you can judge our work before you pay.",
      },
      {
        q: "How much does a Shopify CRO agency cost?",
        a: "Our plans start at $999 a month. That includes 4 A/B tests, up to 15 hours of Shopify development and full QA. Bigger plans run 6 or 8 tests a month. Your first test build is free.",
      },
      {
        q: "What results have you had?",
        a: "On Rapid Radios we ran 52 A/B tests, and 11 won at 95% confidence or higher. The strongest one raised mobile conversion rate from 0.93% to 1.31%. On Ruff Greens we ran 54 tests, and the best one raised desktop conversion rate from 6.21% to 7.45%. Both case studies show the designs and the test reports.",
      },
      {
        q: "How long does CRO take to show results?",
        a: "Usually 2 to 4 weeks for a first signal and 6 to 8 weeks for stronger confidence, depending on your traffic. We suggest planning for 3 months.",
      },
      {
        q: "Do I have to sign a long contract?",
        a: "No. There is no long contract. You can cancel with 30 days' notice.",
      },
      {
        q: "Do you work with stores in the US and the UK?",
        a: "Yes. We take on ecommerce brands in the US, the UK and India. Our team is based in Surat, India. Calls are online, and you get a recorded Loom walkthrough of every test idea before we build it.",
      },
    ],
  },
  "shopify-agency-surat": {
    eyebrow: "Shopify Agency in Surat",
    title: "Shopify Agency in Surat",
    h1: "Shopify Development & CRO Agency in Surat",
    keywords: [
      "Shopify development",
      "Shopify CRO",
      "A/B testing",
      "Shopify Plus",
      "Store speed",
      "Meet in person",
    ],
    intro:
      "A Shopify agency based in Sachin, Surat that builds custom stores and then keeps improving them with A/B tests. Surat brands can meet the team in person; brands anywhere else work with us online.",
    seoKeywords: [
      "Shopify agency Surat",
      "Shopify development company Surat",
      "Shopify developer Surat",
      "Shopify experts Surat",
      "Shopify website development Surat",
      "ecommerce website development Surat",
      "CRO agency in Surat",
      "Shopify agency Gujarat",
    ],
    seoTitle: "Shopify Development Company in Surat | Ingversions Digital",
    seoDescription:
      "Shopify development and CRO agency in Sachin, Surat: custom Shopify and Shopify Plus stores, A/B testing and full QA. Meet us in person or book a free call.",
    flow: "shopify",
    pricing: "engagement",
    pricingHeading: "Pricing that fits the project",
    pricingSub:
      "Every project is quoted to its scope. Choose the engagement that suits how you like to work.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What a Surat Shopify agency should give you",
    included: [
      {
        title: "Custom Shopify stores",
        desc: "Themes and sections built natively in Shopify, with no page builders, so the store stays fast.",
      },
      {
        title: "Shopify Plus work",
        desc: "Checkout customisation, multi-store setups and migrations for brands that have outgrown basic Shopify.",
      },
      {
        title: "A/B testing after launch",
        desc: "We don't stop at go-live: we test changes on your real traffic and keep only what lifts sales.",
      },
      {
        title: "Full QA on every build",
        desc: "Every page and test checked across devices and browsers before your customers see it.",
      },
      {
        title: "Speed and Core Web Vitals",
        desc: "Lean code and optimised images so the store loads fast on mobile data, not just office Wi-Fi.",
      },
      {
        title: "A team you can meet",
        desc: "Our office is in Kansad, Sachin, Surat 394230. Surat businesses can sit with the team that builds their store.",
      },
    ],
    related: {
      heading: "Services and results",
      links: [
        { label: "Custom Shopify development", href: "/shopify-development" },
        { label: "Shopify CRO agency", href: "/shopify-cro-agency" },
        { label: "Shopify Plus development and QA", href: "/shopify-plus-development-qa" },
        { label: "Shopify CRO and A/B testing case studies", href: "/case-studies" },
      ],
    },
    faqHeading: "Shopify Agency in Surat: FAQs",
    faq: [
      {
        q: "Where is your office in Surat?",
        a: "Our office is at 2599, Shiv Krupa Association, Kansad, Sachin, Surat 394230, Gujarat. Surat businesses are welcome to meet us in person; book a call first so the right people are there.",
      },
      {
        q: "Do you only work with Surat businesses?",
        a: "No. We work with brands in Surat, across India and worldwide. Being local just means Surat clients can also meet us face to face.",
      },
      {
        q: "What is the difference between you and a regular Shopify development company?",
        a: "Most Shopify development companies hand over the store at launch. We build the store and then run A/B tests on it, so changes are kept only when they measurably lift conversions.",
      },
      {
        q: "Can you work on my existing Shopify store?",
        a: "Yes. We can extend and fix your current theme, speed it up, or build a new theme if that is the better long-term option.",
      },
      {
        q: "How much does Shopify development cost?",
        a: "Small jobs fit a block of hours: 20 hours is $600 and 50 hours is $1,400, valid for 90 days. Fixed-price Shopify projects, such as theme builds, migrations and speed fixes, start at $1,500. We agree the price before we start.",
      },
    ],
  },
  "shopify-development-company-india": {
    eyebrow: "Shopify Development in India",
    title: "Shopify Development Company in India",
    keywords: [
      "Custom Shopify themes",
      "Shopify Plus",
      "D2C stores",
      "Store speed",
      "A/B testing",
      "Full QA",
    ],
    intro:
      "We are a Shopify development company in Surat, India. We build custom Shopify stores and sections for D2C brands, check every page before launch, and can keep improving the store with A/B tests.",
    seoKeywords: [
      "Shopify development company in India",
      "Shopify agency India",
      "Shopify developer India",
      "Shopify experts India",
      "Shopify website development India",
      "D2C Shopify development",
      "Shopify Plus agency India",
    ],
    seoTitle: "Shopify Development Company in India | Ingversions",
    seoDescription:
      "Shopify development company in India for D2C brands. Custom themes with no page builders, full QA before launch, and A/B testing after. Free 30-minute call.",
    showResults: true,
    flow: "shopify",
    fit: {
      yes: [
        "You sell your own products and want a store that fits your brand.",
        "Your theme is slow, or your team can't edit it without a developer.",
        "You want the same team to build the store and then test it.",
      ],
      no: [
        "You need a store live this week from a ready-made theme. You can set that up yourself in Shopify.",
        "You only need one app installed. The app's own support team can help you faster.",
      ],
    },
    pricing: "engagement",
    pricingHeading: "Pricing that fits the project",
    pricingSub:
      "Every project is quoted to its scope. Choose the engagement that suits how you like to work.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What we build for D2C brands",
    included: [
      {
        title: "Custom Shopify themes",
        desc: "Designed for your brand and built natively in Shopify, with no page builders.",
      },
      {
        title: "Sections your team can edit",
        desc: "Reusable sections for the theme editor, so you can change a page without a developer.",
      },
      {
        title: "Product, cart and store features",
        desc: "Custom features built around how your store sells.",
      },
      {
        title: "Speed on mobile",
        desc: "Lean code and optimised images, so pages load fast on mobile data.",
      },
      {
        title: "Full QA before launch",
        desc: "Every page checked across devices and browsers before your customers see it.",
      },
      {
        title: "A/B testing after launch",
        desc: "We test changes on real traffic and keep only what raises sales.",
      },
    ],
    related: {
      heading: "Services and results",
      links: [
        { label: "Custom Shopify development", href: "/shopify-development" },
        { label: "CRO agency in India for D2C brands", href: "/shopify-cro-agency-india" },
        { label: "Shopify agency in Surat: meet us in person", href: "/shopify-agency-surat" },
        { label: "Shopify Plus development and QA", href: "/shopify-plus-development-qa" },
        { label: "Case studies", href: "/case-studies" },
      ],
    },
    faqHeading: "Shopify Development in India: FAQs",
    faq: [
      {
        q: "How much does Shopify development cost in India?",
        a: "It depends on the scope: how many page types you need, which features are custom, and whether you are moving from another platform. We quote every project after a free 30-minute call. You can choose a fixed project price, a block of hours or a monthly retainer.",
      },
      {
        q: "What does Shopify itself cost in India?",
        a: "Shopify's India price list starts at ₹1,994 a month for Basic, ₹7,447 for Grow and ₹30,164 for Advanced when you pay monthly. Paying yearly costs less. Shopify Plus starts at ₹1,75,000 a month. We checked these on December 29, 2026.",
      },
      {
        q: "Can I use Shopify Payments in India?",
        a: "Not yet. India is not on Shopify's list of supported countries, so you connect an Indian payment provider instead. Shopify then adds a fee to each order: 2% on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus. Count this in your margins before you choose a plan.",
      },
      {
        q: "What should an Indian D2C store check before launch?",
        a: "Place real test orders on a phone. Check that UPI, cards and cash on delivery all work, that GST is right on the order, that delivery charges show before checkout, and that pages load quickly on mobile data.",
      },
      {
        q: "Do you work with brands outside Surat?",
        a: "Yes. We work online with brands across India, the US and the UK. Surat brands can also meet us at our office.",
      },
      {
        q: "Can you improve my current Shopify store?",
        a: "Yes. We can fix and speed up your current theme, add sections, or build a new theme if that is the better long-term option.",
      },
    ],
  },
  "shopify-cro-agency-india": {
    eyebrow: "CRO Agency in India",
    title: "Shopify CRO Agency in India",
    h1: "CRO Agency in India for D2C Shopify Brands",
    keywords: [
      "Conversion rate optimization",
      "A/B testing",
      "D2C brands",
      "Shopify Plus",
      "Product page testing",
      "Full QA",
    ],
    intro:
      "Indian D2C brands spend more every year on Meta and Google ads, but most of that traffic leaves without buying. We are a conversion rate optimization (CRO) agency in India that finds where shoppers drop off, tests the fix and builds the winners into your theme.",
    seoKeywords: [
      "Shopify CRO agency India",
      "CRO agency India",
      "conversion rate optimization agency India",
      "ecommerce CRO agency India",
      "A/B testing agency India",
      "D2C CRO agency",
      "conversion rate optimization services India",
      "Shopify conversion rate optimization India",
    ],
    seoTitle: "CRO Agency in India for D2C Shopify Brands | Ingversions",
    seoDescription:
      "CRO agency in India for D2C brands on Shopify. Research, A/B tests, clean builds and full QA from our team in Surat. First test build is free.",
    showResults: true,
    fit: {
      yes: [
        "Your store is on Shopify or Shopify Plus.",
        "You get about 30,000 sessions a month or more.",
        "You pay for traffic and want more sales from it.",
        "You want proof before a change goes live for everyone.",
      ],
      no: [
        "You have fewer sessions. Start with an audit or development work instead.",
        "You want a full redesign without testing it.",
        "You need a promise that every test wins. Nobody can honestly give that.",
      ],
    },
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "CRO plans with clear prices",
    pricingSub:
      "Pick the testing speed that fits your traffic. Every plan includes full QA on every test.",
    cta: { label: "Claim Your Free Test Build", href: CALENDLY },
    includedHeading: "What our CRO program covers",
    included: [
      {
        title: "Conversion research",
        desc: "Analytics, heatmaps, session recordings and reviews to find where shoppers drop off and why.",
      },
      {
        title: "Mobile-first test ideas",
        desc: "Most Indian shoppers buy on their phones, so every idea is designed and checked on mobile first.",
      },
      {
        title: "Figma variant designs",
        desc: "Every variation designed for mobile and desktop before any code is written.",
      },
      {
        title: "Clean test builds",
        desc: "Variants coded, pushed to Git and set up in your testing tool, such as Convert.com.",
      },
      {
        title: "Full QA on every test",
        desc: "Checked across devices and browsers so your test data can be trusted.",
      },
      {
        title: "Winners shipped",
        desc: "Winning variations built permanently into your Shopify theme so the lift sticks.",
      },
    ],
    related: {
      heading: "Proof and next steps",
      links: [
        {
          label: "Rapid Radios: five winning tests raised conversion rate by 24% to 41.5%",
          href: "/case-studies/rapid-radios-shopify-cro-case-study",
        },
        {
          label: "Trust badges vs guarantee copy: +58.62% add-to-cart",
          href: "/case-studies/shopify-pdp-trust-badges-ab-test",
        },
        { label: "Free A/B test calculator", href: "/ab-test-calculator" },
        { label: "Shopify agency in Surat", href: "/shopify-agency-surat" },
      ],
    },
    posts: [
      {
        slug: "cro-agency-cost",
        title: "How Much Does a CRO Agency Cost in the US, UK and India?",
      },
      {
        slug: "shopify-conversion-rate-benchmarks",
        title: "What Is a Good Shopify Conversion Rate in 2026?",
      },
    ],
    faqHeading: "CRO Agency in India: FAQs",
    faq: [
      {
        q: "Where in India are you based?",
        a: "We are based in Surat, Gujarat, and work with D2C and ecommerce brands across India and worldwide.",
      },
      {
        q: "What does a CRO agency do for a Shopify store?",
        a: "We find where your store loses buyers, test fixes with A/B tests, and keep only the changes that measurably lift conversions and revenue.",
      },
      {
        q: "How much traffic does my store need for A/B testing?",
        a: "About 30,000 sessions a month for reliable A/B test results. Below that, start with an audit or development work. Our free A/B test calculator shows how long a test would take on your store.",
      },
      {
        q: "Do you work with Shopify Plus stores?",
        a: "Yes, we work with both Shopify and Shopify Plus stores.",
      },
      {
        q: "Is the first test really free?",
        a: "Yes. We design, build and QA your first test at no cost, so you can judge our work before you pay.",
      },
      {
        q: "How much does a CRO agency cost in India?",
        a: "Our plans start at $999 a month. That includes 4 A/B tests, up to 15 hours of Shopify development and full QA. Bigger plans run 6 or 8 tests a month. Your first test build is free.",
      },
      {
        q: "What results have you had?",
        a: "On Rapid Radios we ran 52 A/B tests, and 11 won at 95% confidence or higher. The strongest one raised mobile conversion rate from 0.93% to 1.31%. On Ruff Greens we ran 54 tests, and the best one raised desktop conversion rate from 6.21% to 7.45%. Both case studies show the designs and the test reports.",
      },
      {
        q: "How long does CRO take to show results?",
        a: "Usually 2 to 4 weeks for a first signal and 6 to 8 weeks for stronger confidence, depending on your traffic. We suggest planning for 3 months.",
      },
    ],
  },
  "shopify-cro-agency-uk": {
    eyebrow: "CRO for UK Brands",
    title: "Shopify CRO Agency for UK Brands",
    h1: "Conversion Rate Optimisation for UK Shopify Brands",
    keywords: [
      "Conversion rate optimisation",
      "A/B testing",
      "UK Shopify stores",
      "Shopify Plus",
      "Product page testing",
      "Full QA",
    ],
    intro:
      "We are a conversion rate optimisation (CRO) agency for UK Shopify brands. We find where your shoppers drop off, test a fix against your current page, and build the winners into your theme.",
    seoKeywords: [
      "conversion rate optimisation agency",
      "Shopify CRO agency UK",
      "Shopify conversion rate optimisation",
      "ecommerce conversion rate optimisation",
      "CRO agency UK",
      "A/B testing agency UK",
    ],
    seoTitle: "Conversion Rate Optimisation Agency for UK Shopify Stores",
    seoDescription:
      "Conversion rate optimisation for UK Shopify brands: research, A/B tests, clean builds and full QA. 106 tests run for two brands. First test build is free.",
    showResults: true,
    fit: {
      yes: [
        "Your store is on Shopify or Shopify Plus.",
        "You get about 30,000 sessions a month or more.",
        "You pay for traffic and want more sales from it.",
        "You want proof before a change goes live for everyone.",
      ],
      no: [
        "You have fewer sessions. Start with an audit or development work instead.",
        "You want a full redesign without testing it.",
        "You need a promise that every test wins. Nobody can honestly give that.",
      ],
    },
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "CRO plans with clear prices",
    pricingSub:
      "Prices are in US dollars. Pick the testing speed that fits your traffic. Every plan includes full QA on every test.",
    cta: { label: "Claim Your Free Test Build", href: CALENDLY },
    includedHeading: "What we do for UK stores",
    included: [
      {
        title: "Conversion research",
        desc: "Analytics, heatmaps, session recordings and reviews to find where shoppers drop off and why.",
      },
      {
        title: "Delivery and total cost",
        desc: "UK rules ban adding unavoidable fees late in checkout. We check that delivery and other costs are clear early, and test how you show them.",
      },
      {
        title: "Tests that respect cookie choices",
        desc: "We set up tests to work with your cookie banner, so your consent settings are followed.",
      },
      {
        title: "Figma variant designs",
        desc: "Every variation designed for mobile and desktop before any code is written.",
      },
      {
        title: "Clean builds and full QA",
        desc: "Variants coded in your testing tool and checked across devices and browsers before launch.",
      },
      {
        title: "Winners shipped",
        desc: "Winning variations built permanently into your Shopify theme so the lift stays.",
      },
    ],
    related: {
      heading: "Proof and next steps",
      links: [
        {
          label: "Rapid Radios case study: 52 A/B tests",
          href: "/case-studies/rapid-radios-shopify-cro-case-study",
        },
        {
          label: "Ruff Greens case study: 54 A/B tests",
          href: "/case-studies/ruff-greens-shopify-cro-case-study",
        },
        { label: "Free A/B test calculator", href: "/ab-test-calculator" },
        {
          label: "White-label testing for agencies",
          href: "/white-label-ab-testing-development-for-agencies",
        },
      ],
    },
    posts: [
      {
        slug: "cro-agency-cost",
        title: "How Much Does a CRO Agency Cost in the US, UK and India?",
      },
      {
        slug: "shopify-conversion-rate-benchmarks",
        title: "What Is a Good Shopify Conversion Rate in 2026?",
      },
    ],
    faqHeading: "Conversion Rate Optimisation FAQs for UK Stores",
    faq: [
      {
        q: "What does a conversion rate optimisation agency do?",
        a: "It helps more of your current visitors buy. We find where your store loses shoppers, test a change against the current page with an A/B test, and keep only the changes that raise sales.",
      },
      {
        q: "Are you based in the UK?",
        a: "No. Our team is in Surat, India, and we work with brands online. You can book calls in the UK morning and early afternoon, and you get a recorded Loom walkthrough of every test idea.",
      },
      {
        q: "How much does conversion rate optimisation cost?",
        a: "Our plans start at $999 a month. That includes 4 A/B tests, up to 15 hours of Shopify development and full QA. Bigger plans run 6 or 8 tests a month. Your first test build is free. Prices are in US dollars.",
      },
      {
        q: "How much traffic do I need?",
        a: "About 30,000 sessions a month for reliable A/B test results. Below that, start with an audit or development work. Our free A/B test calculator shows how long a test would take on your store.",
      },
      {
        q: "What results have you had?",
        a: "On Rapid Radios we ran 52 A/B tests, and 11 won at 95% confidence or higher. The strongest one raised mobile conversion rate from 0.93% to 1.31%. On Ruff Greens we ran 54 tests, and the best one raised desktop conversion rate from 6.21% to 7.45%. Both case studies show the designs and the test reports.",
      },
      {
        q: "How long does it take to see results?",
        a: "Usually 2 to 4 weeks for a first signal and 6 to 8 weeks for stronger confidence, depending on your traffic. We suggest planning for 3 months.",
      },
      {
        q: "Is the first test really free?",
        a: "Yes. We design, build and QA your first test at no cost, so you can judge our work before you pay.",
      },
    ],
  },
  "shopify-ab-testing-services": {
    eyebrow: "Shopify A/B Testing",
    title: "Shopify A/B Testing Services",
    h1: "Shopify A/B Testing Agency",
    keywords: [
      "Shopify A/B testing",
      "Split testing",
      "Product page tests",
      "Cart drawer tests",
      "Offer tests",
      "Statistical significance",
    ],
    intro:
      "Structured A/B testing for Shopify stores, from hypothesis to winner. We design, build, QA and launch every test, then report results in plain language with a clear next step.",
    seoKeywords: [
      "Shopify A/B testing services",
      "Shopify split testing",
      "product page A/B testing",
      "A/B testing agency",
      "Shopify experimentation",
      "Shopify A/B testing agency Surat",
      "Shopify A/B testing India",
      "A/B testing services Gujarat",
      "Shopify split testing agency",
    ],
    seoTitle: "Shopify A/B Testing Agency: Services and Prices",
    seoDescription:
      "Shopify A/B testing agency. We plan, design, build and QA 4 to 8 tests a month in your testing tool. See real results. First test build is free.",
    showResults: true,
    fit: {
      yes: [
        "Your store is on Shopify or Shopify Plus.",
        "You get about 30,000 sessions a month or more.",
        "You pay for traffic and want more sales from it.",
        "You want proof before a change goes live for everyone.",
      ],
      no: [
        "You have fewer sessions. Start with an audit or development work instead.",
        "You want a full redesign without testing it.",
        "You need a promise that every test wins. Nobody can honestly give that.",
      ],
    },
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "A/B testing plans",
    pricingSub: "Up to 8 tests a month, with up to 30 hours of Shopify development included.",
    cta: { label: "Claim Your Free Test Build", href: CALENDLY },
    includedHeading: "Every test includes",
    included: [
      {
        title: "A clear hypothesis",
        desc: "What we're changing, why, and what result would prove it.",
      },
      {
        title: "Loom walkthrough",
        desc: "A recorded walkthrough of the idea before anything is built.",
      },
      { title: "Figma designs", desc: "Each variation designed for mobile and desktop." },
      {
        title: "Build in your tool",
        desc: "Built in VWO, Optimizely, Convert, AB Tasty, Intelligems, Shoplift or the tool you use.",
      },
      {
        title: "Cross-device QA",
        desc: "Every variation checked before launch, so no test runs broken.",
      },
      {
        title: "Results you can act on",
        desc: "Plain-language results with confidence levels and a recommendation.",
      },
    ],
    faqHeading: "Shopify A/B Testing FAQs",
    faq: [
      {
        q: "What can you test on Shopify?",
        a: "Product pages, collection pages, the cart drawer, navigation, offers, pricing and shipping messaging, and theme templates.",
      },
      {
        q: "How long does a test run?",
        a: "Until it reaches the sample size agreed before launch, usually 2–4 weeks for a directional answer.",
      },
      {
        q: "Which testing tools do you support?",
        a: "VWO, Optimizely, Convert, AB Tasty, Intelligems, Shoplift and more.",
      },
      {
        q: "Will tests slow down my store?",
        a: "Variants are built lean and checked before launch to avoid flicker and slow pages.",
      },
      {
        q: "How much do Shopify A/B testing services cost?",
        a: "Our plans start at $999 a month. That includes 4 A/B tests, up to 15 hours of Shopify development and full QA. Bigger plans run 6 or 8 tests a month. Your first test build is free.",
      },
      {
        q: "How much traffic do I need for A/B testing?",
        a: "About 30,000 sessions a month for reliable A/B test results. Below that, start with an audit or development work. Our free A/B test calculator shows how long a test would take on your store.",
      },
      {
        q: "What results have you had?",
        a: "On Rapid Radios we ran 52 A/B tests, and 11 won at 95% confidence or higher. The strongest one raised mobile conversion rate from 0.93% to 1.31%. On Ruff Greens we ran 54 tests, and the best one raised desktop conversion rate from 6.21% to 7.45%. Both case studies show the designs and the test reports.",
      },
      {
        q: "What happens when a test wins or loses?",
        a: "If it wins, we can build it into your theme so the gain stays. If it loses, we write down what we learned and use it for the next test.",
      },
    ],
  },
  "shopify-plus-development-qa": {
    eyebrow: "Shopify Plus",
    title: "Shopify Plus Development & QA",
    keywords: [
      "Shopify Plus",
      "Theme development",
      "Checkout customization",
      "Regression testing",
      "Release QA",
      "Multi-store",
    ],
    intro:
      "Shopify Plus development with QA built in. We build themes, sections and Plus features, then test every release across devices and browsers so nothing breaks in front of your customers.",
    seoKeywords: [
      "Shopify Plus development",
      "Shopify Plus agency",
      "Checkout Extensibility",
      "Shopify Functions",
      "Shopify Plus QA",
    ],
    seoTitle: "Shopify Plus Development & QA | Ingversions Digital",
    seoDescription:
      "Shopify Plus development and quality assurance: native theme builds, checkout customization and regression testing before every release.",
    flow: "qa",
    pricing: "engagement",
    assure: projectAssure,
    pricingHeading: "Pricing that fits the work",
    pricingSub: "Ongoing retainer, a block of hours, or a fixed-price project.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "What's included",
    included: [
      { title: "Plus theme builds", desc: "Native Shopify themes and sections, no page builders." },
      { title: "Checkout customization", desc: "Plus checkout changes built and tested properly." },
      {
        title: "Multi-store support",
        desc: "Changes rolled out consistently across stores and regions.",
      },
      {
        title: "Regression QA",
        desc: "Key flows retested before every release so old features keep working.",
      },
      {
        title: "Clear bug reports",
        desc: "Every issue logged with steps to reproduce, fixed and retested.",
      },
      { title: "Release sign-off", desc: "Nothing goes live until it has passed QA." },
    ],
    faqHeading: "Shopify Plus FAQs",
    faq: [
      {
        q: "Do you only work on Shopify Plus?",
        a: "No, we build for standard Shopify too. Plus stores get extra checkout and multi-store support.",
      },
      {
        q: "Can you test releases from another team?",
        a: "Yes. We can QA work from your in-house team or another agency before it goes live.",
      },
      {
        q: "Which devices do you test on?",
        a: "The browsers and devices your visitors actually use, agreed at the start.",
      },
      {
        q: "Do you write automated tests?",
        a: "Where it pays off, yes, alongside manual checks of the key flows.",
      },
      {
        q: "How much does Shopify Plus work cost?",
        a: "Small jobs fit a block of hours: 20 hours is $600 and 50 hours is $1,400, valid for 90 days. Fixed-price Shopify projects, such as theme builds, migrations and speed fixes, start at $1,500. We agree the price before we start.",
      },
    ],
  },
  "white-label-ab-testing-development-for-agencies": {
    eyebrow: "For Agencies",
    title: "White-Label A/B Testing Development for Agencies",
    h1: "White-Label CRO and A/B Testing for Agencies",
    keywords: [
      "White label",
      "Test development",
      "Agency partner",
      "Convert",
      "VWO",
      "Intelligems",
      "QA",
    ],
    intro:
      "Your strategists plan the tests; we build them. White-label A/B test development and QA for CRO and ecommerce agencies, delivered under your brand, in your tools.",
    seoKeywords: [
      "white label A/B testing",
      "A/B test development",
      "CRO agency partner",
      "white label Shopify development",
      "test development for agencies",
    ],
    seoTitle: "White-Label CRO and A/B Testing for Agencies",
    seoDescription:
      "White-label CRO and A/B test development for agencies. Built and QA'd under your brand in 3 to 5 days. Single tests, monthly hours or a full developer.",
    showResults: true,
    flow: "ab-testing",
    pricing: "dev",
    pricingHeading: "Agency pricing",
    pricingSub: "Pay per test, add a monthly pod, or get a dedicated developer.",
    cta: { label: "Get Your First Test Free", href: CALENDLY },
    includedHeading: "What you get",
    included: [
      {
        title: "Built under your brand",
        desc: "We work behind the scenes; your clients see your agency.",
      },
      {
        title: "Any testing tool",
        desc: "VWO, Optimizely, Convert, AB Tasty, Intelligems, Shoplift and more.",
      },
      {
        title: "Fast turnaround",
        desc: "Per-test builds in 3–5 days, pod tests started within 48 hours.",
      },
      { title: "Full QA", desc: "Every build checked across devices, plus one revision round." },
      { title: "Your workflow", desc: "We work in your Jira, ClickUp or Slack." },
      {
        title: "Shopify development",
        desc: "Theme and store work alongside the tests when you need it.",
      },
    ],
    faqHeading: "White-Label FAQs",
    faq: [
      {
        q: "Will my clients know you built the tests?",
        a: "No. We work under your brand and in your tools.",
      },
      {
        q: "How much does a test cost?",
        a: "Complex tests are $199.50 each right now (50% off $399). A monthly test development pod is $1,800 for 80 hours of work.",
      },
      { q: "Can we try you first?", a: "Yes, your first test build is free." },
      {
        q: "Do you design variants too?",
        a: "We build from your designs, or design variants in Figma when you need us to.",
      },
      {
        q: "How fast do you deliver?",
        a: "Single tests take 3 to 5 days. On a monthly pod, we start new tests within 48 hours.",
      },
      {
        q: "Which testing tools can you build in?",
        a: "VWO, Optimizely, Convert, AB Tasty, Intelligems, Shoplift and more.",
      },
      {
        q: "What test work have you done?",
        a: "We have run 106 A/B tests for two Shopify brands, Rapid Radios and Ruff Greens, and 17 won at 95% confidence or higher. The case studies show the designs and the Convert reports.",
      },
    ],
  },
  "shopify-ab-testing-qa-checklist": {
    eyebrow: "A/B Test QA",
    title: "Shopify A/B Testing QA Checklist",
    keywords: [
      "Test QA",
      "Pre-launch checks",
      "Flicker",
      "Cross-browser",
      "Tracking",
      "Sample ratio",
    ],
    intro:
      "A broken variation ruins a test before it starts. This is the QA process we run on every Shopify A/B test before launch, and the checklist you can use on your own.",
    seoKeywords: [
      "A/B testing QA checklist",
      "Shopify A/B test QA",
      "experiment QA",
      "flicker testing",
      "sample ratio mismatch",
    ],
    seoTitle: "Shopify A/B Testing QA Checklist & Process | Ingversions",
    seoDescription:
      "The QA checklist we run on every Shopify A/B test: devices, browsers, flicker, add-to-cart and checkout flows, tracking and sample ratio checks.",
    flow: "qa",
    pricing: "plans",
    pricingHeading: "Plans with QA on every test",
    pricingSub: "Every CRO plan includes this QA process on every test we build.",
    cta: { label: "Claim Your Free Test Build", href: CALENDLY },
    includedHeading: "The checklist",
    included: [
      {
        title: "Devices & browsers",
        desc: "Every variation checked on the browsers and devices your traffic uses, mobile first.",
      },
      { title: "No flicker", desc: "The original never flashes before the variation loads." },
      {
        title: "Cart & checkout flows",
        desc: "Add to cart, cart drawer and checkout still work in every variation.",
      },
      {
        title: "Tracking fires",
        desc: "Goals and events record in the testing tool and analytics for every variation.",
      },
      {
        title: "Targeting & split",
        desc: "The right pages and visitors are in the test, and traffic splits as planned.",
      },
      {
        title: "Sample ratio check",
        desc: "Once live, we check the split stays even, a sign the test is sound.",
      },
    ],
    faqHeading: "A/B Test QA FAQs",
    faq: [
      {
        q: "Why does A/B test QA matter?",
        a: "A bug in one variation makes it lose for the wrong reason, and you'd ship the wrong conclusion.",
      },
      {
        q: "What is a sample ratio mismatch?",
        a: "When traffic doesn't split as planned, usually a sign something is broken. Our free calculator checks for it.",
      },
      {
        q: "Can you QA tests another team built?",
        a: "Yes, we can QA tests built by your team or another agency.",
      },
      { q: "How long does QA take?", a: "Usually within the 3–5 day build window for each test." },
    ],
  },
  "convert-com-shopify-ab-testing-agency": {
    eyebrow: "For Convert.com users",
    title: "Convert.com Shopify A/B Testing Agency",
    keywords: [
      "Convert.com",
      "Convert Experiences",
      "Shopify",
      "Test development",
      "Goals & tracking",
      "QA",
    ],
    intro:
      "Already paying for Convert.com? We turn it into results. We plan, design, build and QA your Shopify tests in Convert, like the trust-signals test that lifted add-to-cart 58.62%.",
    seoKeywords: [
      "Convert.com agency",
      "Convert Experiences Shopify",
      "Convert.com A/B testing",
      "Shopify A/B testing agency",
    ],
    seoTitle: "Convert.com Shopify A/B Testing Agency | Ingversions Digital",
    seoDescription:
      "Convert.com A/B testing for Shopify stores: tests designed, built, QA'd and launched in Convert, with goals and tracking set up properly.",
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "Plans for Convert users",
    pricingSub: "Use the Convert account you already have; we do the building.",
    cta: { label: "Claim Your Free Test Build", href: CALENDLY },
    includedHeading: "What we handle in Convert",
    included: [
      {
        title: "Experiment setup",
        desc: "Targeting, audiences and traffic allocation set up correctly.",
      },
      { title: "Variation code", desc: "Clean variation code that works with your Shopify theme." },
      {
        title: "Goals & revenue tracking",
        desc: "Add-to-cart, checkout and revenue goals that actually fire.",
      },
      { title: "Cross-device QA", desc: "Every variation checked before it goes live." },
      { title: "Monitoring", desc: "Early checks once live so problems are caught fast." },
      { title: "Clear results", desc: "What won, how confident we are, and what to test next." },
    ],
    faqHeading: "Convert.com FAQs",
    faq: [
      {
        q: "Do I need my own Convert account?",
        a: "Yes, tests run in your account so you keep the data. We can help you set one up.",
      },
      {
        q: "Can you take over tests already in Convert?",
        a: "Yes, we can review, fix and QA existing experiments.",
      },
      {
        q: "Do you work with other tools?",
        a: "Yes: VWO, Optimizely, AB Tasty, Intelligems, Shoplift and more.",
      },
      {
        q: "What did the 58.62% test change?",
        a: "It added guarantee copy and trust badges near Add to Cart. Badges alone dropped conversions 6.61%. See the case study.",
      },
    ],
    related: {
      heading: "Case study",
      links: [
        {
          label: "Trust badges vs guarantee copy: +58.62% add-to-cart",
          href: "/case-studies/shopify-pdp-trust-badges-ab-test",
        },
      ],
    },
  },
  "shopify-bfcm-load-and-qa-testing-service": {
    eyebrow: "Black Friday Ready",
    title: "Shopify Black Friday QA Testing Service",
    keywords: [
      "BFCM",
      "Black Friday",
      "Checkout testing",
      "Discount testing",
      "Regression QA",
      "Speed checks",
    ],
    intro:
      "Your biggest sales week is the worst time for a broken checkout. We test your Shopify store end to end before Black Friday and Cyber Monday, so promos, carts and checkout work when traffic peaks.",
    seoKeywords: [
      "Black Friday QA testing",
      "BFCM load testing",
      "Shopify Black Friday preparation",
      "Shopify discount testing",
      "ecommerce load testing",
    ],
    seoTitle: "Shopify Black Friday QA Testing Service | Ingversions",
    seoDescription:
      "Pre-BFCM QA for Shopify stores: checkout, discount and promo testing, regression checks and page speed checks before Black Friday traffic arrives.",
    flow: "qa",
    pricing: "engagement",
    assure: projectAssure,
    pricingHeading: "Pricing for BFCM prep",
    pricingSub: "A fixed-scope project or a block of hours, booked ahead of your sale.",
    cta: { label: "Book Your BFCM QA", href: CALENDLY },
    includedHeading: "What we test before BFCM",
    included: [
      {
        title: "Checkout end to end",
        desc: "Every payment method and shipping option you offer, on mobile and desktop.",
      },
      {
        title: "Discounts & promos",
        desc: "Codes, automatic discounts, bundles and free-shipping thresholds behave as planned.",
      },
      {
        title: "Sale banners & timers",
        desc: "Countdowns, banners and sale prices show correctly and switch on time.",
      },
      {
        title: "Regression checks",
        desc: "Recent theme and app changes haven't broken existing flows.",
      },
      {
        title: "Page speed checks",
        desc: "Key pages checked for slow scripts and heavy assets before traffic peaks.",
      },
      {
        title: "Fix & retest",
        desc: "Every issue logged, fixed and retested before your sale goes live.",
      },
    ],
    faqHeading: "BFCM QA FAQs",
    faq: [
      {
        q: "When should we book BFCM QA?",
        a: "Two to four weeks before your sale, so there's time to fix what we find.",
      },
      {
        q: "Can you test our sale before it goes live?",
        a: "Yes, we test scheduled discounts and banners in preview before launch.",
      },
      {
        q: "Do you fix the bugs too?",
        a: "Yes, we can fix issues in your theme, then retest them.",
      },
      {
        q: "Do you test apps?",
        a: "We test how your apps behave in the flows that matter: product page, cart and checkout.",
      },
      {
        q: "How much does BFCM QA cost?",
        a: "You can use a block of hours, 20 hours for $600 or 50 hours for $1,400, or ask for a fixed price. Tell us about your sale on a free 30-minute call and we'll quote it.",
      },
    ],
  },
  "claude-mcp-shopify-cro-reporting": {
    eyebrow: "AI Reporting",
    title: "Claude MCP Shopify CRO Reporting",
    keywords: ["Claude", "MCP", "Shopify analytics", "CRO reporting", "AI workflow", "Automation"],
    intro:
      "Use Claude and MCP to pull your Shopify and analytics data into one place and answer CRO questions in plain English. This guide brings together everything we've written on the workflow.",
    seoKeywords: [
      "Claude MCP Shopify",
      "AI CRO reporting",
      "Shopify analytics automation",
      "Claude for ecommerce",
      "MCP server reporting",
    ],
    seoTitle: "Claude MCP Shopify CRO Reporting Workflow | Ingversions",
    seoDescription:
      "How to use Claude with MCP servers for Shopify analytics and CRO reporting: setup, reporting workflow, prompts, and where AI reporting needs a human check.",
    flow: "ab-testing",
    pricing: "plans",
    pricingHeading: "Want us to run CRO for you?",
    pricingSub: "Our plans combine testing, Shopify development and clear reporting.",
    cta: { label: "Book A Call", href: CALENDLY },
    includedHeading: "The workflow",
    included: [
      {
        title: "Connect your data",
        desc: "Link Claude to Shopify and your analytics through MCP servers.",
      },
      {
        title: "Ask in plain English",
        desc: "Ask which pages, products or traffic sources are losing buyers.",
      },
      {
        title: "Weekly CRO report",
        desc: "A repeatable prompt that turns the numbers into a short weekly summary.",
      },
      {
        title: "Find test ideas",
        desc: "Use the drop-off points it finds as a starting list of test hypotheses.",
      },
      {
        title: "Check the numbers",
        desc: "Verify important figures against the source before acting on them.",
      },
      {
        title: "Keep it safe",
        desc: "Read-only access by default, so the AI can report but not change your store.",
      },
    ],
    faqHeading: "Claude & MCP FAQs",
    faq: [
      {
        q: "What is MCP?",
        a: "Model Context Protocol, a standard way to let AI tools like Claude read data from other apps, such as Shopify.",
      },
      {
        q: "Is it safe to connect Claude to my store?",
        a: "Use read-only access where you can, and check what each connection can do before you approve it.",
      },
      {
        q: "Can AI replace A/B testing?",
        a: "No. It's good at spotting where to look; a test is still how you prove a change works.",
      },
      {
        q: "Can you set this up for us?",
        a: "Yes, book a call and we'll walk through what fits your store.",
      },
    ],
    related: {
      heading: "Read the full series",
      links: [
        {
          label: "What is Claude, and why are Shopify merchants using it?",
          href: "/blog/what-is-claude-ai-for-shopify-merchants",
        },
        {
          label: "What are MCP servers? A plain-English guide",
          href: "/blog/what-are-mcp-servers-explained",
        },
        {
          label: "How to connect Claude to your Shopify store",
          href: "/blog/connect-claude-to-shopify-store-mcp-guide",
        },
        {
          label: "Building an AI-powered reporting workflow with Claude + MCP",
          href: "/blog/ai-powered-shopify-reporting-claude-mcp",
        },
        {
          label: "AI reporting workflow: the Claude MCP guide",
          href: "/blog/ai-reporting-workflow-claude-mcp-guide",
        },
        {
          label: "Prompting Claude for ecommerce tasks",
          href: "/blog/prompting-claude-ecommerce-playbook",
        },
        {
          label: "Claude vs ChatGPT for ecommerce",
          href: "/blog/claude-vs-chatgpt-for-ecommerce",
        },
        {
          label: "Using Claude for Shopify SEO and content",
          href: "/blog/claude-for-shopify-seo-content",
        },
        {
          label: "Writing product descriptions at scale with Claude",
          href: "/blog/ai-product-descriptions-with-claude",
        },
        {
          label: "Automating customer support replies with Claude",
          href: "/blog/automating-customer-support-with-claude",
        },
        {
          label: "AI agents in ecommerce: what merchants need to know",
          href: "/blog/ai-agents-in-ecommerce-2026",
        },
      ],
    },
  },
  "ada-compliance": {
    eyebrow: "ADA Lens",
    title: "ADA Compliance Checker",
    h1: "The free accessibility checker that also writes the fix.",
    intro:
      "ADA Lens, the free accessibility checker from Ingversions Digital, checks any web page against WCAG 2.2 AA, finds the ADA accessibility issues that lock people out, and hands you the exact fix for each one, ready to paste into Cursor, Claude Code or your Shopify theme.",
    seoKeywords: [
      "free accessibility checker",
      "ADA compliance checker",
      "WCAG 2.2 checker",
      "Shopify accessibility checker",
      "accessibility Chrome extension",
      "ADA audit tool",
    ],
    seoTitle: "Free Accessibility Checker & ADA Audit | Ingversions Digital",
    seoDescription:
      "ADA Lens by Ingversions Digital is a free accessibility checker for Chrome. Test any page against WCAG 2.2 AA, find ADA issues and get the exact fix.",
    faqHeading: "Accessibility checker FAQ",
    faq: [
      {
        q: "Is ADA Lens really free?",
        a: "Yes. The extension and every check in it are free, with no account and no limit on scans. The optional AI features use your own AI key, and several providers (Google Gemini, Groq, OpenRouter, Mistral) have free tiers.",
      },
      {
        q: "Is ADA Lens an ADA compliance checker?",
        a: "It checks your pages against WCAG 2.2 Level AA, the technical standard used to judge web accessibility under the ADA, and shows exactly what to fix. No tool can certify a website as ADA compliant on its own: automated checks cover part of WCAG, and some criteria need a person to review them. ADA Lens marks those items separately, and with an AI key it does a first pass on them for you.",
      },
      {
        q: "Which WCAG version does it check?",
        a: "WCAG 2.0, 2.1 and 2.2 at Level A and AA, plus best practices. WCAG 2.2 includes everything in 2.1, so a page that passes the 2.2 checks also covers WCAG 2.1 AA, the level named in the US Department of Justice rule for state and local government websites.",
      },
      {
        q: "Does it work on Shopify stores?",
        a: "Yes. ADA Lens works on any website you can open in Chrome, and it was built for Shopify. It recognises Shopify themes, writes fixes in Liquid when the page is on Shopify, and checks store-specific things like the buy button, product images, reviews and checkout forms.",
      },
      {
        q: "Can an automated accessibility checker find every issue?",
        a: "No. Automated tools reliably find problems like missing alt text, low color contrast and unlabeled form fields, but they can’t judge whether alt text actually describes the image or whether a link makes sense out of context. ADA Lens shows those as Needs review, never counts them in the score, and with your AI key it judges them and writes the fix.",
      },
      {
        q: "Does ADA Lens send my website data anywhere?",
        a: "No. Scans run inside your browser and nothing is sent to Ingversions Digital. If you add your own AI key, sanitized findings and element text go only to the AI provider you chose, never images, form values, emails or tokens.",
      },
      {
        q: "How is it different from an accessibility overlay widget?",
        a: "Overlay widgets add a script on top of your site and leave the underlying code unchanged. ADA Lens finds the problems in your actual code and gives you, your developer or your AI coding tool the exact change to make, so the fix lives in the site itself.",
      },
      {
        q: "Do I need an AI key?",
        a: "No. Every check, score, report and copy-paste fix prompt works without one. An AI key adds an AI review of what to fix first, AI checks on alt text, link text, headings, labels and captions, and AI-written fixes for individual issues.",
      },
    ],
    related: {
      heading: "More free tools",
      links: [
        { label: "Funnel Lens: free CRO audit extension", href: "/cro-audit" },
        { label: "Free QA checklist (PDF)", href: "/free-qa-checklist" },
        { label: "Free A/B test calculator", href: "/ab-test-calculator" },
        { label: "ADA Lens privacy policy", href: "/ada-compliance/privacy" },
      ],
    },
  },

  "cro-audit": {
    eyebrow: "Funnel Lens",
    title: "CRO Audit Extension",
    h1: "Find what stops shoppers from buying.",
    intro:
      "Funnel Lens, the free CRO audit extension from Ingversions Digital, checks any product, collection or landing page for the things that cost you sales, and gives you a ready-to-paste fix for each one.",
    seoKeywords: [
      "free CRO audit tool",
      "Shopify CRO audit",
      "conversion audit Chrome extension",
      "landing page audit tool",
      "ecommerce CRO checker",
    ],
    seoTitle: "Free CRO Audit Chrome Extension | Funnel Lens by Ingversions",
    seoDescription:
      "Funnel Lens by Ingversions Digital is a free Chrome extension that audits any store page for conversion blockers and gives you a ready-to-paste fix for each one.",
    faqHeading: "CRO audit extension FAQ",
    faq: [
      {
        q: "Is Funnel Lens free?",
        a: "Yes. Funnel Lens is a free Chrome extension from Ingversions Digital.",
      },
      {
        q: "What pages can I audit?",
        a: "Any page you can open in Chrome, including Shopify product, collection, cart and landing pages.",
      },
      {
        q: "What does a CRO audit check?",
        a: "The things that stop shoppers from buying: the buy button, trust signals like reviews and returns information, page speed, forms and checkout, and how clearly the product is presented.",
      },
      {
        q: "Is an automated audit enough?",
        a: "It's a fast way to find common conversion blockers on any page. It can't see your analytics, funnel or customer behavior, so pair it with your own data before you decide what to test.",
      },
    ],
    related: {
      heading: "More free tools",
      links: [
        { label: "ADA Lens: free accessibility checker", href: "/ada-compliance" },
        { label: "Free A/B test calculator", href: "/ab-test-calculator" },
        { label: "CRO revenue calculator", href: "/cro-revenue-calculator" },
        { label: "Funnel Lens privacy policy", href: "/cro-audit/privacy" },
      ],
    },
  },
};
