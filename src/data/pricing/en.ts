import type { PricingData } from "../types";

// Listino del 22/10/2026 coi nomi della tavola «I piani di Stilera» (26/10):
// Stilera (gratis), Stilera Ovunque, Stilera Mentore, Stilera Ovunque + Mentore,
// tradotti in ogni lingua con le stesse parole dell’app (ARB del motore).
// `public_truth_gate.dart` lega prezzi e periodi a FlueraPricing per `id`, e
// i nomi a `abbonamenti_piano*` della stessa lingua.

const data: PricingData = {
  tiers: [
    {
      id: "free",
      name: "Stilera",
      price: "€0",
      period: "forever",
      tagline:
        "The full canvas, review and courses. No subscription and no expiry.",
      features: [
        "Infinite canvas and handwriting",
        "Review, courses, every brush and export",
        "4 new lecture write-ups a month",
        "Mentor free to try for 14 days",
        "500 MB that match on all your devices, without audio",
        "Works offline too: your canvases stay on your device",
      ],
      cta: { label: "Start free", href: "/beta" },
      highlighted: false,
    },
    {
      id: "cloud",
      name: "Stilera Anywhere",
      price: "€29.99",
      period: "per year · annual only · 60 GB at €44.99 / year",
      tagline:
        "Everything on your phone, tablet and computer, without worrying about space.",
      features: [
        "20 GB instead of the Free plan’s 500 MB",
        "Recorded lectures, audio included, on every device",
        "Share a canvas and write on it together",
        "If you cancel, you have 6 months to download everything. Your handwritten notes stay forever.",
        "No extra study features: they’re all in the Free plan already",
      ],
      cta: { label: "Choose Anywhere", href: "/beta" },
      highlighted: false,
    },
    {
      id: "ia",
      name: "Stilera Mentor",
      price: "€9.99",
      period: "per month · €84.99 / year (save €34.89)",
      tagline:
        "A tutor who’s read your notes, with a monthly allowance always shown as a percentage.",
      features: [
        "Unlimited lecture write-ups",
        "Asks you questions about what you wrote",
        "Gives you an oral exam and tells you what is missing",
        "Gives a title to every concept you write",
        "Turns handwritten formulas into editable ones",
        "Solve with me: exercises step by step, without giving you the answer",
        "A monthly allowance, always shown as a percentage",
        "The first 14 days are free",
      ],
      cta: { label: "Try Mentor", href: "/beta" },
      highlighted: false,
    },
    {
      id: "cloud_ia",
      name: "Stilera Anywhere + Mentor",
      price: "€99.99",
      period: "per year · save €14.99 compared with the two separately · with 60 GB €119.99 / year",
      tagline:
        "All of Stilera, on every device, with the tutor. The recommended plan.",
      features: [
        "What Mentor does on one device is on all of them, without the 500 MB limit and with your lectures’ audio",
        "All of Anywhere: 20 GB and lectures with audio",
        "All of Mentor: questions, exam, titles and formulas",
        "A monthly allowance, always shown as a percentage",
        "Annual only",
      ],
      cta: { label: "Choose Anywhere + Mentor", href: "/beta" },
      highlighted: true,
      badge: "Recommended",
    },
  ],
  faq: [
    {
      q: "How do I see how much Mentor I have left?",
      a: "In the app, always. A meter shows, as a percentage, how much of this month’s Mentor allowance you have left, when it refills (on the 1st of the month) and how long it lasts at your pace. No hidden limits and no credits to convert in your head: what you see is what you have.",
    },
    {
      q: "What if this month’s Mentor runs out?",
      a: "Review, courses and your notes always work, even without Mentor. Mentor comes back on the 1st of the month; if you need it sooner, you can turn on the exam reserve or add a little more from the app.",
    },
    {
      q: "If I buy once, does it work on all my devices?",
      a: "Yes. You subscribe inside the Stilera app on your phone or tablet, through the App Store or Google Play, and pay with the methods saved in your store account. Your plan then works on every device where you sign in with the same account, computers included.",
    },
    {
      q: "Do I need Anywhere to have my canvases on all my devices?",
      a: "No. Stilera free keeps your canvases the same on phone, tablet and computer too, up to 500 MB and without the audio of recorded lectures: sign in with the same account and turn on “Sync across your devices”. Anywhere raises the space to 20 GB (or 60 GB) and brings your recorded lectures to your other devices as well. Without a connection your canvases keep working, on the device.",
    },
    {
      q: "Is there a free trial?",
      a: "Yes: 14 days, on Mentor only. You can cancel from the store at any time before the trial ends. Free Stilera never expires and asks for no payment.",
    },
    {
      q: "What happens to my canvases if I cancel?",
      a: "They stay yours, on your device: canvas, review, courses, brushes and export keep working for free. If you had Anywhere, you get 6 months to download everything, and your handwritten notes stay forever. Nothing is deleted without an explicit action from you.",
    },
    {
      q: "Refund policy?",
      a: "Refund and withdrawal terms depend on the store and purchase channel. The applicable policy is shown before you confirm; for help, email support@stilera.app from the address you signed up with.",
    },
  ],
};

export default data;
