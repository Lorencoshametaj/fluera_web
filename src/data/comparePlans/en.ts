import type { ComparePlansCopy } from "./types";

// The words are the app's: the comparison "Free and Anywhere, side by side"
// (`piani_cf*` in the engine's ARB files) and the Mentor lines
// (`piani_ctxFuoriTesto`, `piani_meQuota`). Where each row comes from: `types.ts`.
const copy: ComparePlansCopy = {
  meta: {
    title: "Compare the Stilera plans",
    description:
      "Stilera free, Anywhere, Mentor and Anywhere + Mentor, line by line: cloud space, recorded lectures, shared canvases, the tutor and the exam.",
  },
  kicker: "Pricing",
  title: "Compare plans",
  lead: "The canvas, the review and courses are free, forever. This page only shows what changes from one plan to another.",
  hand: "…line by line.",
  short: { free: "Stilera", cloud: "Anywhere", ia: "Mentor", cloud_ia: "Anywhere + Mentor" },
  yes: "Yes",
  no: "No",
  rowsHeader: "What changes",
  everyPlan: {
    title: "In every plan, the free one included",
    items: [
      "The same canvases on phone, tablet and computer, with the same account",
      "The infinite canvas: pen, keyboard, voice, whiteboard photos and slides",
      "PDFs and Stilonda, the browser beside your notes",
      "The review, courses and “Quiz me”",
      "Brushes and export",
      "It works without a connection, on the device",
      "No ads",
    ],
  },
  mentorTrial: "Try 14 days free",
  groups: [
    {
      title: "On your devices",
      rows: [
        {
          label: "Cloud storage",
          values: { free: "500 MB", cloud: "20 or 60 GB", ia: "500 MB", cloud_ia: "20 or 60 GB" },
        },
        {
          label: "Canvases, review, courses, PDFs and photos",
          values: {
            free: "On all devices, up to 500 MB",
            cloud: "On all devices",
            ia: "On all devices, up to 500 MB",
            cloud_ia: "On all devices",
          },
        },
        {
          label: "Play a recorded lecture on another device",
          values: {
            free: "No, it stays on the device you recorded it on",
            cloud: true,
            ia: "No, it stays on the device you recorded it on",
            cloud_ia: true,
          },
        },
        {
          label: "Make a lecture write-up",
          note: "Recording and transcribing don’t count, and neither does redoing a write-up. The count starts again on the 1st of the month.",
          values: { free: "4 a month", cloud: "4 a month", ia: "Unlimited", cloud_ia: "Unlimited" },
        },
        {
          label: "Share a canvas and write on it together",
          note: "Whoever you invite can be on any plan, the free one too.",
          values: { free: false, cloud: true, ia: false, cloud_ia: true },
        },
        {
          label: "When you run out of space",
          values: {
            free: "New work stays on your device. Nothing is lost.",
            cloud: "New work stays on your device, or you can upgrade to 60 GB",
            ia: "New work stays on your device. Nothing is lost.",
            cloud_ia: "New work stays on your device, or you can upgrade to 60 GB",
          },
        },
        {
          label: "If you stop paying",
          values: {
            free: "There is nothing to pay",
            cloud: "You have 6 months to download everything. Your handwritten notes stay forever.",
            ia: "Mentor stops. Your notes, review and courses stay.",
            cloud_ia: "You have 6 months to download everything. Your handwritten notes stay forever.",
          },
        },
      ],
    },
    {
      title: "Mentor, which reads your notes",
      rows: [
        {
          label: "The tutor that asks you questions about what you wrote",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "The exam on your notes, written or out loud",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Solve with me: exercises step by step, without giving you the answer",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "A name for every concept you write",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Reads formulas and whiteboards",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Mentor’s work on all your devices",
          note: "Lecture write-ups, exams, titles and review: what it does on one device is on the others.",
          values: {
            free: false,
            cloud: false,
            ia: "Within 500 MB, without lecture audio",
            cloud_ia: "Yes, with 20 or 60 GB and lecture audio",
          },
        },
        {
          label: "Monthly allowance",
          note: "It refills on the 1st of the month.",
          values: {
            free: false,
            cloud: false,
            ia: "Always shown, as a percentage",
            cloud_ia: "Always shown, as a percentage",
          },
        },
      ],
    },
  ],
  priceNote: "Prices for Italy, in euros. Your app store shows the price for your country.",
  notes: [
    "Prices include VAT. You subscribe in the app, on your phone or tablet; the plan then works on all your devices, computers included. You cancel from Google Play or the App Store.",
  ],
  faqTitle: "Questions about the plans",
  end: {
    hand: "you start for free",
    title: "Try Stilera",
    button: "Join the beta",
    back: "Back to the home page",
  },
};

export default copy;
