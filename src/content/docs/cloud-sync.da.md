---
lang: "da"
title: "Synkroniser mellem dine enheder"
description: "Én kontakt for hele din konto, med Cloud-abonnementet: hvad der rejser med, hvordan to enheder flettes, konfliktkopier, papirkurven og hvordan du sletter."
section: settings
sectionLabel: "Indstillinger"
order: 2
updatedAt: 2026-11-17
---
Med **Synkroniser mellem dine enheder** finder du dine canvasser, din læsning og dine indstillinger på hver enhed, du logger ind på. Det er én kontakt for hele kontoen, ikke én pr. canvas, og den er slået fra, indtil du slår den til.

## Slå synkroniseringen til

1. Log ind med en konto (en gæstesession er ikke nok). Du skal have Cloud-abonnementet.
2. Åbn **Indstillinger → Data og synkronisering** og slå **Synkroniser mellem dine enheder** til.

Det gælder med det samme for hele kontoen: hver enhed, du logger ind på, synkroniserer af sig selv. Når du slår den til, registrerer serveren datoen og versionen af den privatlivspolitik (på engelsk), du havde foran dig. Uden Cloud-abonnementet fortæller kontakten, at det kræves; hvis abonnementet slutter, forbliver den slået til, men på pause.

## På en ny enhed

1. Installer Fluera og log ind med den samme konto.
2. Galleriet viser straks listen over dine canvasser. Et canvas, der stadig kun ligger i skyen, har skymærket: det hentes, når du åbner det, og det kræver forbindelse.
3. Resten kommer ned af sig selv i baggrunden, når du er på wifi eller et kablet netværk, og batteriet ikke er lavt.

## Hvad der rejser med, og hvad der bliver på enheden

Mens kontakten er slået til, går dette op i skyen:

- hele canvasser: streger, sektioner, formler, tabeller, diagrammer, links, PDF'er med de mærker, du har lavet i læseren, fotos;
- optagede forelæsninger: lyden, i stykker, med de streger, der hører til lyden;
- læsningen i hvert canvas: gentagelseskort med historikken over dine svar, begreber, eksamener med deres blæk, den sokratiske tutor, chatten, genkaldelsen, begrebskortet, kurserne;
- galleriets mapper, mappen for hvert canvas, fastgjorte canvasser, etiketter og papirkurven;
- den tekst, Fluera har genkendt i din håndskrift, med dine rettelser;
- dine valg i indstillingerne: udseende, sprog, papir, gentagelse, eksamener og påmindelser, farver, viskelæder og lignende.

På enheden bliver canvassets historik (Time Travel), fortryd og de indstillinger, der hører til netop den enhed (hånd, håndflade, pen, vindue). Historik, favoritter og faner i Stilonda har deres egen kontakt, **Stilonda på dine andre enheder**, og rejser ende-til-ende-krypteret.

## Det samme canvas overalt

Mellem dine enheder er et canvas ét canvas: åbn det på to på én gang, og du skriver på begge, og det, du skriver på den ene, vises live på den anden. På canvasset ser du kun, at de er forbundet: **Forbinder til …**, derefter **Forbundet til …**.

Uden forbindelse kan du stadig skrive: det er din kopi på enheden.

## Konfliktkopier

Hvis det samme canvas er blevet ændret på to enheder uden forbindelse, går intet tabt, og der opstår ingen kopi: når de er online igen, flettes de to versioner element for element på begge enheder. Hvis du har ændret den samme tekst på begge, bliver den anden version liggende ved siden af i canvasset.

En enhed med en ældre Fluera skriver ikke oven i et canvas, der er gemt med en nyere Fluera: den beder dig opdatere (**Opdater Fluera for at gemme i skyen**), og dens arbejde går op som en kopi ved siden af, **»Titel« — fra …, skal samles**.

## Papirkurv og mapper

- Mapper rejser med navn, farve, overordnet mappe og fastgørelse; hvert canvas bliver i sin mappe på alle enheder.
- Et canvas i **papirkurven** ligger i papirkurven på hver enhed. Papirkurvens 30 dage tælles fra det tidspunkt, det kom derind, det samme overalt. Hvis du skriver i det igen fra en anden enhed, forlader det papirkurven.
- Hvis du sletter en mappe, bliver de canvasser, den indeholdt, liggende.

## At slå fra sletter intet

Du kan slå kontakten fra på en hvilken som helst enhed: den stopper på dem alle. Den slås også fra, hvis du trækker samtykket **Cloud sync** tilbage i **Indstillinger → Privatliv og telemetri**. At slå den fra **sletter intet**: det, der er i skyen, bliver, indtil du sletter det, og alt bliver på enhederne.

## Hvis Cloud-abonnementet lukker

Hvis Cloud-abonnementet lukker (udløb, refusion, skift af abonnement eller tilbagekaldelse), sættes synkroniseringen på pause, og i **6 måneder** bliver alt i skyen: du kan hente det på hver af dine enheder, og appen viser dig frem til hvilken dato. Efter de 6 måneder kan vi fjerne forelæsningernes lyd, PDF'er og fotos ud over Free-abonnementets 500 MB fra skyen, de ældste først. Blækket i dine canvasser bliver altid, og vi fjerner intet fra et canvas, der er delt med en anden konto, eller fra kortene i det private katalog. Hvis du genaktiverer Cloud inden da, annulleres lukningen.

## Slet fra skyen

- **Slet permanent** på et canvas i papirkurven fjerner det fra skyen med alt, hvad der hører til det: streger, fotos, PDF'er, forelæsninger, gentagelseskort med svar, begreber, titler, læsning, genkendt tekst og blækket fra dets eksamener.
- Et kasseret eksamenssvar og et foto, der er fjernet fra et canvas, forlader skyen, så snart enheden er online.
- **Slet alle mine data fra skyen** (**Indstillinger → Privatliv og telemetri**) fjerner alle canvasser, forelæsningerne, eksamensblækket, de indstillinger, der rejser med, og mapperne, og slår kontakten fra på alle dine enheder. Kun registreringen af kontakten bliver (hvornår du slog den til og fra, med politikkens version), som er beviset for dit samtykke.
- **Slet konto** (**Indstillinger → Profil og konto**) sletter også den.
- Hvis du slår **Kognitiv hukommelse** fra, slettes dens kopier i skyen også: gentagelseskort med svar, begreber, begrebskort og titlerne på notegrupper.

Kopierne på dine enheder bliver, indtil du sletter dem dér.

## Sådan beskyttes dataene

- På enheden er den lokale database krypteret i hvile med ChaCha20-Poly1305 (sqlite3mc); nøglen ligger i systemets nøglering.
- I skyen ligger dataene hos Supabase, EU-regionen `eu-north-1` (Stockholm), krypteret under overførsel (TLS) og i hvile på infrastrukturniveau.
- Synkroniseringen er **ikke** ende-til-ende-krypteret: Fluera kan som dataansvarlig teknisk få adgang til dataene for at drive, beskytte og supportere tjenesten. Vi sælger dem ikke og bruger dem ikke til reklame. Undtagelsen er historik, favoritter og faner i Stilonda: ende-til-ende-krypteret.

## Næste

- [Privatliv og samtykke](/da/docs/privacy-consent)
- [FAQ og fejlfinding](/da/docs/faq)
- [Sikkerhedsarkitektur](/da/security/architecture)
