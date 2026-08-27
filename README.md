# Brief
Vi trenger et internt verktøy for å kjøre betalte annonsekampanjer for boligene til hvert av kontorene våre. En megler skal kunne velge en bolig, velge en budsjettplan, se over annonsene og starte kampanjen.

## Det vi trenger
**Kontor.** Vi har to kontor. Megleren må se hvilket kontor hen er på, og kunne bytte. Kampanjer og boliger skal tilhøre kontoret.

**Oversikt.** En liste over kampanjene på kontoret, med søk, statusfilter og noen tall: totalt antall, hvor mange som kjører, og budsjett på de som kjører. Tydelig vei til å opprette ny kampanje.

**Ny kampanje.** Megleren velger bolig (navn og lenke fylles ut automatisk), periode og budsjettplan. Kampanjen opprettes som utkast, med én annonse per plass i planen. Overskrift kan komme fra boligtittelen; brødtekst står tom til megleren skriver den.

**Kampanje.** Når man åpner en kampanje skal man se en oversikt, annonsene og hvordan budsjettet er fordelt. Overskrift og tekst kan redigeres så lenge kampanjen ikke er i gang. Herfra skal megleren kunne flytte kampanjen gjennom statusene under. Ulovlige steg skal være sperret, med en kort forklaring.

**Lagring.** Det megleren har gjort skal ligge der etter en oppdatering av siden.

**Status**
```
utkast → klar → aktiv ⇄ pause → ferdig
```
Ikke hopp over steg. Ferdig er ferdig. Eneste vei tilbake er fra pause til aktiv.

## Regler vi ønsker
Budsjettet er hele kroner - ingenting skal bli til overs eller overskride totalen.
En kampanje kan bare merkes som klar når den har navn, gyldig lenke, slutt etter start, minst én annonse, tekst på alle annonser, og et budsjett som går opp.

## Ikke i denne omgangen
Innlogging, ekte Meta/Google-kontoer, kart eller oversettelse. Det skal se ryddig og brukbart ut.
Har du tid til overs: en enkel rapport med fiktive tall som kan deles på en lenke.

## Start her
Sett av omtrent **4–6 timer**. Vi vil heller ha noe som henger sammen enn alt mulig halvt ferdig.
**Teknisk:** React og TypeScript. Du har fått en Next.js-startpakke som kan benyttes. Backend er ikke nødvendig - det holder at det huskes i nettleseren.

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000)

Testdata og boliger ligger i `src/data/seed.ts`. Budsjettfordeling og statusregler er påbegynt i `src/lib/` - de må fungere, og `npm test` skal være grønn når du er ferdig.
Lever som GitHub-repo. En kort `NOTES.md` om valg og neste steg er fint, men ikke påkrevd.
