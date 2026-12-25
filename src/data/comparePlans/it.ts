import type { ComparePlansCopy } from "./types";

// Le parole sono quelle dell'app: il confronto «Gratis e Ovunque, riga per
// riga» (`piani_cf*` negli ARB del motore) e le righe di Mentore
// (`piani_ctxFuoriTesto`, `piani_meQuota`). Fonti di ogni riga in `types.ts`.
const copy: ComparePlansCopy = {
  meta: {
    title: "Confronta i piani di Stilera",
    description:
      "Stilera gratis, Ovunque, Mentore e Ovunque + Mentore, riga per riga: spazio nel cloud, lezioni registrate, canvas condivisi, il tutor e l’esame.",
  },
  kicker: "Prezzi",
  title: "Confronta i piani",
  lead: "Il canvas, il ripasso e i corsi sono gratis, per sempre. Qui c’è solo quello che cambia da un piano all’altro.",
  hand: "…riga per riga.",
  short: { free: "Stilera", cloud: "Ovunque", ia: "Mentore", cloud_ia: "Ovunque + Mentore" },
  yes: "Sì",
  no: "No",
  rowsHeader: "Cosa cambia",
  everyPlan: {
    title: "In tutti i piani, gratis compreso",
    items: [
      "Gli stessi canvas su telefono, tablet e computer, con lo stesso account",
      "Il canvas infinito: penna, tastiera, voce, foto della lavagna e slide",
      "I PDF e Stilonda, il browser accanto agli appunti",
      "Il ripasso, i corsi e «Interrogami»",
      "I pennelli e l’export",
      "Senza rete funziona lo stesso, sul dispositivo",
      "Senza pubblicità",
    ],
  },
  mentorTrial: "Prova 14 giorni gratis",
  groups: [
    {
      title: "Sui tuoi dispositivi",
      rows: [
        {
          label: "Spazio nel cloud",
          values: { free: "500 MB", cloud: "20 o 60 GB", ia: "500 MB", cloud_ia: "20 o 60 GB" },
        },
        {
          label: "Canvas, ripasso, corsi, PDF e foto",
          values: {
            free: "Su tutti, entro 500 MB",
            cloud: "Su tutti",
            ia: "Su tutti, entro 500 MB",
            cloud_ia: "Su tutti",
          },
        },
        {
          label: "Riascoltare una lezione registrata su un altro dispositivo",
          values: {
            free: "No: resta dove l’hai registrata",
            cloud: true,
            ia: "No: resta dove l’hai registrata",
            cloud_ia: true,
          },
        },
        {
          label: "Fare la sbobina di una lezione",
          note: "Registrare e trascrivere non si contano; rifare una sbobina neanche. Il conto riparte il 1° del mese.",
          values: { free: "4 al mese", cloud: "4 al mese", ia: "Illimitate", cloud_ia: "Illimitate" },
        },
        {
          label: "Condividere un tuo canvas e scrivere insieme",
          note: "Chi inviti può avere qualunque piano, anche quello gratis.",
          values: { free: false, cloud: true, ia: false, cloud_ia: true },
        },
        {
          label: "Quando lo spazio finisce",
          values: {
            free: "Il nuovo resta sul dispositivo. Niente si perde.",
            cloud: "Il nuovo resta sul dispositivo, o passi a 60 GB",
            ia: "Il nuovo resta sul dispositivo. Niente si perde.",
            cloud_ia: "Il nuovo resta sul dispositivo, o passi a 60 GB",
          },
        },
        {
          label: "Se smetti di pagare",
          values: {
            free: "Non c’è niente da pagare",
            cloud: "6 mesi per scaricare tutto. L’inchiostro resta per sempre.",
            ia: "Mentore si ferma. Appunti, ripasso e corsi restano.",
            cloud_ia: "6 mesi per scaricare tutto. L’inchiostro resta per sempre.",
          },
        },
      ],
    },
    {
      title: "Mentore, che legge i tuoi appunti",
      rows: [
        {
          label: "Il tutor che ti fa domande su quello che hai scritto",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "L’esame sui tuoi appunti, scritto o a voce",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Risolvi con me: gli esercizi passo per passo, senza darti la soluzione",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Un nome a ogni concetto che scrivi",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Legge formule e lavagne",
          values: { free: false, cloud: false, ia: true, cloud_ia: true },
        },
        {
          label: "Il lavoro di Mentore su tutti i tuoi dispositivi",
          note: "Sbobine, esami, titoli e ripasso: quello che fa su un dispositivo lo ritrovi sugli altri.",
          values: {
            free: false,
            cloud: false,
            ia: "Entro 500 MB, senza la voce delle lezioni",
            cloud_ia: "Sì, con 20 o 60 GB e la voce delle lezioni",
          },
        },
        {
          label: "Quota del mese",
          note: "Si ricarica il 1° del mese.",
          values: {
            free: false,
            cloud: false,
            ia: "Sempre visibile, in percentuale",
            cloud_ia: "Sempre visibile, in percentuale",
          },
        },
      ],
    },
  ],
  priceNote: "Prezzi per l’Italia, in euro. Nello store vedi il prezzo del tuo paese.",
  notes: [
    "Prezzi IVA inclusa. Ti abboni dall’app, sul telefono o sul tablet; il piano vale poi su tutti i tuoi dispositivi, computer compresi. Si disdice da Google Play o dall’App Store.",
  ],
  faqTitle: "Domande sui piani",
  end: {
    hand: "si comincia gratis",
    title: "Prova Stilera",
    button: "Entra nella beta",
    back: "Torna alla pagina iniziale",
  },
};

export default copy;
