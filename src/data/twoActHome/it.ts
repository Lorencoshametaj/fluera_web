import type { TwoActHomeCopy } from "./types";

// Testi della home corta (tavola del lavoro 383, fascia dei prezzi del 392,
// 22/12/2026): poche parole, un filmato per idea. I particolari stanno nelle
// schede di «Cosa puoi fare» (../features/it.ts), i prezzi in /it/pricing/.
// Le parole fra «» sono le stringhe vere dell'app (app_it.arb).

const copy: TwoActHomeCopy = {
  meta: {
    title: "Stilera — Dalla lezione all’esame, in un canvas solo",
    description:
      "Prendi appunti come vuoi, in un canvas solo: penna, tastiera, voce, lavagna, slide, web, videolezioni. Stilera li ordina in concetti e ti interroga su quello che hai scritto tu. Il canvas e il ripasso sono gratis, per sempre.",
  },
  ids: {
    start: "inizio",
    act1: "atto1",
    bridge: "passaggio",
    act2: "atto2",
    more: "anche",
    pricing: "prezzi",
    privacy: "privacy",
    download: "scarica",
  },
  header: {
    homeLabel: "Stilera, inizio della pagina",
    navLabel: "Sezioni",
    nav: { act1: "Prendi appunti", act2: "Studia", features: "Cosa puoi fare", method: "Metodo", pricing: "Prezzi", privacy: "Privacy" },
    cta: "Entra nella beta",
  },
  stores: { soon: "Presto su" },
  hero: {
    titleBefore: "Dalla lezione all’esame,",
    titleMark: "in un canvas solo",
    titleAfter: ".",
    hand: "…e gli appunti ti interrogano.",
    body: "Prendi appunti come vuoi: penna, tastiera, voce, foto della lavagna, slide, web. Stilera li ordina in concetti e poi ti interroga su quello che hai scritto tu.",
    storesLine: "Canvas e ripasso gratis, per sempre · senza pubblicità · Android, iPhone e iPad, Windows, macOS, Linux",
    path: {
      label: "Il percorso della pagina",
      steps: [
        { title: "Prendi appunti", sub: "in sette modi", target: "act1" },
        { title: "Si ordina da solo", sub: "in corsi e concetti", target: "cuts" },
        { title: "Studi", sub: "ripasso, tutor, esame", target: "act2" },
      ],
    },
    tour: {
      button: "Guarda il giro intero",
      sub: "dalla lezione all’esame, anche senza audio",
      title: "Il giro intero: dalla lezione all’esame",
      close: "Chiudi",
      chapters: "Capitoli del video",
      alt: "Un video muto di un minuto e mezzo con l’app vera, in inglese, e i sottotitoli in italiano. A lezione si scrivono a penna, sul tablet, gli appunti sulla respirazione cellulare. La sera, sul portatile, nello stesso canvas arrivano le slide, una riga scritta con la tastiera e la lezione registrata, che scorre sopra gli appunti. Gli appunti si dividono in concetti, ognuno prende il suo nome e la lezione finisce nel corso di Biochimica. Il giorno dopo il telefono chiede che cosa è rimasto. Poi si riscrive il corso senza guardare, lo si confronta con gli appunti, e alla fine ci sono un esame scritto e uno orale.",
      subtitles: "Italiano",
    },
    alt: "Stilera sul computer, con l'interfaccia in inglese. Un canvas intitolato “Cellular respiration” tiene appunti di ogni tipo: righe scritte a penna sulla glicolisi, “Krebs cycle” scritto con la tastiera, la foto della lavagna, le slide della lezione, la trascrizione della lezione registrata e una frase presa dal web. A destra, accanto agli appunti, il browser mostra la pagina “Mitochondria” di genome.gov con quella frase evidenziata in giallo e “1 mark” nella barra. Poi il canvas prende tutto lo schermo e la videolezione “What Is Aerobic Respiration?” continua in una finestrella in alto a destra. Il puntatore clicca “Add to note at this minute” e una scheda “▶ 2:24 · What Is Aerobic Respiration? | Physiology | Biology | FuseSchool, youtube.com” si posa negli appunti sotto le slide, mentre il video va avanti.",
    caption: "l'app vera, non un disegno",
    notes: {
      pen: "a penna",
      keyboard: "con la tastiera",
      whiteboard: "dalla lavagna",
      slides: "dalle slide del prof",
      web: "dal web, con la sua fonte",
      transcript: "dalla lezione registrata",
      browser: "il browser si apre accanto agli appunti",
      miniVideo: "la lezione continua",
      videoMinute: "quel minuto, negli appunti",
    },
    notesLine: "penna, tastiera, lavagna, slide e sbobina; il browser accanto, la videolezione sopra: tutto nello stesso canvas",
    credits: [
      { work: "la voce «Mitochondria» del glossario di genome.gov, Courtesy: National Human Genome Research Institute", href: "https://www.genome.gov/genetics-glossary/Mitochondria", license: "pubblico dominio" },
      { work: "il video «What Is Aerobic Respiration?» di FuseSchool – Global Education", href: "https://www.youtube.com/watch?v=ZkqEno1r2jk", license: "CC BY 3.0", licenseHref: "https://creativecommons.org/licenses/by/3.0/deed.it" },
    ],
  },
  take: {
    title: "Prendi appunti come vuoi.",
    cutsId: "ritagli",
    body: "Sette modi, un canvas solo: li mescoli nella stessa lezione. Poi Stilera ordina tutto in corsi e concetti. Se taglia male, correggi tu.",
    clipAlt: "Stilera sul computer: accanto agli appunti a mano di termodinamica si clicca e si scrive con la tastiera. “Second law” diventa un titolo, il trattino diventa un elenco puntato che continua con Invio, “e = 1 − Tc/Th” scritta fra due dollari diventa una formula, e “[]” diventa una casella che con un clic spunta e barra “read chapter 4”.",
    ways: [
      { id: "penna", name: "Penna", hand: "a mano", feature: "pen" },
      { id: "tastiera", name: "Tastiera", hand: "al computer", feature: "keyboard" },
      { id: "sbobina", name: "Voce", hand: "esce la sbobina", feature: "transcript" },
      { id: "lavagna", name: "Lavagna", hand: "una foto", feature: "board" },
      { id: "slide", name: "Slide e Word", hand: "ci scrivi sopra", feature: "slides" },
      { id: "web", name: "Web", hand: "con la fonte", feature: "web" },
      { id: "videolezione", name: "Videolezioni", hand: "sopra gli appunti", feature: "video-corner" },
    ],
  },
  veil: {
    id: "velo",
    hand: "poi, quando studi…",
    title: "Sai davvero quello che hai scritto?",
    pill: "Gratis · senza IA",
    body: "Gli appunti si coprono e ti chiedono che cosa ti è rimasto. Niente carte da preparare: le domande nascono da quello che hai scritto tu.",
    method: "Perché si coprono? Il metodo, in sei figure\u00a0→",
    clipAlt: "Sul canvas del corso Biochemistry parte il ripasso: i veli coprono gli appunti a mano, la penna scrive nel pannello la risposta “acetyl-CoA → citrate” e poi il dito scopre “Krebs cycle” per confrontarla; lo stesso con un riquadro della foto (“Matrix”) e uno della pagina del PDF (“citrate”).",
    steps: [
      { title: "Si coprono", body: "Resta solo il nome: «Ciclo di Krebs»." },
      { title: "Rispondi come vuoi", body: "A voce, a mente, o scrivendo." },
      { title: "Tocchi il velo e guardi", body: "Dici tu se ti era rimasto. Il ripasso decide quando riproportelo." },
    ],
    alsoLabel: "e, sempre gratis:",
    also: [
      { id: "riquadri", text: "copri un pezzo di foto o di slide", feature: "boxes" },
      { id: "riscrivi", text: "riscrivi il corso senza guardare", feature: "rewrite" },
      { id: "dove", text: "dove l’avevi scritto?", feature: "where" },
      { id: "giorno-dopo", text: "il giorno dopo, una domanda", feature: "next-day" },
    ],
  },
  exam: {
    id: "esame",
    title: "L’esame prima dell’esame.",
    pill: "Con Mentore",
    body: "Domande nate dai tuoi appunti, a libro chiuso. Meglio scoprirlo stasera che all’appello.",
    written: {
      title: "Scritto",
      body: "Consegni dicendo quanto sei sicuro. Alla fine vedi dove sbagliavi proprio quando eri sicuro.",
      clipAlt: "Una domanda d'esame con la risposta scritta a mano",
    },
    oral: {
      id: "orale",
      title: "Orale",
      body: "Ti legge la domanda, tu rispondi parlando. La voce resta sul dispositivo: all’IA va solo il testo.",
      clipAlt: "Sul telefono, l'esame orale del Mentore: Stilera legge a voce la domanda sulla glicolisi, la risposta detta diventa testo una frase intera alla volta, poi arriva una domanda di rilancio e il verbale con quello che sapevi.",
    },
    alsoLabel: "e poi, anche questo:",
    also: [
      { id: "tutor", text: "il tutor che ti fa spiegare", feature: "tutor" },
      { text: "l’esercizio un passo alla volta", feature: "solve" },
      { text: "scrivi sui tuoi PDF", feature: "pdf" },
    ],
  },
  allFeatures: "Tutto quello che puoi fare →",
  creditsLabel: "Nella demo:",
  free: {
    title: "Il canvas è gratis. Per sempre.",
    body: "Paghi solo per avere più spazio o l’IA che legge i tuoi appunti.",
    button: "Vedi i prezzi",
  },
  privacy: {
    title: "I tuoi appunti restano tuoi.",
    points: [
      { title: "Quello che scrivi è cifrato sul dispositivo", body: "Foto, PDF e registrazioni sono file a parte, che Stilera non cifra." },
      { title: "Niente pubblicità", body: "Stilera vive degli abbonamenti, non dei tuoi dati." },
      { title: "Funziona anche senza IA", body: "Il canvas e il ripasso non ne hanno bisogno." },
    ],
  },
  download: {
    hand: "la prossima lezione",
    title: "prendila qui.",
    beta: {
      line: "La beta è aperta. Nel nostro Discord, nel canale del tuo dispositivo, trovi il link per installarla.",
      button: "Entra nella beta su Discord",
    },
    open: {
      line: "La beta è aperta a tutti. Scegli il tuo dispositivo e comincia.",
      go: "Scarica Stilera",
      button: "Scarica per {os}",
      install: "Installa con {place}",
      meta: "Versione {version} · {size}",
      needs: {
        windows: "Per Windows 10 o più recente. Se compare un avviso, premi «Ulteriori informazioni» e poi «Esegui comunque».",
        macos: "Per macOS 13.4 o più recente. Apri il file e trascina Stilera in Applicazioni.",
        linux: "Serve Flatpak. Apri il file con il tuo programma per installare le app.",
      },
      after: {
        title: "Il download sta partendo. Adesso:",
        steps: {
          windows: ["Se il browser ferma il file, scegli di conservarlo.", "Apri il file scaricato.", "Se compare un avviso, premi «Ulteriori informazioni» e poi «Esegui comunque». Succede perché l’app è nuova."],
          macos: ["Apri il file scaricato.", "Trascina Stilera nella cartella Applicazioni.", "Apri Stilera da lì. Se il Mac chiede conferma, premi «Apri»."],
          linux: ["Apri il file con il tuo programma per installare le app.", "Resta collegato a internet: la prima volta può scaricare altri componenti."],
        },
        help: "Qualcosa non va? Guarda l’Aiuto",
      },
      testFlight: "TestFlight è l’app di Apple per le versioni di prova. È gratis.",
      others: "Per gli altri dispositivi",
      send: { line: "La vuoi anche sul computer?", button: "Mandati il link", copied: "Link copiato" },
      ios: "iPhone e iPad",
      soon: "In arrivo",
      talk: { before: "Vuoi fare domande, o dirci cosa non va?", link: "Vieni su Discord", after: ", se ti va." },
    },
  },
  footer: {
    name: "Stilera",
    place: "Padova",
    navLabel: "Aiuto, pagine legali e contatti",
    help: "Aiuto",
    privacyPolicy: "Informativa privacy",
    terms: "Termini",
    language: "Lingua",
  },
};

export default copy;
