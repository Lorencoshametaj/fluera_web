import type { FeaturesCopy } from "./types";
import home from "../twoActHome/en";

const creditsOf = (step: string) => home.act1.steps.find((s) => s.id === step)?.credits;

const copy: FeaturesCopy = {
  meta: {
    title: "What you can do with Stilera — automatic lecture transcripts, review, exam and oral prep",
    description:
      "Automatic lecture transcripts, notes by pen or keyboard, free review, mock exams and oral exam practice: everything Stilera does, with the plan each needs.",
  },
  kicker: "Stilera, one thing at a time",
  title: "What you can do",
  hand: "…from lecture to exam.",
  lead: "Everything Stilera does today, in the order of a study day. Next to each one, the plan it needs.",
  plans: { free: "Free", mentor: "Mentor", anywhere: "Anywhere" },
  legend: {
    free: "no subscription",
    mentor: "with Mentor: the AI features",
    anywhere: "with Anywhere: more space and the shared canvas",
  },
  compare: "Compare plans →",
  indexTitle: "Contents",
  count: (n) => (n === 1 ? "1 thing" : `${n} things`),
  up: "↑ Contents",
  creditsLabel: "In the picture:",
  sections: {
    lesson: {
      anchor: "class",
      nav: "In class",
      title: "In class",
      intro: "Take notes however suits you: by pen, by keyboard, with a photo or with the lecturer’s slides. It all ends up on the same canvas.",
    },
    transcript: {
      anchor: "transcripts",
      nav: "Transcripts",
      title: "Lecture transcripts",
      intro: "Record the lecture and the transcript lands on your canvas by itself, ready to study.",
    },
    web: {
      anchor: "web",
      nav: "On the web",
      title: "On the web, with Stilonda",
      intro: "Stilonda is the browser inside Stilera: it opens next to your notes.",
    },
    study: {
      anchor: "study",
      nav: "When you study",
      title: "When you study",
      intro: "Your notes come back as questions. Review is free and works without AI; the tutor comes with Mentor.",
    },
    exam: {
      anchor: "exams",
      nav: "Exams and orals",
      title: "Exams and orals",
      intro: "Before the real exam, a mock one with questions born from your notes: written or out loud.",
    },
    subjects: {
      anchor: "maths",
      nav: "Maths and chemistry",
      title: "Maths and chemistry",
      intro: "Formulas, graphs and molecules on the same canvas as your notes.",
    },
    pdf: {
      anchor: "pdf",
      nav: "PDFs and documents",
      title: "PDFs and documents",
      intro: "The textbook, the slides and your notes in one place.",
    },
    classmates: {
      anchor: "classmates",
      nav: "With classmates",
      title: "With classmates",
      intro: "Share the canvas, and the transcript too.",
    },
    devices: {
      anchor: "devices",
      nav: "On every device",
      title: "On every device",
      intro: "Phone, tablet and computer, with the same account.",
    },
    privacy: {
      anchor: "privacy",
      nav: "Your privacy",
      title: "Your privacy",
      intro: "Your notes stay yours.",
    },
  },
  privacyPoints: [
    { title: "Encrypted on your device", line: "The database of your canvases is encrypted on your phone, tablet and computer." },
    { title: "No ads", line: "No adverts and no ad tracking." },
    { title: "Works without AI too", line: "The canvas, every way of taking notes (with 4 transcripts a month) and review work with no subscription." },
    { title: "Your voice stays on the device", line: "In the oral exam your voice isn’t recorded: only the text of your answer goes to the AI." },
  ],
  features: {
    pen: {
      title: "By pen",
      line: "Write the lecture by hand, on a tablet or on a computer with a pen; Stilera files it in the right course.",
      alt: "Thermodynamics notes handwritten on the canvas: the title “Thermodynamics”, the first law ΔU = Q − W and a diagram.",
    },
    keyboard: {
      title: "By keyboard",
      line: "No tablet? Type: the text joins the same courses and the same review.",
      alt: "On the same canvas, next to the handwritten notes, a typed block: “Second law”, with a bullet list and a ticked box.",
    },
    board: {
      title: "A photo of the whiteboard",
      line: "Stilera cleans up the photo and files it in the course. With Mentor it also reads formulas and concepts.",
      alt: "On a phone, the photo of a physics whiteboard and below it the panel “Read from the board” with the formulas and concepts it found.",
    },
    slides: {
      title: "The lecturer’s slides",
      line: "PowerPoint or Word turn into a PDF you write on with the pen.",
      alt: "A slide “The second law” with three points; the formula ΔS ≥ 0 is circled by pen with the note “only goes up!”.",
    },
    cuts: {
      title: "The course splits into concepts",
      line: "Your notes cut themselves into concepts; if it gets one wrong, you fix it. With Mentor each one also gets a name.",
      alt: "Biochemistry notes split into boxes, each with its name: “Glycolysis”, “Krebs cycle”, “Electron transport”.",
    },
    transcript: {
      title: "Record, and the transcript is ready",
      line: "The transcript arrives on the canvas ready to write on. 4 a month free, unlimited with Mentor.",
      alt: "A lecture transcript on the canvas, split into chapters with the minutes of the recording.",
    },
    "exam-asks": {
      title: "It’s on the exam",
      line: "The sentences where the lecturer says something will be on the exam, gathered with their minute. One tap covers them with a box, and in review they come first.",
      alt: "The transcript reader with the “On the exam” tab open: three sentences from the lecturer, each with its minute, and the “On the exam” mark in the margin.",
    },
    "hear-again": {
      title: "Hear how they said it",
      line: "During review, play back the moment in the lecture where it was explained.",
      alt: "On a phone, the “Compare by eye” review with the button to hear the lecture again at the right minute.",
    },
    web: {
      title: "A sentence from the web, with its source",
      line: "Lasso a sentence on the page with the pen and it lands in your notes, with the link it came from.",
      alt: "On a computer, the “Phagocytosis” canvas on the left and Stilonda with the Wikipedia page on the right: the lassoed sentence is in the notes and highlighted on the page.",
      credits: creditsOf("web"),
    },
    lens: {
      title: "Search with Google Lens",
      line: "Crop a figure from a PDF and search it with Google Lens: the results open in Stilonda, right beside it.",
      alt: "The PDF “The neuron” open in Stilera: a blue box around the drawing of the synapse and, in the crop bar, the “Search with Google Lens” button.",
      credits: [{ work: "the drawing of the neuron by LadyofHats", href: "https://commons.wikimedia.org/wiki/File:Complete_neuron_cell_diagram_en.svg", license: "public domain" }],
    },
    "video-corner": {
      title: "The video lecture in a corner",
      line: "The video stays in a corner and keeps playing while you write; one tap puts that minute in your notes.",
      alt: "Handwritten “Water cycle” notes; top right, the water-cycle video keeps playing in a small window, and the notes hold a “▶ 0:18” card.",
      credits: creditsOf("video-lectures"),
    },
    "lecture-ear": {
      title: "Transcripts of video lectures",
      line: "On some recorded-lecture platforms, the lecture you watch in Stilonda turns into a transcript. Not on Linux yet.",
      alt: "Stilonda on a recorded-lecture portal: under the video, the strip that shows the transcript is listening.",
    },
    veil: {
      title: "Your notes get covered",
      line: "Say what stuck, tap the veil and look; review decides when to bring it back.",
      alt: "Review of “One turn of the Krebs cycle”: some words of the notes are covered, next to them the written answer and the buttons to say how it went.",
    },
    boxes: {
      title: "Cover part of a photo or a page",
      line: "A box on a photo, a slide or a PDF: tomorrow it comes back in review, covered.",
      alt: "A photo with three boxes, Evaporation, Condensation and Precipitation, and a note saying they’ll come back tomorrow in review, covered.",
    },
    rewrite: {
      title: "Rewrite the course without looking",
      line: "Your notes get covered one after another: write what you remember and compare by eye.",
      alt: "“Compare by eye”: the “Glycolysis” and “Krebs cycle” notes on the right, space to rewrite them on the left and the buttons “Yes”, “Partly”, “No”.",
    },
    where: {
      title: "Where did you write it?",
      line: "Tap the spot on the canvas where you think you wrote it. It’s a game, with no score.",
      alt: "The game “Where did you write it?” asks for “Glycolysis” and invites you to tap the spot on the canvas where it was written.",
    },
    "next-day": {
      title: "The next day, one question",
      line: "One invitation a day, and on your phone the “To review today” widget. No points, no streaks to keep.",
      alt: "On a phone, the next-day invitation: “Part of it stayed with you”, offering a round of “where did you write it”.",
    },
    tutor: {
      title: "Ask me questions",
      line: "The tutor asks you to explain what you wrote; it won’t give you the answer.",
      alt: "Next to the “Glycolysis” notes, a tutor question born from the notes and the answer written by pen.",
    },
    exam: {
      title: "The mock exam",
      line: "Closed book, with questions from your notes; say how sure you are and at the end see where you went wrong.",
      alt: "The end of a mock exam: the score and the list of questions, each with how it went.",
    },
    oral: {
      title: "The oral exam, out loud",
      line: "Answer by speaking; at the end you get the report, and an estimated grade on your country’s scale if you sit it like the real exam.",
      alt: "On a phone, an oral-exam question about glycolysis, the answer being written as you speak and the “I’m done” button.",
    },
    solve: {
      title: "Solve with me",
      line: "Stuck on an exercise? One hint at a time; you write the solution.",
      alt: "The equation 2x + 3 = 11 solved by hand: one step is marked and next to it is “Recheck this step”.",
    },
    "past-exams": {
      title: "Past exam papers",
      line: "Add them from a PDF, a photo or text: next to each concept you see how many exams asked it.",
      alt: "The past exams section of a course: the concepts asked most often, each with how many exams asked it, and the list of sittings.",
    },
    formulas: {
      title: "Handwritten formulas",
      line: "Write a formula by hand and it becomes a real formula. Without Mentor you type it in LaTeX.",
      alt: "Under the handwritten “Area under x²”, the integral from 0 to 1 of x² set as a formula, equal to 1/3.",
    },
    graphs: {
      title: "From formula to graph",
      line: "The graph comes from the formula, with zeros and minimums marked; move a parameter and it animates.",
      alt: "The graph of a parabola with its two zeros and its minimum marked, and below where it decreases and increases.",
    },
    "graphs-3d": {
      title: "Graphs in space",
      line: "Surfaces and curves in 3D, to turn with your finger.",
      alt: "A saddle-shaped surface coloured from bottom to top, with a hint to drag it to turn it.",
    },
    molecules: {
      title: "Molecules",
      line: "The molecule on your canvas, with its formula and molar mass. With Mentor you can also look it up by name.",
      alt: "The structure of caffeine with its name, the formula C₈H₁₀N₄O₂ and the molar mass.",
    },
    "periodic-table": {
      title: "The periodic table",
      line: "Always next to your notes, with a card for every element.",
      alt: "On a phone, handwritten chemistry notes and below them the periodic table open on aluminium, silicon, phosphorus and sulfur.",
    },
    pdf: {
      title: "Write on your PDFs",
      line: "Textbooks and slides open in the reader: highlight and write in the margin, your device’s voice reads them to you sentence by sentence, and on the canvas the card shows the page you were on.",
      alt: "A textbook page on the water cycle with two highlighted sentences and two pen notes in the margin.",
    },
    lasso: {
      title: "Move it, and the rest makes room",
      line: "Lasso part of your notes and take it where it’s needed; the notes nearby move by themselves. A diagram drawn by hand goes into the transcript as a sharp figure, and a tap on the figure takes you back to it on the canvas.",
      alt: "Biochemistry notes: the “Electron transport” block is lassoed, with the command bar below.",
    },
    export: {
      title: "Export to PDF",
      line: "The transcript becomes a PDF: with your marks for you, clean for others, or in LaTeX for Overleaf.",
      alt: "The export window with three choices: for me, for classmates and for Overleaf.",
    },
    timelapse: {
      title: "Watch how you wrote it",
      line: "The time-lapse replays the page stroke by stroke, and you export it as a video.",
      alt: "The video editor: the “Photosynthesis” page rewrites itself stroke by stroke, with the playback bar below.",
    },
    together: {
      title: "Write together",
      line: "Share the canvas and write together, each with your own pen. The person inviting needs Anywhere; whoever joins can be on any plan.",
      alt: "A shared canvas: next to the notes, a classmate’s pen with her name.",
    },
    "for-classmates": {
      title: "The transcript for classmates",
      line: "Export it as a clean PDF, without your marks, and send it to whoever you like.",
      alt: "On a phone, the window to export the transcript with the choices for me, for classmates and for review.",
    },
    devices: {
      title: "The same canvas, everywhere",
      line: "Your canvases are the same on every device, free up to 500 MB; with Anywhere 20 or 60 GB. It works offline too.",
      alt: "The same “Thermodynamics” canvas open on a computer, a tablet and a phone.",
    },
  },
  end: {
    hand: "your next lecture",
    title: "take it here.",
    beta: "The beta is open. Join our Discord: in your device’s channel you’ll find the link to install it.",
    back: "← Back to the home page",
  },
};

export default copy;
