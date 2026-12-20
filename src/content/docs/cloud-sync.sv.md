---
lang: "sv"
title: "Synka mellan dina enheter"
description: "En brytare för hela ditt konto, med Cloud-planen: vad som följer med, hur två enheter slås ihop, konfliktkopior, papperskorgen och hur du raderar."
section: settings
sectionLabel: "Inställningar"
order: 2
updatedAt: 2026-11-17
---
Med **Synka mellan dina enheter** hittar du dina canvasar, ditt studerande och dina inställningar på varje enhet du loggar in på. Det är en enda brytare för hela kontot, inte en per canvas, och den är av tills du slår på den.

## Slå på synkningen

1. Logga in med ett konto (en gästsession räcker inte). Du behöver Cloud-planen.
2. Öppna **Inställningar → Data och synkronisering** och slå på **Synka mellan dina enheter**.

Det gäller direkt för hela kontot: varje enhet du loggar in på synkar av sig själv. När du slår på den sparar servern datumet och versionen av integritetspolicyn (på engelska) som du hade framför dig. Utan Cloud-planen säger brytaren att den behövs; om planen tar slut förblir den på men pausad.

## På en ny enhet

1. Installera Fluera och logga in med samma konto.
2. Galleriet visar direkt listan med dina canvasar. En canvas som ännu bara finns i molnet har molnmärket: den laddas ner när du öppnar den, och då behövs en anslutning.
3. Resten kommer ner av sig själv i bakgrunden, när du är på wifi eller ett trådbundet nätverk och batteriet inte är svagt.

## Vad som följer med och vad som stannar på enheten

Medan brytaren är på går detta upp i molnet:

- hela canvasar: drag, sektioner, formler, tabeller, diagram, länkar, PDF:er med markeringarna från läsaren, foton;
- inspelade föreläsningar: ljudet, i delar, med dragen som hör till ljudet;
- studerandet i varje canvas: repetitionskort med historiken över dina svar, begrepp, prov med deras bläck, den sokratiska handledaren, chatten, återkallandet, begreppskartan, kurserna;
- galleriets mappar, mappen för varje canvas, fästa canvasar, etiketter och papperskorgen;
- texten som Fluera har känt igen i din handskrift, med dina rättelser;
- dina val i inställningarna: utseende, språk, papper, repetition, prov och påminnelser, färger, suddgummi och liknande.

På enheten stannar canvasens historik (Time Travel), ångra och inställningarna som hör till just den enheten (hand, handflata, penna, fönster). Historik, favoriter och flikar i Stilonda har en egen brytare, **Stilonda på dina andra enheter**, och följer med krypterade från ände till ände.

## Samma canvas överallt

Mellan dina enheter är en canvas en enda: öppna den på två samtidigt så skriver du på båda, och det du skriver på den ena syns direkt på den andra. På canvasen ser du bara att de är anslutna: **Ansluter till …**, sedan **Ansluten till …**.

Utan anslutning kan du ändå skriva: det är din kopia på enheten.

## Konfliktkopior

Om samma canvas har ändrats på två enheter utan anslutning går ingenting förlorat och ingen kopia uppstår: när de är online igen slås de två versionerna ihop element för element på båda enheterna. Om du ändrade samma text på båda ligger den andra versionen kvar bredvid i canvaset.

En enhet med en äldre Fluera skriver inte över en canvas som sparats med en nyare Fluera: den ber dig uppdatera (**Uppdatera Fluera för att spara i molnet**) och dess arbete går upp som en kopia bredvid, **”Titel” — från …, att slå ihop**.

## Papperskorg och mappar

- Mappar följer med namn, färg, överordnad mapp och fästning; varje canvas stannar i sin mapp på alla enheter.
- En canvas i **papperskorgen** ligger i papperskorgen på varje enhet. Papperskorgens 30 dagar räknas från den tid den hamnade där, samma överallt. Om du skriver i den igen från en annan enhet lämnar den papperskorgen.
- Om du raderar en mapp blir canvasarna som låg i den kvar.

## Att stänga av raderar ingenting

Du kan stänga av brytaren från vilken enhet som helst: den stannar på alla. Den stängs också av om du drar tillbaka samtycket **Cloud sync** i **Inställningar → Integritet och telemetri**. Att stänga av **raderar ingenting**: det som finns i molnet stannar tills du raderar det, och allt stannar på enheterna.

## Om Cloud-planen stängs

Om Cloud-planen stängs (utgång, återbetalning, byte av plan eller återkallelse) pausas synkningen och i **6 månader** stannar allt i molnet: du kan ladda ner det på vilken av dina enheter som helst, och appen visar till vilket datum. Efter de 6 månaderna kan vi ta bort föreläsningarnas ljud, PDF:er och foton som överstiger Free-planens 500 MB från molnet, de äldsta först. Bläcket i dina canvasar stannar alltid, och vi tar inte bort något från en canvas som delas med ett annat konto eller från korten i den privata katalogen. Om du återaktiverar Cloud innan dess upphävs stängningen.

## Radera från molnet

- **Radera permanent** på en canvas i papperskorgen tar bort den från molnet med allt som hör till den: drag, foton, PDF:er, föreläsningar, repetitionskort med svar, begrepp, titlar, studerande, igenkänd text och bläcket från dess prov.
- Ett kasserat provsvar och ett foto som tagits bort från en canvas lämnar molnet så snart enheten är online.
- **Radera alla mina data från molnet** (**Inställningar → Integritet och telemetri**) tar bort alla canvasar, föreläsningarna, provbläcket, inställningarna som följer med och mapparna, och stänger av brytaren på alla dina enheter. Kvar blir bara registreringen av brytaren (när du slog på och av den, med policyns version), som är beviset på ditt samtycke.
- **Radera kontot** (**Inställningar → Profil och konto**) raderar även den.
- Om du stänger av **Kognitivt minne** raderas också dess kopior i molnet: repetitionskort med svar, begrepp, begreppskarta och titlarna på anteckningsgrupper.

Kopiorna på dina enheter stannar tills du raderar dem där.

## Hur datan skyddas

- På enheten är den lokala databasen krypterad i vila med ChaCha20-Poly1305 (sqlite3mc); nyckeln ligger i systemets nyckelring.
- I molnet ligger datan hos Supabase, EU-regionen `eu-north-1` (Stockholm), krypterad under överföring (TLS) och i vila på infrastrukturnivå.
- Synkningen är **inte** krypterad från ände till ände: Fluera kan som personuppgiftsansvarig tekniskt komma åt datan för att driva, skydda och ge support för tjänsten. Vi säljer den inte och använder den inte för reklam. Undantaget är historik, favoriter och flikar i Stilonda: krypterade från ände till ände.

## Nästa

- [Integritet och samtycke](/sv/docs/privacy-consent)
- [FAQ och felsökning](/sv/docs/faq)
- [Säkerhetsarkitektur](/sv/security/architecture)
