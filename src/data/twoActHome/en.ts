import type { TwoActHomeCopy } from "./types";

// The short home (board of queue 383, price band of 392, 22/12/2026): few
// words, one clip per idea. The details live in the cards of «What you can do»
// (../features/en.ts), the prices in /pricing/.

const copy: TwoActHomeCopy = {
  meta: {
    title: "Stilera — From lecture to exam, on one canvas",
    description:
      "Take notes your way, on one canvas: pen, keyboard, voice, whiteboard, slides, the web, video lectures. Stilera sorts them into concepts and quizzes you on what you wrote. The canvas and the review are free, forever.",
  },
  ids: {
    start: "start",
    act1: "take-notes",
    bridge: "one-canvas",
    act2: "study",
    more: "more",
    pricing: "pricing",
    privacy: "privacy",
    download: "download",
  },
  header: {
    homeLabel: "Stilera, top of the page",
    navLabel: "Sections",
    nav: { act1: "Take notes", act2: "Study", features: "What you can do", method: "Method", pricing: "Pricing", privacy: "Privacy" },
    cta: "Join the beta",
  },
  stores: { soon: "Soon on" },
  hero: {
    titleBefore: "From lecture to exam,",
    titleMark: "on one canvas",
    titleAfter: ".",
    hand: "…and your notes quiz you.",
    body: "Take notes any way you like: pen, keyboard, voice, a photo of the whiteboard, slides, the web. Stilera sorts them into concepts, then quizzes you on what you wrote.",
    storesLine: "Canvas and review free, forever · no ads · Android, iPhone and iPad, Windows, macOS, Linux",
    path: {
      label: "The path of this page",
      steps: [
        { title: "Take notes", sub: "seven ways", target: "act1" },
        { title: "It sorts itself", sub: "into courses and concepts", target: "cuts" },
        { title: "Study", sub: "review, tutor, exam", target: "act2" },
      ],
    },
    tour: {
      button: "Watch the whole round",
      sub: "from lecture to exam, no sound needed",
      title: "The whole round: from lecture to exam",
      close: "Close",
      chapters: "Chapters of the video",
      alt: "A silent video, one and a half minutes, of the real app. In the lecture, notes on cellular respiration are written with the pen on a tablet. In the evening, on the laptop, the same canvas gets the slides, a typed line and the recorded lecture, which plays over the notes. The notes are cut into concepts, each gets its name, and the lecture goes into the Biochemistry course. The next day the phone asks what you remember. Then the course is rewritten without looking and compared with the notes, and at the end there is a written practice exam and an oral one.",
      subtitles: "English",
    },
    alt: "Stilera on a computer, the real app with its English interface. A canvas titled “Cellular respiration” holds every kind of note: handwritten lines on glycolysis, “Krebs cycle” typed with the keyboard, a photo of the whiteboard, the lecture slides, the write-up of the recorded lecture and a sentence taken from the web. On the right, beside the notes, the browser shows the genome.gov page “Mitochondria” with that sentence highlighted in yellow and “1 mark” in the bar. Then the canvas fills the screen and the video lecture “What Is Aerobic Respiration?” keeps playing in a small window at the top right. The pointer clicks “Add to note at this minute”, and a card “▶ 2:24 · What Is Aerobic Respiration? | Physiology | Biology | FuseSchool, youtube.com” is placed in the notes under the slides, while the video goes on.",
    caption: "the real app, not a drawing",
    notes: {
      pen: "with the pen",
      keyboard: "typed",
      whiteboard: "from the whiteboard",
      slides: "from the prof’s slides",
      web: "from the web, with its source",
      transcript: "from the recorded lecture",
      browser: "the browser opens beside your notes",
      miniVideo: "the lecture keeps playing",
      videoMinute: "that minute, in your notes",
    },
    notesLine: "pen, keyboard, whiteboard, slides and the lecture write-up; the browser beside, the video lecture on top: all on one canvas",
    credits: [
      { work: "the genome.gov glossary entry “Mitochondria”, Courtesy: National Human Genome Research Institute", href: "https://www.genome.gov/genetics-glossary/Mitochondria", license: "public domain" },
      { work: "the video “What Is Aerobic Respiration?” by FuseSchool – Global Education", href: "https://www.youtube.com/watch?v=ZkqEno1r2jk", license: "CC BY 3.0", licenseHref: "https://creativecommons.org/licenses/by/3.0/" },
    ],
  },
  take: {
    title: "Take notes your way.",
    cutsId: "cuts",
    body: "Seven ways, one canvas: mix them in the same lecture. Then Stilera sorts everything into courses and concepts. If it cuts something badly, you fix it.",
    clipAlt: "Stilera on a computer: next to handwritten thermodynamics notes you click and type. “Second law” becomes a heading, a dash becomes a bulleted list that continues with Enter, “e = 1 − Tc/Th” between two dollar signs becomes a formula, and “[]” becomes a checkbox that, clicked, ticks and strikes through “read chapter 4”.",
    ways: [
      { id: "pen", name: "Pen", hand: "by hand", feature: "pen" },
      { id: "keyboard", name: "Keyboard", hand: "on your computer", feature: "keyboard" },
      { id: "transcript", name: "Voice", hand: "you get a write-up", feature: "transcript" },
      { id: "board", name: "Whiteboard", hand: "one photo", feature: "board" },
      { id: "slides", name: "Slides and Word", hand: "write on them", feature: "slides" },
      { id: "web", name: "Web", hand: "with its source", feature: "web" },
      { id: "video-lectures", name: "Video lectures", hand: "above your notes", feature: "video-corner" },
    ],
  },
  veil: {
    id: "veil",
    hand: "then, when you study…",
    title: "Do you really know what you wrote?",
    pill: "Free · no AI",
    body: "Your notes get covered and ask you what you remember. No flashcards to make: the questions grow out of what you wrote.",
    method: "Why cover them? The method, in six pictures\u00a0→",
    clipAlt: "On the canvas of the Biochemistry course the review starts: veils cover the handwritten notes, the pen writes the answer “acetyl-CoA → citrate” in the panel, then a finger uncovers “Krebs cycle” to compare; the same with a box on the photo (“Matrix”) and one on the PDF page (“citrate”).",
    steps: [
      { title: "They get covered", body: "Only the name is left: “Krebs cycle”." },
      { title: "You answer your way", body: "Out loud, in your head, or in writing." },
      { title: "You tap the veil and look", body: "You say whether you remembered it. The review decides when to bring it back." },
    ],
    alsoLabel: "and, always free:",
    also: [
      { id: "boxes", text: "cover part of a photo or a slide", feature: "boxes" },
      { id: "rewrite", text: "rewrite the course without looking", feature: "rewrite" },
      { id: "where", text: "where did you write it?", feature: "where" },
      { id: "next-day", text: "the next day, one question", feature: "next-day" },
    ],
  },
  exam: {
    id: "exam",
    title: "The exam before the exam.",
    pill: "With Mentor",
    body: "Questions born from your notes, with the book closed. Better to find out tonight than at the exam.",
    written: {
      title: "Written",
      body: "You hand in saying how sure you are. At the end you see where you were wrong exactly when you were sure.",
      clipAlt: "An exam question with the answer written by hand",
    },
    oral: {
      id: "oral",
      title: "Oral",
      body: "It reads you the question, you answer by speaking. Your voice stays on the device: only the text goes to the AI.",
      clipAlt: "On a phone, Mentor's oral exam: Stilera reads the question on glycolysis out loud, the spoken answer turns into text one whole sentence at a time, then a follow-up question comes, and the report with what you knew.",
    },
    alsoLabel: "and then, there’s this too:",
    also: [
      { id: "tutor", text: "the tutor that gets you to explain", feature: "tutor" },
      { text: "the exercise, one step at a time", feature: "solve" },
      { text: "write on your PDFs", feature: "pdf" },
    ],
  },
  allFeatures: "Everything you can do →",
  creditsLabel: "In the demo:",
  free: {
    title: "The canvas is free. Forever.",
    body: "You pay only for more space, or for the AI that reads your notes.",
    button: "See the prices",
  },
  privacy: {
    title: "Your notes stay yours.",
    points: [
      { title: "What you write is encrypted on your device", body: "Photos, PDFs and recordings are separate files, which Stilera does not encrypt." },
      { title: "No ads", body: "Stilera lives on subscriptions, not on your data." },
      { title: "Works without AI too", body: "The canvas and the review don’t need it." },
    ],
  },
  download: {
    hand: "your next lecture",
    title: "take it here.",
    beta: {
      line: "The beta is open. On our Discord, the channel for your device has the link to install it.",
      button: "Join the beta on Discord",
    },
    open: {
      line: "The beta is open to everyone. Pick your device and start.",
      go: "Download Stilera",
      button: "Download for {os}",
      install: "Install with {place}",
      meta: "Version {version} · {size}",
      needs: {
        windows: "For Windows 10 or later. If you see a warning, choose “More info”, then “Run anyway”.",
        macos: "For macOS 13.4 or later. Open the file and drag Stilera to Applications.",
        linux: "You need Flatpak. Open the file with the program you use to install apps.",
      },
      after: {
        title: "Your download is starting. Now:",
        steps: {
          windows: ["If the browser stops the file, choose to keep it.", "Open the file you downloaded.", "If you see a warning, choose “More info”, then “Run anyway”. It shows up because the app is new."],
          macos: ["Open the file you downloaded.", "Drag Stilera to the Applications folder.", "Open Stilera from there. If your Mac asks you to confirm, choose “Open”."],
          linux: ["Open the file with the program you use to install apps.", "Stay online: the first time it may download other components."],
        },
        help: "Something wrong? See Help",
      },
      testFlight: "TestFlight is Apple’s app for trial versions. It’s free.",
      others: "For your other devices",
      send: { line: "Want it on your computer too?", button: "Send yourself the link", copied: "Link copied" },
      ios: "iPhone and iPad",
      soon: "Coming soon",
      talk: { before: "Got a question, or something isn’t working?", link: "Come to our Discord", after: ", if you like." },
    },
  },
  footer: {
    name: "Stilera",
    place: "Padova",
    navLabel: "Help, legal pages and contact",
    help: "Help",
    privacyPolicy: "Privacy policy",
    terms: "Terms",
    language: "Language",
  },
};

export default copy;
