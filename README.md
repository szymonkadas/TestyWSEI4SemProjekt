# Projekt Cypress (TypeScript)

Projekt testowy przygotowany pod wymagania z przedmiotu testy i kontrola jakości oprogramowania na WSEI semestr 4.

## Wymagania projektowe

1. [x] Ok. 5-10 scenariuszy (w zależności od ich złożoności/poziomu zaawansowania).
2. [x] Należy wykorzystać metody poznane na zajęciach (get, contains, find, should, click, type, then etc.) - nie trzeba na siłę próbować wykorzystać wszystkich poznanych metod.
3. [x] Stworzenie min. 2 własnych komend oraz wykorzystanie w nich interfejsów TypeScript do opisania struktury danych (np. jako typ parametrów funkcji lub obiektów - przykład poniżej)
4. [x] Stworzenie skryptu do uruchamiania testów w tle. 
> Headless? Tak zinterpretowałem :)
5. [x] Selektory wykorzystane w testach powinny być przechowywane w osobnym pliku - zgodnie z #1 zasadą dobrych praktyk w Cypressaa, która znajduje się w prezentacji.

Przykład interfejsu:

```typescript
interface Product {
   id: number
   name: string
  price: number
}
```

Możecie Państwo utworzyć scenariusze w oparciu o strony:
1. [x] https://automationteststore.com/
2. https://www.automationexercise.com/
3. lub sprawdzić czy jakaś strona Państwa zainteresuje spośród dostępnych tutaj: https://testapka.testelka.pl/#testapki

Wrzucając projekt proszę wysłać plik .zip ale bez folderu node_modules.

W razie jakichkolwiek wątpliwości proszę pisać i pytać.

Podczas oceniania projektów wykorzystuję następującą punktację:
- [x] ilość scenariuszy od 5-10 (w zależności od zaawansowania): max 2 pkt
- [x] 2 własne komendy: max 2 pkt
- [x] testy napisane w TypeScript: max 1 pkt
- [x] wykorzystane interfejsy do określenia typu parametrów: max 1 pkt
- [x] skrypt do uruchamiania testów w headlessie: max 1 pkt
- [x] zapisanie selektorów w pliku i wykorzystanie ich w testach: max 2 pkt
- [x] wykorzystane selektory są unikatowe (wyciągnięte samodzielnie ze struktury DOM a nie za pomocą Cypressa, ponieważ często selektory wskazane przez Cypressa są kruche): max 1 pkt

Maksymalnie można uzyskać: 10 pkt. Ta punktacja ułatwia mi ocenienie Państwa prac i obliczenie jaką ocenę Państwu wystawić. Oceny są wystawiane w następujących przedziałach:
51% - 60%: ocena 3,0
61% - 70%: ocena 3,5
71% - 80%: ocena 4,0
81% - 90%: ocena 4,5
91% - 100%: ocena 5,0
Czyli, jeżeli ktoś uzyskał np. 7.5/10 to ma 75%, więc jest to ocena 4.0.

Powodzenia!

## Struktura

Leciałem wedle praktyk poznanych na starcie w robocie, nie zgłaszam się jednak jako pro's w tej kwestii bo projekt na który zostałem później rzucony nie jest stricte związany z testowaniem, już pomijając kwestie innej technologii bazowej e2e (chociaż to tam już mniejszy problem haha)

- `cypress/` - folder główny, swoisty src tego projektu
- `cypress/e2e/scenarios.cy.ts` - scenariusze testowe
- `cypress/page-objects/` - klasy POM
- `cypress/selectors/` - selektory unikatowe i stabilne
- `cypress/data/` - dane inputowe
- `cypress/support/interfaces.ts` - interfejsy TypeScript
- `cypress/support/commands.ts` - customowe komendy

## Komendy Wojewódzkie 

> (pewnie chodzi o cypressa, ale tutaj są jeszcze pnpmowe just in case)

- `pnpm cy:open` - uruchomienie Cypress GUI
- `pnpm cy:run` - run headless (w tle)
- `pnpm cy:run:headed` - run z GUI i przeglądarką widoczną dla oczu :)

> Cypressowe w pliku: `cypress\support\commands.ts`


## Opis scenariuszy

Generalnie najpierw poleciałem wedle własnego flow, potem dostosowałem lekko pod scenariusze z test-case page i zmatchowałem.
Opis co i jak - scenarios.cy.ts samodeskryptywny - przynajmniej tak uważam.
