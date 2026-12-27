import { DOWNLOADS_OPEN } from "../../lib/site.ts";
import type { HelpCopy } from "./types";

const copy: HelpCopy = {
  meta: {
    title: "Aiuto · Stilera",
    description:
      "Come cominciare con Stilera, installare la beta, entrare nell’account, avere i canvas su più dispositivi, registrare una lezione, disdire o cancellare l’account.",
  },
  title: "Aiuto",
  hand: "una cosa alla volta",
  lead: "Come cominciare, e cosa fare quando qualcosa non va.",
  lookFirst: "Qualcosa non va? Guarda prima i [problemi noti](knownProblems).",
  write: "Non trovi la risposta? Scrivi a [support@stilera.app](support).",
  start: {
    title: "Comincia in tre passi",
    steps: [
      { title: "Apri Stilera", line: "Tocca «Inizia su un canvas vuoto», oppure «Apri un PDF» se hai già le slide. Non serve un account: basta avere 16 anni." },
      { title: "Scrivi quello che studi", line: "Con la penna, col dito o con la tastiera. Lo spazio non finisce mai." },
      { title: "Torna domani", line: "Stilera ti chiede cosa ti è rimasto. Lo riscrivi a memoria, poi confronti." },
    ],
  },
  groups: [
    {
      id: "installare",
      title: "Installare la beta",
      questions: [
        {
          id: "beta",
          q: "Come entro nella beta?",
          a: DOWNLOADS_OPEN
            ? [
              "La beta è aperta a tutti. Vai a [scaricare Stilera](download) e scegli il tuo dispositivo.",
              "Se accanto al tuo dispositivo c’è scritto che è in arrivo, la sua versione non è ancora pronta. Quando esce, la trovi lì.",
              "Discord non serve per installarla. Se vuoi fare domande o parlare con chi la usa, [siamo anche lì](discord).",
            ]
            : [
              "La beta è aperta a tutti e passa da Discord. Ti serve un account Discord, che è gratis.",
              { steps: ["Entra nel [Discord di Stilera](discord).", "All’ingresso scegli il dispositivo che usi.", "Si apre il canale beta del tuo dispositivo. Il link per installare Stilera è lì."] },
              "Se nel canale il link non c’è ancora, la versione per il tuo dispositivo non è pronta. Quando esce, la trovi lì.",
            ],
        },
        {
          id: "android",
          q: "Su Android",
          a: DOWNLOADS_OPEN
            ? ["[Scarica Stilera](download) da Google Play: accetti di partecipare alla prova, poi installi l’app come tutte le altre.", "Serve Android 7 o più recente."]
            : ["Il link è nel canale beta-android. Apre la prova di Stilera su Google Play: accetti di partecipare, poi installi l’app come tutte le altre.", "Serve Android 7 o più recente."],
        },
        {
          id: "iphone-ipad",
          q: "Su iPhone e iPad",
          a: DOWNLOADS_OPEN
            ? ["Prima installa TestFlight dall’App Store: è l’app gratuita di Apple per provare le app non ancora uscite. Poi [scarica Stilera](download) dal tuo iPhone o iPad.", "Serve iOS 16 o iPadOS 16, o più recente."]
            : ["Il link è nel canale beta-iphone-ipad. Prima installa TestFlight dall’App Store: è l’app gratuita di Apple per provare le app non ancora uscite. Poi apri il link sul tuo iPhone o iPad.", "Serve iOS 16 o iPadOS 16, o più recente."],
        },
        {
          id: "computer",
          q: "Sul computer",
          a: DOWNLOADS_OPEN
            ? [
              "[Scarica Stilera](download) per Windows, Mac o Linux e apri il file.",
              "Windows: serve Windows 10 o più recente. Il browser può fermare il file: in Edge si sceglie Conserva. Poi Windows può mostrare un avviso: si preme Ulteriori informazioni, poi Esegui comunque. Succede perché l’app è nuova e il file non ha ancora una firma a pagamento.",
              "Mac: serve macOS 13.4 o più recente. Apri il file, trascina Stilera nella cartella Applicazioni e aprila da lì.",
              "Linux: serve Flatpak, che su alcuni sistemi va installato prima. Apri il file con il tuo programma per installare le app. La prima volta può scaricare altri componenti, quindi serve internet.",
              "Se su Linux il file non si apre, usa il terminale nella cartella dove l’hai scaricato: `flatpak install --user app.stilera.Stilera.flatpak`",
            ]
            : ["Nel canale beta-computer trovi il file da scaricare, quando è pronto per il tuo sistema: Windows, Mac o Linux.", "Su Mac serve macOS 13.4 o più recente."],
        },
      ],
    },
    {
      id: "account",
      title: "Il tuo account",
      questions: [
        {
          id: "serve-un-account",
          q: "Mi serve un account?",
          a: ["Per cominciare a scrivere, no. Ti serve per avere gli stessi canvas su più dispositivi. Quando entri, i canvas che hai già su quel dispositivo vengono con te."],
        },
        {
          id: "entrare",
          q: "Come entro?",
          a: [
            "Apri «Impostazioni» e tocca «Entra o crea un account». Puoi entrare con Google, con Apple o con la tua email.",
            "Con l’email non serve una password: tocca «Mandami un link d’accesso via email» e apri il link che ti arriva. Se una password ce l’hai e non la ricordi, tocca «Password dimenticata?».",
          ],
        },
        {
          id: "email-non-arriva",
          q: "L’email per entrare non arriva",
          a: [
            {
              steps: [
                "Aspetta un minuto, poi tocca «Mandalo di nuovo».",
                "Guarda nella posta indesiderata: chi scrive è support@stilera.app.",
                "Controlla di aver scritto bene l’indirizzo. Se è sbagliato, tocca «Usa un’altra email».",
              ],
            },
            "Ancora niente? Entra con Google o con Apple, oppure [scrivici](support).",
          ],
        },
        {
          id: "link-non-funziona",
          q: "Il link nell’email non funziona",
          a: ["Il link vale un’ora, una volta sola, e solo sul dispositivo dove l’hai chiesto. Se leggi la posta su un altro dispositivo, scrivi nell’app il codice di 8 cifre che trovi nella stessa email."],
        },
      ],
    },
    {
      id: "dispositivi",
      title: "I canvas su più dispositivi",
      questions: [
        {
          id: "piu-dispositivi",
          q: "Come ritrovo i miei canvas su un altro dispositivo?",
          a: [
            { steps: ["Entra con lo stesso account su tutti e due.", "Apri «Impostazioni», poi «Dati e cloud».", "Accendi «Sincronizza fra i tuoi dispositivi»."] },
            "È gratis fino a 500 MB. Le lezioni registrate restano sul dispositivo dove le registri. Per più spazio, e per portare con te anche quelle, c’è [Ovunque](pricing).",
          ],
        },
        {
          id: "canvas-che-manca",
          q: "Un canvas non compare sull’altro dispositivo",
          a: [
            "Sul dispositivo dove c’è, apri «Impostazioni», poi «Dati e cloud»:",
            { steps: ["Controlla che «Sincronizza fra i tuoi dispositivi» sia acceso e che ci sia internet.", "Tocca «Sincronizza ora».", "Guarda «Spazio nel cloud»: se è pieno, i canvas nuovi aspettano."] },
            "Poi fai lo stesso sull’altro, e controlla che l’account sia lo stesso.",
          ],
        },
        {
          id: "senza-internet",
          q: "Funziona senza internet?",
          a: ["Sì. Scrivi e ripassi anche senza connessione: i canvas sono sul tuo dispositivo. Quando internet torna, arrivano anche sugli altri."],
        },
      ],
    },
    {
      id: "lezioni",
      title: "Registrare una lezione",
      questions: [
        {
          id: "registrare",
          q: "Come registro una lezione?",
          a: [
            { steps: ["Apri un canvas, tocca «Inserisci» e poi «Registra».", "Intanto scrivi i tuoi appunti, come sempre.", "Alla fine tocca «Ferma la registrazione»."] },
            "Prima di registrare, chiedi il permesso a chi fa lezione.",
          ],
        },
        {
          id: "sbobina",
          q: "Come ottengo la sbobina?",
          a: [
            "La prima volta, quando fermi la registrazione, Stilera ti chiede «Vuoi la sbobina di questa lezione?». Tocca «Sì, falla»: scarica una volta sola quello che serve per riconoscere la voce. Dalla lezione dopo, la sbobina si fa da sola.",
            "Se non parte, apri le opzioni della registrazione e tocca «Fai la sbobina».",
            "La voce diventa testo sul tuo dispositivo, e la registrazione resta lì. Quante sbobine hai al mese dipende dal [piano](pricing).",
          ],
        },
        {
          id: "registrazione-vuota",
          q: "La registrazione è vuota",
          a: ["Nelle impostazioni del telefono, del tablet o del computer, controlla che Stilera possa usare il microfono. Poi fai una prova di pochi secondi, prima della lezione."],
        },
      ],
    },
    {
      id: "disdire-e-cancellare",
      title: "Disdire e cancellare",
      questions: [
        {
          id: "disdire",
          q: "Come disdico l’abbonamento?",
          a: [
            "Dallo store dove l’hai comprato: [Google Play](playSubscriptions) o [App Store](appleSubscriptions). Scegli Stilera e disdici.",
            "Togliere l’app o cancellare l’account non ferma l’abbonamento.",
          ],
        },
        {
          id: "cancellare-account",
          q: "Come cancello l’account?",
          a: [
            "Se hai un abbonamento, prima disdicilo. Poi, nell’app:",
            { steps: ["Apri «Impostazioni» e tocca il riquadro con la tua email.", "In fondo, tocca «Cancella l’account».", "Conferma con «Cancella definitivamente»."] },
            "Non hai più l’app? [Qui](deleteAccount) c’è come chiederlo per email, e che cosa viene cancellato.",
          ],
        },
      ],
    },
  ],
  known: {
    id: "problemi-noti",
    title: "Problemi noti",
    about: "Che cosa non va ancora in Stilera {build}, e che cosa fare intanto.",
    meanwhile: "Intanto:",
    report: "Hai trovato altro? Diccelo dall’app: apri «Impostazioni», poi «Aiuto e informazioni», e tocca «Segnala un problema».",
  },
  plans: "Domande su piani, prova e rimborsi? Le risposte sono nella [pagina dei prezzi](pricing).",
  end: {
    hand: "siamo qui",
    title: "Non hai trovato la risposta?",
    line: "Scrivici che dispositivo usi e che cosa vedi sullo schermo. Una foto aiuta sempre.",
    discord: "Chiedi su Discord",
    back: "Torna alla pagina principale",
  },
};

export default copy;
