export interface ProofScreenshot {
  src: string;
  alt: string;
}

export const site = {
  siteUrl: "https://systelligence.io",
  bookingUrl: "https://cal.com/fahim-ferdous-y8unrv/15min", // Calendly or Cal.com link. Every CTA uses this.
  foundingSpotsTotal: 10,
  foundingSpotsLeft: 7, // Must always be true. Founder updates this by hand.
  vslUrl: "/vsl/systelligence-vsl.mp4", // Hero video (e.g. Loom, Vimeo, YouTube, or MP4 URL). Empty = hide player, keep hero layout intact.
  vslThumbnail: "/vsl/systelligence-poster.jpg", // Path or URL to thumbnail image for the hero VSL.
  proofScreenshots: [] as ProofScreenshot[], // Empty = hide the whole proof section.
  footer: {
    email: "",
    linkedin: "",
    postalAddress: "",
  }, // Empty = hide that item.
  analytics: {
    enabled: false,
  },
};
