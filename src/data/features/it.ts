import type { FeaturesCopy } from "./types";
import home from "../twoActHome/it";

const creditsOf = (step: string) => home.act1.steps.find((s) => s.id === step)?.credits;

const copy: FeaturesCopy = {
  meta: {
    title: "Cosa puoi fare con Stilera — sbobina automatica delle lezioni, ripasso, esame e orale",
    description:
      "Sbobina automatica delle lezioni, appunti a penna o a tastiera, ripasso gratis, prova d’esame e app per prepararsi all’orale: tutto quello che fa Stilera.",
  },
  kicker: "Stilera, una cosa alla volta",
  title: "Cosa puoi fare",
  hand: "…dalla lezione all’esame.",
  lead: "Tutto quello che Stilera fa oggi, nell’ordine di una giornata di studio. Accanto a ogni cosa, il piano che serve.",
  plans: { free: "Gratis", mentor: "Mentore", anywhere: "Ovunque" },
  legend: {
    free: "senza abbonamento",
    mentor: "con Mentore: le funzioni con l’IA",
    anywhere: "con Ovunque: più spazio e il canvas condiviso",
  },
  compare: "Confronta i piani →",
  indexTitle: "Indice",
  count: (n) => (n === 1 ? "1 cosa" : `${n} cose`),
  up: "↑ Indice",
  creditsLabel: "Nell’immagine:",
  sections: {
    lesson: {
      anchor: "lezione",
      nav: "In lezione",
      title: "In lezione",
      intro: "Prendi appunti come ti viene: a penna, a tastiera, con una foto o con le slide del prof. Tutto finisce nello stesso canvas.",
    },
    transcript: {
      anchor: "sbobina",
      nav: "La sbobina",
      title: "La sbobina",
      intro: "Registri la lezione e la sbobina arriva da sola sul canvas, pronta da studiare.",
    },
    web: {
      anchor: "web",
      nav: "Sul web",
      title: "Sul web, con Stilonda",
      intro: "Stilonda è il browser dentro Stilera: si apre accanto agli appunti.",
    },
    study: {
      anchor: "studio",
      nav: "Quando studi",
      title: "Quando studi",
      intro: "Gli appunti tornano come domande. Il ripasso è gratis e funziona senza IA; il tutor è con Mentore.",
    },
    exam: {
      anchor: "esame",
      nav: "Esame e orale",
      title: "Esame e orale",
      intro: "Prima dell’esame vero, una prova con domande nate dai tuoi appunti: scritta o a voce.",
    },
    subjects: {
      anchor: "materie",
      nav: "Matematica e chimica",
      title: "Matematica e chimica",
      intro: "Formule, grafici e molecole nello stesso canvas degli appunti.",
    },
    pdf: {
      anchor: "pdf",
      nav: "PDF e documenti",
      title: "PDF e documenti",
      intro: "Il libro, le slide e i tuoi appunti nello stesso posto.",
    },
    classmates: {
      anchor: "compagni",
      nav: "Con i compagni",
      title: "Con i compagni",
      intro: "Il canvas si condivide, e la sbobina pure.",
    },
    devices: {
      anchor: "dispositivi",
      nav: "Su ogni dispositivo",
      title: "Su ogni dispositivo",
      intro: "Telefono, tablet e computer, con lo stesso account.",
    },
    privacy: {
      anchor: "privacy",
      nav: "La tua privacy",
      title: "La tua privacy",
      intro: "I tuoi appunti restano tuoi.",
    },
  },
  privacyPoints: [
    { title: "Cifrato sul tuo dispositivo", line: "Il database dei tuoi canvas è cifrato sul telefono, sul tablet e sul computer." },
    { title: "Niente pubblicità", line: "Nessun annuncio e nessun tracciamento pubblicitario." },
    { title: "Funziona anche senza IA", line: "Il canvas, gli appunti in tutti i modi (con 4 sbobine al mese) e il ripasso funzionano senza abbonamento." },
    { title: "La voce resta sul dispositivo", line: "All’orale la tua voce non si registra: all’IA va solo il testo della risposta." },
  ],
  features: {
    pen: {
      title: "A penna",
      line: "Scrivi la lezione a mano, sul tablet o sul computer con una penna; Stilera la mette nel corso giusto.",
      alt: "Appunti di termodinamica scritti a penna sul canvas: il titolo «Thermodynamics», il primo principio ΔU = Q − W e uno schema.",
    },
    keyboard: {
      title: "Con la tastiera",
      line: "Niente tablet? Scrivi con la tastiera: il testo entra negli stessi corsi e nello stesso ripasso.",
      alt: "Sullo stesso canvas, accanto agli appunti a penna, un blocco scritto a tastiera: «Second law», con un elenco puntato e una casella spuntata.",
    },
    board: {
      title: "La foto della lavagna",
      line: "Stilera pulisce la foto e la mette nel corso. Con Mentore legge anche formule e concetti.",
      alt: "Sul telefono, la foto di una lavagna di fisica e sotto il pannello «Letto dalla lavagna» con le formule e i concetti trovati.",
    },
    slides: {
      title: "Le slide del prof",
      line: "PowerPoint o Word diventano un PDF su cui scrivi con la penna.",
      alt: "Una slide «The second law» con tre punti; a penna è cerchiata la formula ΔS ≥ 0 con la nota «only goes up!».",
    },
    cuts: {
      title: "Il corso si divide in concetti",
      line: "Gli appunti si ritagliano da soli in concetti; se sbaglia, lo correggi tu. Con Mentore ognuno ha anche un nome.",
      alt: "Appunti di biochimica divisi in riquadri, ognuno col suo nome: «Glycolysis», «Krebs cycle», «Electron transport».",
    },
    transcript: {
      title: "Registra, e la sbobina è pronta",
      line: "La sbobina arriva sul canvas già pronta e ci scrivi sopra. Gratis 4 al mese, con Mentore senza limiti.",
      alt: "La sbobina di una lezione sul canvas, divisa in capitoli con i minuti della registrazione.",
    },
    "exam-asks": {
      title: "Lo chiede all’esame",
      line: "Le frasi in cui il prof dice che una cosa sarà all’esame, raccolte con il loro minuto. Un tocco le copre con un riquadro, e nel ripasso vengono prima.",
      alt: "Il lettore della sbobina con la scheda «All’esame» aperta: tre frasi del prof, ognuna col suo minuto, e il segno «All’esame» a margine del testo.",
    },
    "hear-again": {
      title: "Riascolta come l’ha detto",
      line: "Nel ripasso riascolti il punto della lezione in cui il prof l’ha spiegato.",
      alt: "Sul telefono, il ripasso «Confronta a occhio» con il tasto «Riascolta come l’ha detto · 0:14, Lezione 12 · minuto 34:10».",
    },
    web: {
      title: "Una frase dal web, con la sua fonte",
      line: "Col lazo della penna una frase della pagina va negli appunti, con il link da cui viene.",
      alt: "Sul computer, a sinistra il canvas «Phagocytosis», a destra Stilonda con la pagina Wikipedia: la frase presa col lazo è negli appunti ed è evidenziata nella pagina.",
      credits: creditsOf("web"),
    },
    lens: {
      title: "Cerca con Google Lens",
      line: "Ritagli una figura dal PDF e la cerchi con Google Lens: i risultati si aprono in Stilonda, lì accanto.",
      alt: "Il PDF «Il neurone» aperto in Stilera: un riquadro blu attorno al disegno della sinapsi e, nella barra del ritaglio, la voce «Cerca con Google Lens».",
      credits: [{ work: "il disegno del neurone di LadyofHats", href: "https://commons.wikimedia.org/wiki/File:Complete_neuron_cell_diagram_it.svg", license: "pubblico dominio" }],
    },
    "video-corner": {
      title: "La videolezione in un angolo",
      line: "Il video resta in un angolo e va avanti mentre scrivi; con un tocco quel minuto entra negli appunti.",
      alt: "Appunti «Water cycle» scritti a penna; in alto a destra il video sul ciclo dell’acqua continua in una piccola finestra, e negli appunti c’è la scheda «▶ 0:18».",
      credits: creditsOf("videolezione"),
    },
    "lecture-ear": {
      title: "La sbobina della videolezione",
      line: "Su alcune piattaforme delle lezioni registrate, la lezione che guardi in Stilonda diventa una sbobina. Non ancora su Linux.",
      alt: "Stilonda su un portale di lezioni registrate: sotto il video «Analisi 1 · Lezione 7» la striscia «Sbobino · 0:11 sentiti».",
    },
    veil: {
      title: "Gli appunti si coprono",
      line: "Dici cosa ti è rimasto, tocchi il velo e guardi; il ripasso decide quando riproportelo.",
      alt: "Il ripasso di «One turn of the Krebs cycle»: alcune parole degli appunti sono coperte, e accanto la risposta scritta e i tasti per dire com’è andata.",
    },
    boxes: {
      title: "Copri un pezzo di foto o di pagina",
      line: "Un riquadro su una foto, una slide o un PDF: domani torna nel ripasso, coperto.",
      alt: "Una foto con tre riquadri, Evaporation, Condensation e Precipitation, e la scritta che dice che torneranno domani nel ripasso, coperti.",
    },
    rewrite: {
      title: "Riscrivi il corso senza guardare",
      line: "Gli appunti si coprono uno dopo l’altro: scrivi quello che ricordi e confronti tu, a occhio.",
      alt: "«Compare by eye»: a destra gli appunti «Glycolysis» e «Krebs cycle», a sinistra lo spazio per riscriverli e i tasti «Yes», «Partly», «No».",
    },
    where: {
      title: "Dove l’avevi scritto?",
      line: "Tocchi il punto del canvas dove pensi di averlo scritto. È un gioco, senza voto.",
      alt: "Il gioco «Where did you write it?» chiede «Glycolysis» e invita a toccare il punto del canvas dove era scritto.",
    },
    "next-day": {
      title: "Il giorno dopo, una domanda",
      line: "Un invito al giorno, e sul telefono il widget «Da ripassare oggi». Niente punti, niente serie da tenere.",
      alt: "Sul telefono, l’invito del giorno dopo: «Part of it stayed with you», con la proposta di giocare a «dove l’avevi scritto».",
    },
    tutor: {
      title: "Fammi domande",
      line: "Il tutor ti chiede di spiegare quello che hai scritto; la risposta non te la dà.",
      alt: "Accanto agli appunti «Glycolysis», una domanda del tutor nata dagli appunti e la risposta scritta a penna.",
    },
    exam: {
      title: "La prova d’esame",
      line: "A libro chiuso, con domande dai tuoi appunti; dici quanto sei sicuro e alla fine vedi dove sbagliavi.",
      alt: "La fine di una prova d’esame: il punteggio e l’elenco delle domande, ognuna con com’è andata.",
    },
    oral: {
      title: "L’orale, a voce",
      line: "Rispondi parlando; alla fine il verbale, e un voto stimato nella scala del tuo paese se fai l’orale come all’esame.",
      alt: "Sul telefono, una domanda dell’orale sulla glicolisi, la risposta che si scrive mentre parli e il tasto «I’m done».",
    },
    solve: {
      title: "Risolvi con me",
      line: "Sull’esercizio bloccato, un aiuto alla volta; la soluzione la scrivi tu.",
      alt: "L’equazione 2x + 3 = 11 risolta a mano: un passo è segnato e accanto c’è «Recheck this step».",
    },
    "past-exams": {
      title: "Gli esami degli anni scorsi",
      line: "Li aggiungi da un PDF, una foto o un testo: accanto a ogni concetto vedi in quanti esami è stato chiesto.",
      alt: "La sezione «Esami degli anni scorsi» di un corso: i concetti chiesti più spesso, ognuno con «chiesto in 5 esami su 6», e l’elenco degli appelli.",
    },
    formulas: {
      title: "Formule scritte a mano",
      line: "Scrivi la formula a mano e diventa una formula vera. Senza Mentore la scrivi in LaTeX con la tastiera.",
      alt: "Sotto la scritta a mano «Area under x²», l’integrale da 0 a 1 di x² composto come formula, uguale a 1/3.",
    },
    graphs: {
      title: "Dalla formula al grafico",
      line: "Il grafico nasce dalla formula, con zeri e minimi segnati; muovi un parametro e si anima.",
      alt: "Il grafico di una parabola con «zero (−2; 0)», «zero (2; 0)», «min (0; −4)» e sotto «decresce» e «cresce».",
    },
    "graphs-3d": {
      title: "Grafici nello spazio",
      line: "Superfici e curve in 3D, da girare col dito.",
      alt: "Una superficie a forma di sella colorata dal basso all’alto, con la scritta «Trascina per girarlo».",
    },
    molecules: {
      title: "Le molecole",
      line: "La molecola sul canvas, con formula e massa molare. Con Mentore la cerchi anche per nome.",
      alt: "La struttura della caffeina con il nome, la formula C₈H₁₀N₄O₂ e la massa molare.",
    },
    "periodic-table": {
      title: "La tavola periodica",
      line: "Sempre accanto agli appunti, con la scheda di ogni elemento.",
      alt: "Sul telefono, appunti di chimica scritti a penna e sotto la tavola periodica aperta su alluminio, silicio, fosforo e zolfo.",
    },
    pdf: {
      title: "Scrivi sui tuoi PDF",
      line: "Il libro e le slide si aprono nel lettore: evidenzi e scrivi a margine, la voce del dispositivo te li legge frase per frase, e sul canvas la scheda ti dice a che pagina eri.",
      alt: "Una pagina di un libro sul ciclo dell’acqua con due frasi evidenziate e due note a penna a margine.",
    },
    lasso: {
      title: "Sposti, e il resto fa spazio",
      line: "Col lazo porti una parte di appunti dove serve; quelli vicini si spostano da soli. Uno schema fatto a mano entra nella sbobina come figura nitida, e un tocco sulla figura ti riporta lì sul canvas.",
      alt: "Appunti di biochimica: il blocco «Electron transport» è preso col lazo, con la barra dei comandi sotto.",
    },
    export: {
      title: "Esporta in PDF",
      line: "La sbobina diventa un PDF: per te con i tuoi segni, pulito per gli altri, o in LaTeX per Overleaf.",
      alt: "La finestra «Esporta «Ipertensione secondaria»» con tre scelte: «Per me», «Per i compagni» e «Per Overleaf».",
    },
    timelapse: {
      title: "Rivedi come l’hai scritto",
      line: "Il time-lapse ripercorre la pagina tratto per tratto, e lo esporti in un video.",
      alt: "L’editor del video: la pagina «Photosynthesis» si riscrive tratto per tratto, con la barra di riproduzione sotto.",
    },
    together: {
      title: "Scrivete insieme",
      line: "Condividi il canvas e scrivete insieme, ognuno con la sua penna. Ovunque serve a chi invita; chi entra può avere qualunque piano.",
      alt: "Un canvas condiviso: accanto agli appunti, la penna di una compagna con il suo nome.",
    },
    "for-classmates": {
      title: "La sbobina ai compagni",
      line: "La esporti in un PDF pulito, senza i tuoi segni, e la mandi a chi vuoi.",
      alt: "Sul telefono, la finestra per esportare la sbobina con le scelte «Per me», «Per i compagni» e «Per ripassare».",
    },
    devices: {
      title: "Lo stesso canvas, ovunque",
      line: "I tuoi canvas sono gli stessi su tutti i dispositivi, gratis fino a 500 MB; con Ovunque 20 o 60 GB. Funziona anche senza connessione.",
      alt: "Lo stesso canvas «Thermodynamics» aperto su un computer, un tablet e un telefono.",
    },
  },
  end: {
    hand: "la prossima lezione",
    title: "prendila qui.",
    beta: "La beta è aperta. Entra nel nostro Discord: nel canale del tuo dispositivo trovi il link per installarla.",
    back: "← Torna alla home",
  },
};

export default copy;
