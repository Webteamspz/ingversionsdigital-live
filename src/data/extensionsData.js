// Our free Chrome extensions. Each one has its own page (/ada-compliance, /cro-audit) built by
// ExtensionPage, and a plain privacy page (/<slug>/privacy) built by ExtensionPrivacy.
// The page title, intro, FAQ, related links and SEO stay in servicePagesData.js so the header
// menu, sitemap and structured data keep working.
//
// storeUrl: set it to the Chrome Web Store listing once the extension is live. Until then the
// download button shows "Download coming soon".
// img: null shows a placeholder box until the real screenshot is ready.

const IMG = "/assets/ada-lens";

export const extensionCopy = {
  tag: "Free Chrome extension",
  download: "Download the free extension",
  downloadSoon: "Download coming soon",
  fine: "Free Chrome extension · No account · Runs only when you press Scan",
  privacyLink: "Privacy policy",
  checksEyebrow: "What it checks",
  stepsEyebrow: "How it works",
  relatedEyebrow: "Keep exploring",
  stepsHeading: "From scan to fixed, in three steps",
  placeholder: "Screenshot coming soon",
  enlarge: "Click to enlarge",
  close: "Close",
  updatedLabel: "Last updated",
  backTo: "Back to",
};

const extensions = {
  "ada-compliance": {
    name: "ADA Lens",
    storeUrl: null,
    heroImg: {
      src: `${IMG}/results.webp`,
      alt: "ADA Lens side panel showing scores of 98 for accessibility, 64 for conversion and 58 for AI-readiness, with eight checker results",
    },
    checksHeading: "Eight checkers in one scan",
    checks: [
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
        title: "Buy button, trust and speed",
        desc: "Is the buy button visible and easy to tap? Are reviews, payment badges and returns info there? How fast and stable is the page?",
      },
      {
        title: "AI-readiness",
        desc: "Whether AI shopping assistants are allowed in, can read your product data and prices, and can understand your buttons.",
      },
    ],
    steps: [
      {
        img: `${IMG}/results.webp`,
        alt: "ADA Lens scores for accessibility, conversion and AI-readiness, with eight checker results",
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
        desc: "Save the scan, make your changes, scan again and see exactly what got fixed. Export a PDF report.",
      },
    ],
    ai: {
      eyebrow: "AI checks",
      heading: "The checks a scanner can’t do, done by your AI",
      intro:
        "Every automated accessibility checker has the same blind spot: it can tell that alt text exists, not whether it makes sense. Add your own AI key and ADA Lens covers that human-judgement part of the audit too.",
      items: [
        {
          title: "Alt text",
          desc: "Catches file names, “image”, and the same product name on every gallery photo, then writes alt text that describes the image.",
        },
        {
          title: "Link and button text",
          desc: "Flags “Read more”, “Click here” and icon-only buttons, and writes text that says where each one goes.",
        },
        {
          title: "Headings and form labels",
          desc: "Checks that headings describe their section and that every field says what to enter.",
        },
        {
          title: "Video captions",
          desc: "Finds videos without captions or a transcript, and autoplay without controls.",
        },
      ],
      providers:
        "Free to start with Google Gemini, Groq, OpenRouter or Mistral, or use your own OpenAI, Anthropic, DeepSeek or xAI key. Your key is sent only to your provider and deleted when Chrome closes or after 1 to 24 hours.",
      img: {
        src: `${IMG}/ai.webp`,
        alt: "ADA Lens AI settings with provider choice, key field, automatic removal and daily limit",
      },
    },
    checklist: {
      eyebrow: "ADA checklist",
      heading: "ADA compliance checklist: what to fix first",
      intro:
        "The WCAG 2.2 AA problems we find most often on store pages, roughly in order of how many shoppers they block. ADA Lens checks every one of them.",
      items: [
        {
          title: "Images have useful alt text",
          desc: "Product photos describe the product; decorative images use empty alt.",
          ref: "WCAG 1.1.1",
        },
        {
          title: "Text has enough contrast",
          desc: "At least 4.5:1 for normal text and 3:1 for large text, including prices and sale badges.",
          ref: "WCAG 1.4.3",
        },
        {
          title: "Every form field has a label",
          desc: "Not just a placeholder that disappears when you type.",
          ref: "WCAG 1.3.1, 3.3.2",
        },
        {
          title: "Buttons and links have clear names",
          desc: "Icon buttons like cart, search and close are named; links say where they go.",
          ref: "WCAG 2.4.4, 4.1.2",
        },
        {
          title: "Everything works with a keyboard",
          desc: "Menus, variant pickers, cart drawers and pop-ups can be used and closed without a mouse.",
          ref: "WCAG 2.1.1, 2.1.2",
        },
        {
          title: "Focus is visible and not hidden",
          desc: "You can always see where you are, and sticky headers don’t cover it.",
          ref: "WCAG 2.4.7, 2.4.11",
        },
        {
          title: "Headings follow a logical order",
          desc: "One main heading and sections that describe their content.",
          ref: "WCAG 1.3.1, 2.4.6",
        },
        {
          title: "Tap targets are big enough",
          desc: "At least 24 by 24 pixels, so buttons are easy to hit on a phone.",
          ref: "WCAG 2.5.8",
        },
      ],
      note: "An automated scan covers a large share of these, not all of them. For a full audit, pair ADA Lens with a manual review using a keyboard and a screen reader.",
    },
    // The real ADA Lens privacy policy (last updated 1 December 2026).
    privacy: {
      title: "ADA Lens privacy policy",
      updated: "1 December 2026",
      intro:
        "Ingversions ADA Lens (“the extension”) is made by Ingversions Digital (ingversionsdigital.com).",
      sections: [
        {
          heading: "We don’t collect your data",
          paragraphs: [
            "The extension has no analytics, no tracking, no account and no server of ours.",
          ],
        },
        {
          heading: "What the extension reads",
          paragraphs: [
            "When you press Scan, it reads the page you are viewing (and, if you start a whole-site scan, the pages of that site) inside your browser to run accessibility, conversion and AI-readiness checks. To check AI-readiness it may request that website’s own robots.txt, llms.txt and sitemap. Results stay in your browser.",
          ],
        },
        {
          heading: "What is stored, and where",
          paragraphs: [
            "In your browser only: your prompt-format choice, scans you choose to save (scores and a compact list of findings, never full page HTML), whole-site scan progress, and, only if you add one, your AI API key, its settings and a daily usage counter. The key is removed automatically when Chrome closes, or after the 1, 8 or 24 hours you choose, or when you press “Remove key now”.",
          ],
        },
        {
          heading: "Optional AI fixes",
          paragraphs: [
            "If you add your own API key, the extension sends data to the one provider you chose, with your key: after each scan, for an AI review: the page address and title, and the list of findings (titles, severity, short sanitized HTML snippets and their visible text); also after each scan, for the AI checks: the text of images' alt attributes and file names, link and button text with link paths, headings, form labels and placeholders, video caption details, and short nearby text (no images, video or audio are sent); and, when you ask for an AI fix, a sanitized HTML snippet of the problem element and the rule details, and for site-wide drafts (such as llms.txt) the page's title, description, main headings, navigation links and robots.txt. Supported providers: Google Gemini, Groq, OpenRouter, Mistral, OpenAI, Anthropic, DeepSeek, xAI, or any OpenAI-compatible address you enter yourself (including a model server on your own computer).",
            "Typed form values, emails, phone numbers, tokens and free text hidden in data attributes are removed before sending. The extension also asks that provider for its list of models, to check that the key works.",
            "That provider’s own privacy terms apply to those requests, and so does where it stores data (for example, DeepSeek processes requests in China). Paid providers bill your own account; the extension never pays for or sees that usage.",
          ],
        },
        {
          heading: "What we never do",
          paragraphs: [
            "We do not sell, share or transfer any data, use it for advertising, or use it to determine creditworthiness.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: ["Ingversions Digital, ingversionsdigital.com"],
        },
      ],
    },
  },

  // Harsh's CRO auditor extension. Name from the 4 Dec meeting; screenshots and the final
  // feature list and privacy policy still to come from Harsh, so placeholders are shown.
  "cro-audit": {
    name: "Funnel Lens",
    storeUrl: null,
    heroImg: { src: null, alt: "Funnel Lens side panel" },
    checksHeading: "A conversion audit of any page, in one scan",
    checks: [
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
        title: "Product page content",
        desc: "Clear product information, prices and options, so shoppers know exactly what they are buying.",
      },
      {
        title: "Ready-to-paste fixes",
        desc: "A fix for every problem it finds, ready for your developer, your AI coding tool or your Shopify theme.",
      },
    ],
    steps: [
      {
        img: null,
        alt: "Funnel Lens scan results",
        title: "Scan the page",
        desc: "Open any product, collection or landing page and press Scan.",
      },
      {
        img: null,
        alt: "A Funnel Lens finding with its fix",
        title: "See what blocks sales",
        desc: "Each issue explains why it costs sales and what to change.",
      },
      {
        img: null,
        alt: "Funnel Lens report",
        title: "Fix and rescan",
        desc: "Make the changes, scan again and check what improved.",
      },
    ],
    privacy: {
      title: "Funnel Lens privacy policy",
      updated: null,
      intro:
        "Funnel Lens is a free Chrome extension made by Ingversions Digital (ingversionsdigital.com).",
      sections: [
        {
          heading: "Coming soon",
          paragraphs: [
            "The full privacy policy for Funnel Lens will be published here before the extension is available in the Chrome Web Store.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: ["Ingversions Digital, ingversionsdigital.com"],
        },
      ],
    },
  },
};

export default extensions;
