# Vala

Začetna Expo aplikacija, pripravljena za Android, iOS in splet.

## Zagon

Namesti pakete in zaženi razvojni strežnik:

```bash
npm install
npm start
```

V terminalu nato:

- skeniraj QR kodo z aplikacijo Expo Go,
- pritisni `i` za iOS simulator,
- pritisni `a` za Android emulator,
- pritisni `w` za spletni brskalnik.

Uporabiš lahko tudi neposredne ukaze:

```bash
npm run ios
npm run android
npm run web
```

## Struktura

- `src/app/` vsebuje samo Expo Router route in layoute.
- `src/screens/` vsebuje vsebino posameznih zaslonov.
- `src/components/` je namenjen ponovno uporabnim UI komponentam.
- `assets/` vsebuje ikone, slike in druge statične datoteke.
- `assets/brand/` vsebuje uradne Vala logotipe in ikono aplikacije.

Glavni zaslon je v `src/screens/home/index.tsx`, začetna route pa v
`src/app/index.tsx`.

## Preverjanje

```bash
npm run lint
npx tsc --noEmit
npx expo install --check
```
