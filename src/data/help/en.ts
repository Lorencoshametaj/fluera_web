import { DOWNLOADS_OPEN } from "../../lib/site.ts";
import type { HelpCopy } from "./types";

const copy: HelpCopy = {
  meta: {
    title: "Help · Stilera",
    description:
      "How to start with Stilera, install the beta, sign in, get your canvases on several devices, record a lecture, cancel a subscription or delete your account.",
  },
  title: "Help",
  hand: "one thing at a time",
  lead: "How to begin, and what to do when something isn’t working.",
  lookFirst: "Something wrong? Look at the [known problems](knownProblems) first.",
  write: "Can’t find the answer? Write to [support@stilera.app](support).",
  start: {
    title: "Start in three steps",
    steps: [
      { title: "Open Stilera", line: "Tap “Start on a blank canvas”, or “Open a PDF” if you already have the slides. You don’t need an account: you just need to be 16." },
      { title: "Write what you’re studying", line: "With a pen, a finger or the keyboard. You never run out of space." },
      { title: "Come back tomorrow", line: "Stilera asks what you remember. You write it from memory, then compare." },
    ],
  },
  groups: [
    {
      id: "install",
      title: "Installing the beta",
      questions: [
        {
          id: "beta",
          q: "How do I join the beta?",
          a: DOWNLOADS_OPEN
            ? [
              "The beta is open to everyone. Go and [download Stilera](download), and pick your device.",
              "If your device is marked as coming soon, its version isn’t ready yet. You’ll find it there when it’s out.",
              "You don’t need Discord to install it. If you’d like to ask something or talk to people who use it, [we’re there too](discord).",
            ]
            : [
              "The beta is open to everyone, and it runs through Discord. You need a Discord account, which is free.",
              { steps: ["Join [Stilera’s Discord](discord).", "On the way in, pick the device you use.", "The beta channel for your device opens up. The link to install Stilera is there."] },
              "If there’s no link in the channel yet, the version for your device isn’t ready. You’ll find it there when it’s out.",
            ],
        },
        {
          id: "android",
          q: "On Android",
          a: DOWNLOADS_OPEN
            ? ["[Download Stilera](download) from Google Play: agree to take part in the test, then install the app like any other.", "You need Android 7 or later."]
            : ["The link is in the beta-android channel. It opens Stilera’s test on Google Play: agree to take part, then install the app like any other.", "You need Android 7 or later."],
        },
        {
          id: "iphone-ipad",
          q: "On iPhone and iPad",
          a: DOWNLOADS_OPEN
            ? ["First install TestFlight from the App Store: it’s Apple’s free app for trying apps that aren’t out yet. Then [download Stilera](download) on your iPhone or iPad.", "You need iOS 16 or iPadOS 16, or later."]
            : ["The link is in the beta-iphone-ipad channel. First install TestFlight from the App Store: it’s Apple’s free app for trying apps that aren’t out yet. Then open the link on your iPhone or iPad.", "You need iOS 16 or iPadOS 16, or later."],
        },
        {
          id: "computer",
          q: "On a computer",
          a: DOWNLOADS_OPEN
            ? [
              "[Download Stilera](download) for Windows, Mac or Linux and open the file.",
              "Windows: you need Windows 10 or later. The browser may stop the file: in Edge, choose Keep. Then Windows may show a warning: choose More info, then Run anyway. It shows up because the app is new and the file doesn’t have a paid signature yet.",
              "Mac: you need macOS 13.4 or later. Open the file, drag Stilera to the Applications folder and open it from there.",
              "Linux: you need Flatpak, which some systems don’t have at first. Open the file with the program you use to install apps. The first time it may download other components, so you need to be online.",
              "If the file doesn’t open on Linux, use the terminal in the folder where you downloaded it: `flatpak install --user app.stilera.Stilera.flatpak`",
            ]
            : ["In the beta-computer channel you’ll find the file to download, when it’s ready for your system: Windows, Mac or Linux.", "On a Mac you need macOS 13.4 or later."],
        },
      ],
    },
    {
      id: "account",
      title: "Your account",
      questions: [
        {
          id: "need-an-account",
          q: "Do I need an account?",
          a: ["Not to start writing. You need one to have the same canvases on several devices. When you sign in, the canvases already on that device come with you."],
        },
        {
          id: "sign-in",
          q: "How do I sign in?",
          a: [
            "Open “Settings” and tap “Sign in or create an account”. You can use Google, Apple or your email.",
            "With email you don’t need a password: tap “Email me a sign-in link” and open the link you get. If you do have a password and can’t remember it, tap “Forgot password?”.",
          ],
        },
        {
          id: "email-not-arriving",
          q: "The sign-in email isn’t arriving",
          a: [
            {
              steps: [
                "Wait a minute, then tap “Send it again”.",
                "Look in your spam folder: the sender is support@stilera.app.",
                "Check that you typed the address correctly. If it’s wrong, tap “Use a different email”.",
              ],
            },
            "Still nothing? Sign in with Google or Apple, or [write to us](support).",
          ],
        },
        {
          id: "link-not-working",
          q: "The link in the email doesn’t work",
          a: ["The link works for one hour, only once, and only on the device where you asked for it. If you read your email on another device, type the 8-digit code from the same email into the app."],
        },
      ],
    },
    {
      id: "devices",
      title: "Your canvases on several devices",
      questions: [
        {
          id: "several-devices",
          q: "How do I get my canvases on another device?",
          a: [
            { steps: ["Sign in with the same account on both.", "Open “Settings”, then “Data and cloud”.", "Turn on “Sync across your devices”."] },
            "It’s free up to 500 MB. Recorded lectures stay on the device where you record them. For more space, and to take those with you too, there’s [Anywhere](pricing).",
          ],
        },
        {
          id: "missing-canvas",
          q: "A canvas isn’t showing on my other device",
          a: [
            "On the device that has it, open “Settings”, then “Data and cloud”:",
            { steps: ["Check that “Sync across your devices” is on and that you have internet.", "Tap “Sync now”.", "Look at “Cloud storage”: if it’s full, new canvases wait."] },
            "Then do the same on the other one, and check that it’s the same account.",
          ],
        },
        {
          id: "offline",
          q: "Does it work without internet?",
          a: ["Yes. You can write and review without a connection: your canvases are on your device. When you’re back online, they reach your other devices too."],
        },
      ],
    },
    {
      id: "lectures",
      title: "Recording a lecture",
      questions: [
        {
          id: "record",
          q: "How do I record a lecture?",
          a: [
            { steps: ["Open a canvas, tap “Insert” and then “Record”.", "Meanwhile, take your notes as usual.", "When it’s over, tap “Stop recording”."] },
            "Before you record, ask whoever is teaching for permission.",
          ],
        },
        {
          id: "write-up",
          q: "How do I get a write-up of the lecture?",
          a: [
            "The first time you stop a recording, Stilera asks “Want a write-up of this lecture?”. Tap “Yes, make one”: it downloads, once, what it needs to recognize speech. From the next lecture on, the write-up makes itself.",
            "If it doesn’t start, open the recording’s options and tap “Make the write-up”.",
            "The speech becomes text on your device, and the recording stays there. How many write-ups you get each month depends on your [plan](pricing).",
          ],
        },
        {
          id: "empty-recording",
          q: "The recording is empty",
          a: ["In the settings of your phone, tablet or computer, check that Stilera is allowed to use the microphone. Then try a few seconds before the lecture starts."],
        },
      ],
    },
    {
      id: "cancel-and-delete",
      title: "Canceling and deleting",
      questions: [
        {
          id: "cancel",
          q: "How do I cancel my subscription?",
          a: [
            "In the store where you bought it: [Google Play](playSubscriptions) or the [App Store](appleSubscriptions). Choose Stilera and cancel.",
            "Removing the app or deleting your account doesn’t stop the subscription.",
          ],
        },
        {
          id: "delete-account",
          q: "How do I delete my account?",
          a: [
            "If you have a subscription, cancel it first. Then, in the app:",
            { steps: ["Open “Settings” and tap the card with your email.", "At the bottom, tap “Delete account”.", "Confirm with “Delete forever”."] },
            "Don’t have the app any more? [Here](deleteAccount) is how to ask by email, and what gets deleted.",
          ],
        },
      ],
    },
  ],
  known: {
    id: "known-problems",
    title: "Known problems",
    about: "What doesn’t work yet in Stilera {build}, and what to do meanwhile.",
    meanwhile: "Meanwhile:",
    report: "Found something else? Tell us from the app: open “Settings”, then “Help and info”, and tap “Report a problem”.",
  },
  plans: "Questions about plans, the trial or refunds? The answers are on the [pricing page](pricing).",
  end: {
    hand: "we’re here",
    title: "Didn’t find the answer?",
    line: "Tell us which device you use and what you see on the screen. A picture always helps.",
    discord: "Ask on Discord",
    back: "Back to the home page",
  },
};

export default copy;
