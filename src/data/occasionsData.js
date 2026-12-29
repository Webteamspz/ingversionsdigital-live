// Banner copy for each sale occasion. The dates live in src/utils/occasions.js.
// `today` replaces the fields it names on the day itself.
export const occasionBanner = {
  cta: { label: "See Pricing", to: "/pricing", scrollTo: "pricingHero" },
  hideOn: ["/pricing", "/blog", "/ab-test-simulator"],
  autoOpenMs: 40000,
};

// An occasion with no copy here shows no banner. Black Friday, Cyber Monday, Christmas and New Year
// need new copy before their next run: the old text promised 50% off every plan.
export const occasions = {
  newClient: {
    name: "New client offer",
    ring: "NEW CLIENTS • 10% OFF • ",
    badge: "Offer ends in",
    eyebrow: "For new clients",
    title: "10% off your monthly CRO plan",
    text: "New clients who sign up by January 31, 2027 get 10% off the Starter, Growth or Premium plan.",
    today: {
      badge: "Last day",
      eyebrow: "Ends tonight",
      text: "Last day for new clients to get 10% off the Starter, Growth or Premium plan.",
    },
  },
};

// Shown next to the plan prices while the offer runs.
export const newClientNote = "10% off for new clients who sign up by January 31, 2027.";

// The tag next to a sale price.
export const saleTag = (percent) => `${percent}% OFF`;
