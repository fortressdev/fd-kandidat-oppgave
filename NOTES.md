# Notes

## allocateBudgets (src/lib/budget.ts)

Bruker "largest remainder method" for å fordele budsjettet: hver slot sin ideelle andel avrundes ned (`Math.floor`), og differansen mellom summen av disse og totalbudsjettet fordeles ett øre/krone om gangen til slotene med størst desimal-rest. Naiv avrunding (`Math.round`) kan gi et resultat som ikke summerer nøyaktig til totalen - dette unngår det.

Validerer input først: tom slot-liste, negativt budsjett, ugyldige shares (må være > 0), og at shares summerer til 1 (±0.01 toleranse).