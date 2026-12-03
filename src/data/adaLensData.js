// Copy for the ADA Lens pages (/ada-lens and /ada-lens/privacy).
// Source: the ADA Lens llms.txt. Set chromeStoreUrl once the extension is live in the
// Chrome Web Store; until then the install button shows the "coming soon" label.
const adaLens = {
  chromeStoreUrl: null,
  hero: {
    tag: "Free Chrome extension",
    title: "ADA Lens: free accessibility checker for any website",
    subtitle:
      "Check any web page against WCAG 2.2 Level AA, find conversion blockers and AI-shopping readiness issues, and get a ready-to-paste fix for each problem. Built for Shopify stores, works on any website.",
    install: "Add ADA Lens to Chrome",
    comingSoon: "Coming soon to the Chrome Web Store",
    privacyLink: "Privacy policy",
  },
  stats: [
    { value: "WCAG 2.2 AA", label: "Level A and AA rules via axe-core" },
    { value: "Free", label: "No account, no sign-up" },
    { value: "In-browser", label: "Scans run on your own computer" },
  ],
  featuresTitle: "What ADA Lens checks and fixes",
  features: [
    {
      title: "Accessibility",
      text: "WCAG 2.0, 2.1 and 2.2 Level A and AA rules via axe-core. Every finding shows the WCAG criterion it fails.",
    },
    {
      title: "AI checks",
      text: "With your own AI key, ADA Lens judges alt text, link and button text, headings, form labels and video captions, and writes the replacement. Text only: no images are sent.",
    },
    {
      title: "Ready-to-paste fixes",
      text: "Copy-paste prompts for Claude Code, Cursor, any AI assistant or Shopify Liquid, plus one fix-all prompt per page.",
    },
    {
      title: "Rescan and report",
      text: "Save a scan, fix, rescan and compare. Export PDF, CSV and JSON reports.",
    },
  ],
  note: "ADA Lens is free, needs no account and runs its scans in your browser. It does not certify ADA compliance: automated checks cover only part of WCAG, so pair it with a manual review.",
  cta: {
    text: "Want us to fix what ADA Lens finds on your Shopify store?",
    link: { label: "Talk to Ingversions Digital", href: "/services" },
  },
  privacy: {
    tag: "Privacy",
    title: "ADA Lens privacy policy",
    intro:
      "ADA Lens is a free Chrome extension by Ingversions Digital. This page explains what the extension does with data when you scan a page.",
    sections: [
      {
        id: "scans",
        heading: "Scans run in your browser",
        items: [
          "ADA Lens checks the page you choose inside your own browser. The page content is not sent to Ingversions Digital.",
          "There is no account and no sign-up.",
        ],
      },
      {
        id: "ai-checks",
        heading: "Optional AI checks",
        items: [
          "AI checks only run if you add your own AI provider key.",
          "When they run, ADA Lens sends text from the page (such as alt text, link and button text, headings, form labels and captions) to the AI provider you chose. No images are sent.",
          "Your key and that text go directly to your AI provider and are covered by that provider's own privacy policy.",
        ],
      },
      {
        id: "saved-scans",
        heading: "Saved scans and reports",
        items: [
          "Scans you save, and the PDF, CSV and JSON reports you export, stay on your device.",
        ],
      },
      {
        id: "contact",
        heading: "Contact",
        items: ["Questions about this policy: ingversionsdigital@gmail.com."],
      },
    ],
  },
};

export default adaLens;
