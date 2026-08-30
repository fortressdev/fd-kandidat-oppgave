# Notes

## allocateBudgets (src/lib/budget.ts)

Bruker "largest remainder method" for å fordele budsjettet: hver slot sin ideelle andel avrundes ned (`Math.floor`), og differansen mellom summen av disse og totalbudsjettet fordeles ett øre/krone om gangen til slotene med størst desimal-rest.

Validerer input først: tom slot-liste, negativt budsjett, ugyldige shares (må være > 0), og at shares summerer til 1 (±0.01 toleranse).

## getReadyBlockers og canTransition (src/lib/status.ts)

getReadyBlockers samler alle mangler i en liste (ikke bare den første), slik at brukeren kan se alt som må rettes på én gang, ikke én feil om gangen.

canTransition sjekker to uavhengige ting: om selve statusovergangen (from > to) er lovlig ifølge statusdiagrammet, og kun når `to === 'ready'` om kampanjen faktisk er komplett via getReadyBlockers.

## State management (src/context/campaigns-context.tsx)

Bruker React Context for å dele kampanjedata og valgt kontor på tvers av alle sider, i stedet for å hente statiske seed-data direkte i hver side. Lagrer til localStorage ved hver endring, og laster fra localStorage ved oppstart- med en isLoaded-sjekk som hindrer at seed-data overskriver lagrede data før innlastingen er ferdig.

## Opprett kampanje (src/app/campaigns/new/page.tsx)

Ved valg av bolig fylles navn og destinasjons-URL automatisk ut fra boligen. Ved innsending kalles allocateBudgets med den valgte planens slots for å generere annonser med korrekt fordelt budsjett, overskrift settes til boligtittelen, brødtekst står tom til megleren fyller den ut selv.



Oppdaget at getReadyBlockers-valideringen (dato-rekkefølge og gyldig URL) opprinnelig kun ble sjekket ved overgang til 'ready', ikke ved opprettelse, flyttet de samme sjekkene til opprettelsesskjemaet for raskere tilbakemelding.