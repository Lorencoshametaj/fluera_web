/**
 * «Known problems» of the Help page (queue 473, 25/12/2026): what does not work
 * yet in the build people have today, and what to do meanwhile.
 *
 * READ IT AGAIN AT EVERY RELEASE (`docs/rami_e_rilasci.md`, «A ogni rilascio»):
 * update `VERSION` and `BUILD`. A problem cured on main says so with `fixedIn`,
 * and one whose words change with a build uses `since` on the new words: they
 * leave and arrive by themselves when `BUILD` moves, never before the people who
 * read the page have that build. With `problems` empty the page shows neither
 * the group nor the link to it.
 *
 * Rules for the words (Lorenco's brief), besides those of `types.ts`:
 * - only defects a student really meets in that build, checked in its code; at
 *   most 8, the ones that lose work or time first;
 * - what happens, then what to do meanwhile. No date, no promise, no job number,
 *   no jargon, and never a security defect;
 * - each problem holds its two languages together, so neither is forgotten.
 */
import type { Locale } from "@/lib/i18n";

export interface KnownProblem {
  /** Fragment id, in the page's language. */
  id: string;
  /** The problem as a student sees it. */
  q: string;
  happens: string;
  meanwhile: string;
}

/** A problem in its languages, and the builds it is about (all of them, if silent). */
type Entry = Record<Locale, KnownProblem> & {
  /** First build WITHOUT the problem (or without these words for it). */
  fixedIn?: number;
  /** First build these words are true for. */
  since?: number;
};

/** The build people have today. */
const VERSION = "1.0.0";
const BUILD = 105;

/**
 * First build cut from main after 105: it carries the cures of queues 479 and
 * 480. If 106 is a hotfix cut from 105 instead, move this to the build after it.
 */
const DOCUMENTS_CURED = 106;

const ENTRIES: Entry[] = [
  {
    fixedIn: DOCUMENTS_CURED,
    it: {
      id: "canvas-duplicato",
      q: "Ho duplicato un canvas, e il documento cambia in tutti e due",
      happens: "Il canvas copiato e l’originale usano lo stesso documento. Se lo cambi o lo elimini in uno, succede anche nell’altro.",
      meanwhile: "nella copia crea un «Nuovo documento» e incolla lì il testo. Quello copiato lascialo com’è: non scriverci e non eliminarlo.",
    },
    en: {
      id: "duplicated-canvas",
      q: "I duplicated a canvas, and the document changes in both",
      happens: "The copied canvas and the original use the same document. If you change it or delete it in one, the same happens in the other.",
      meanwhile: "in the copy, make a “New document” and paste the text there. Leave the copied one as it is: don’t write in it and don’t delete it.",
    },
  },
  {
    fixedIn: DOCUMENTS_CURED,
    it: {
      id: "documento-eliminato",
      q: "Ho eliminato un documento, e nel cestino non c’è",
      happens: "Quando tocchi «Elimina» su un documento, Stilera non chiede conferma e non lo mette nel «Cestino». Se esci dal canvas, non si recupera più.",
      meanwhile: "se è stato uno sbaglio, tocca subito «Annulla», prima di uscire dal canvas. Il documento torna.",
    },
    en: {
      id: "deleted-document",
      q: "I deleted a document, and it isn’t in the trash",
      happens: "When you tap “Delete” on a document, Stilera doesn’t ask you to confirm and doesn’t put it in the “Trash”. Once you leave the canvas, it can’t be recovered.",
      meanwhile: "if it was a mistake, tap “Undo” right away, before you leave the canvas. The document comes back.",
    },
  },
  {
    since: DOCUMENTS_CURED,
    it: {
      id: "documento-eliminato",
      q: "Ho eliminato un documento, e nel cestino non c’è",
      happens: "Quando tocchi «Elimina» su un documento, Stilera non lo mette nel «Cestino»: per qualche secondo ti mostra «Annulla», in basso. Se esci dal canvas, non si recupera più.",
      meanwhile: "se è stato uno sbaglio, tocca subito «Annulla», prima di uscire dal canvas. Il documento torna.",
    },
    en: {
      id: "deleted-document",
      q: "I deleted a document, and it isn’t in the trash",
      happens: "When you tap “Delete” on a document, Stilera doesn’t put it in the “Trash”: for a few seconds it shows you “Undo”, at the bottom. Once you leave the canvas, it can’t be recovered.",
      meanwhile: "if it was a mistake, tap “Undo” right away, before you leave the canvas. The document comes back.",
    },
  },
  {
    it: {
      id: "registrazione-interrotta",
      q: "Su iPhone e iPad una registrazione può non aprirsi più",
      happens: "Succede se Stilera si chiude di colpo mentre registri: perché la chiudi tu, o perché finisce la batteria.",
      meanwhile: "non chiudere Stilera mentre registra. A ogni pausa della lezione tocca «Ferma la registrazione», poi comincia una registrazione nuova: le parti già fermate sono al sicuro.",
    },
    en: {
      id: "interrupted-recording",
      q: "On iPhone and iPad, a recording may not open any more",
      happens: "It happens if Stilera closes suddenly while you record: because you close it, or because the battery runs out.",
      meanwhile: "don’t close Stilera while it records. At every break in the lecture tap “Stop recording”, then start a new recording: the parts you have already stopped are safe.",
    },
  },
  {
    it: {
      id: "sbobina-doppia",
      q: "Nella sbobina il testo compare due volte",
      happens: "Succede quando correggi la stessa sbobina su due dispositivi prima che si aggiornino fra loro: Stilera tiene tutti e due i testi.",
      meanwhile: "correggila su un dispositivo alla volta. Prima di passare all’altro, su tutti e due apri «Impostazioni», poi «Dati e cloud», e tocca «Sincronizza ora».",
    },
    en: {
      id: "doubled-write-up",
      q: "In the write-up, the text appears twice",
      happens: "It happens when you correct the same write-up on two devices before they update each other: Stilera keeps both texts.",
      meanwhile: "correct it on one device at a time. Before you move to the other, on both open “Settings”, then “Data and cloud”, and tap “Sync now”.",
    },
  },
  {
    fixedIn: DOCUMENTS_CURED,
    it: {
      id: "documento-dal-telefono",
      q: "Sul telefono, in un documento nuovo non riesco a scrivere",
      happens: "Se il documento è vuoto, la pagina resta bianca e le lettere che scrivi non compaiono.",
      meanwhile: "comincia il documento dal computer o dal tablet, poi lo continui sul telefono. Hai solo il telefono? Tocca «Codice», scrivi le prime parole sotto la riga `\\maketitle` e torna alla pagina: da lì in poi si scrive.",
    },
    en: {
      id: "document-on-the-phone",
      q: "On the phone, I can’t write in a new document",
      happens: "If the document is empty, the page stays blank and the letters you type don’t show.",
      meanwhile: "start the document on a computer or a tablet, then carry on from the phone. Only have the phone? Tap “Code”, write the first words under the line `\\maketitle` and go back to the page: from then on you can write.",
    },
  },
  {
    fixedIn: DOCUMENTS_CURED,
    it: {
      id: "tasto-cancella",
      q: "In un documento, il tasto per cancellare toglie troppo",
      happens: "Con la tastiera del computer, se lo premi all’inizio di un titolo o di una voce di un elenco, oppure subito dopo una formula o una parola in grassetto, può sparire una parola intera.",
      meanwhile: "tocca «Annulla»: la parola torna. In quei punti seleziona il testo che vuoi togliere, e poi cancellalo.",
    },
    en: {
      id: "backspace",
      q: "In a document, Backspace takes away too much",
      happens: "With a computer keyboard, if you press it at the start of a title or of a list item, or right after a formula or a word in bold, a whole word can disappear.",
      meanwhile: "tap “Undo”: the word comes back. In those places select the text you want to remove, then delete it.",
    },
  },
  {
    fixedIn: DOCUMENTS_CURED,
    it: {
      id: "formula-nel-documento",
      q: "In un documento, la formula che scrivo esce sbagliata",
      happens: "Se scrivi a mano una potenza come x^2 dentro una formula, esce rotta. E il tasto «Editor» delle formule non apre niente.",
      meanwhile: "usa i tasti già pronti, come quello della radice. Per il resto tocca «Codice» e scrivi la formula fra due segni di dollaro, così: `$x^2$`.",
    },
    en: {
      id: "formula-in-a-document",
      q: "In a document, the formula I type comes out wrong",
      happens: "If you type a power such as x^2 inside a formula, it comes out broken. And the “Editor” button for formulas opens nothing.",
      meanwhile: "use the ready-made buttons, such as the root. For the rest tap “Code” and write the formula between two dollar signs, like this: `$x^2$`.",
    },
  },
  {
    it: {
      id: "ricerca",
      q: "La ricerca non trova quello che ho scritto con la tastiera",
      happens: "«Cerca in tutti i canvas» trova i nomi dei canvas e quello che scrivi a mano. Il testo scritto con la tastiera e i documenti, non ancora.",
      meanwhile: "dai al canvas un nome che ti dica cosa c’è dentro, con «Rinomina».",
    },
    en: {
      id: "search",
      q: "Search doesn’t find what I typed on the keyboard",
      happens: "“Search all canvases” finds the names of your canvases and what you write by hand. Typed text and documents, not yet.",
      meanwhile: "give the canvas a name that tells you what is inside, with “Rename”.",
    },
  },
];

export const KNOWN_PROBLEMS: { version: string; build: number; problems: Record<Locale, KnownProblem>[] } = {
  version: VERSION,
  build: BUILD,
  problems: ENTRIES.filter(({ since = 0, fixedIn = Infinity }) => since <= BUILD && BUILD < fixedIn),
};
