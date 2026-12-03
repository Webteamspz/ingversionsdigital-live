// ADA Lens, our free Chrome extension, shown on the /ada-compliance and /cro-audit service
// pages, plus its privacy policy (/<slug>/privacy). Copy comes from the ADA Lens site.
// Set STORE_URL when the extension is live in the Chrome Web Store; until then the install
// button shows the "coming soon" label.

const STORE_URL = null;
const IMG = "/assets/ada-lens";

export const extensionCopy = {
  eyebrow: "Free Chrome extension",
  comingSoon: "Coming soon to the Chrome Web Store",
  privacyLink: "Extension privacy policy",
  privacyTag: "Privacy",
  privacyBack: "Back to",
  stepsHeading: "From scan to fixed, in three steps",
  updatedLabel: "Last updated",
  facts: [
    { value: "WCAG 2.2 AA", label: "plus 2.0 and 2.1, levels A and AA" },
    { value: "axe-core engine", label: "the rules behind Google Lighthouse" },
    { value: "8 checkers", label: "accessibility, conversion and AI-readiness" },
    { value: "$0", label: "free, no account, unlimited scans" },
  ],
};

const steps = [
  {
    img: `${IMG}/results.webp`,
    alt: "ADA Lens side panel showing scores of 98 for accessibility, 64 for conversion and 58 for AI-readiness, with eight checker results",
    title: "Scan the page",
    desc: "Three scores and a list of what to fix, worst first. Each score shows how it was calculated.",
  },
  {
    img: `${IMG}/issue.webp`,
    alt: "An ADA Lens finding with the problem element, why it matters and a Copy fix prompt button",
    title: "Copy the fix",
    desc: "One prompt per issue, or one prompt that fixes everything, ready for Claude Code, Cursor, any AI assistant or Shopify Liquid.",
  },
  {
    img: `${IMG}/compare.webp`,
    alt: "ADA Lens compare view after a fix: score up, issues fixed listed, none new",
    title: "Prove it's fixed",
    desc: "Save the scan, make your changes, scan again and see exactly what got fixed. Export a PDF report for your client.",
  },
];

// The real ADA Lens privacy policy (last updated 1 December 2026).
const privacy = {
  title: "ADA Lens privacy policy",
  updated: "1 December 2026",
  intro:
    "Ingversions ADA Lens (“the extension”) is made by Ingversions Digital (ingversionsdigital.com).",
  sections: [
    {
      id: "no-data",
      heading: "We don’t collect your data",
      paragraphs: [
        "The extension has no analytics, no tracking, no account and no server of ours.",
      ],
    },
    {
      id: "reads",
      heading: "What the extension reads",
      paragraphs: [
        "When you press Scan, it reads the page you are viewing (and, if you start a whole-site scan, the pages of that site) inside your browser to run accessibility, conversion and AI-readiness checks. To check AI-readiness it may request that website’s own robots.txt, llms.txt and sitemap. Results stay in your browser.",
      ],
    },
    {
      id: "stored",
      heading: "What is stored, and where",
      paragraphs: [
        "In your browser only: your prompt-format choice, scans you choose to save (scores and a compact list of findings, never full page HTML), whole-site scan progress, and, only if you add one, your AI API key, its settings and a daily usage counter. The key is removed automatically when Chrome closes, or after the 1, 8 or 24 hours you choose, or when you press “Remove key now”.",
      ],
    },
    {
      id: "ai",
      heading: "Optional AI fixes",
      paragraphs: [
        "If you add your own API key, the extension sends data to the one provider you chose, with your key: after each scan, for an AI review: the page address and title, and the list of findings (titles, severity, short sanitized HTML snippets and their visible text); also after each scan, for the AI checks: the text of images' alt attributes and file names, link and button text with link paths, headings, form labels and placeholders, video caption details, and short nearby text (no images, video or audio are sent); and, when you ask for an AI fix, a sanitized HTML snippet of the problem element and the rule details, and for site-wide drafts (such as llms.txt) the page's title, description, main headings, navigation links and robots.txt. Supported providers: Google Gemini, Groq, OpenRouter, Mistral, OpenAI, Anthropic, DeepSeek, xAI, or any OpenAI-compatible address you enter yourself (including a model server on your own computer).",
        "Typed form values, emails, phone numbers, tokens and free text hidden in data attributes are removed before sending. The extension also asks that provider for its list of models, to check that the key works.",
        "That provider’s own privacy terms apply to those requests, and so does where it stores data (for example, DeepSeek processes requests in China). Paid providers bill your own account; the extension never pays for or sees that usage.",
      ],
    },
    {
      id: "never",
      heading: "What we never do",
      paragraphs: [
        "We do not sell, share or transfer any data, use it for advertising, or use it to determine creditworthiness.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      paragraphs: ["Ingversions Digital, ingversionsdigital.com"],
    },
  ],
};

const extensions = {
  "ada-compliance": {
    name: "ADA Lens",
    chromeStoreUrl: STORE_URL,
    heading: "ADA Lens: the free accessibility checker that also writes the fix",
    sub: "ADA Lens checks any web page against WCAG 2.2 AA, finds the ADA accessibility issues that lock people out, and hands you the exact fix for each one, ready to paste into Cursor, Claude Code or your Shopify theme. No account, no tracking, and it runs only when you press Scan.",
    install: "Add to Chrome, it's free",
    facts: true,
    features: [
      {
        title: "Accessibility (WCAG 2.2 AA)",
        desc: "Every WCAG 2.0, 2.1 and 2.2 rule at levels A and AA that can be tested automatically, using the open-source axe-core engine. Each finding shows its WCAG criterion, such as 1.4.3 Contrast.",
      },
      {
        title: "Images and media",
        desc: "Alt text that describes the product instead of “IMG_1234.jpg”, captions on video, and no autoplay with sound.",
      },
      {
        title: "Keyboard and focus",
        desc: "A skip link, a sensible tab order and a visible focus ring, checked without clicking anything on your page.",
      },
      {
        title: "Forms and checkout",
        desc: "Real labels instead of placeholders, autofill, the right mobile keyboard for each field, and clear error messages.",
      },
      {
        title: "AI checks with your own key",
        desc: "Judges alt text, link and button text, headings, form labels and video captions, and writes the replacement. Free tiers from Google Gemini, Groq, OpenRouter and Mistral work.",
      },
      {
        title: "Made for Shopify",
        desc: "Recognises Shopify themes and writes fixes in Liquid, and checks variant pickers, cart drawers and checkout forms.",
      },
    ],
    steps,
    note: "ADA Lens does not certify ADA compliance: automated checks cover part of WCAG, and items that need a person to judge are shown separately and never move the score. That human review is what our accessibility service adds.",
    privacy,
  },
  "cro-audit": {
    name: "ADA Lens",
    chromeStoreUrl: STORE_URL,
    heading: "Run a free conversion check with ADA Lens",
    sub: "Our free Chrome extension scores any store page for conversion and AI-shopping readiness, not only accessibility, and gives you a ready-to-paste fix for every problem. Conversion checks follow Ingversions CRO guidelines.",
    install: "Add to Chrome, it's free",
    facts: false,
    features: [
      {
        title: "Add-to-cart and buttons",
        desc: "Is the buy button visible without scrolling, big enough to tap on a phone, clearly worded and easy to spot?",
      },
      {
        title: "Trust and proof",
        desc: "Reviews, payment badges, shipping and returns information, and a way to get help.",
      },
      {
        title: "Speed and stability",
        desc: "Largest image load time, layout shift, page weight, oversized images and lazy-loaded hero images.",
      },
      {
        title: "Forms and checkout",
        desc: "Real labels, autofill, the right mobile keyboard for each field, and clear error messages.",
      },
      {
        title: "AI-readiness",
        desc: "Whether AI shopping assistants are allowed in, can read your product data and prices, and can understand your buttons.",
      },
      {
        title: "Save, fix, rescan, compare",
        desc: "Save a scan, make changes, scan again and see what improved. Export PDF, CSV and JSON reports.",
      },
    ],
    steps,
    note: "An automated scan can't see your analytics, funnel or customer behaviour. That's what the full CRO audit above adds.",
    privacy,
  },
};

export default extensions;
