# Kotolňa – živý prehľad

### 👉 Beží tu: **<https://nlesko93.github.io/kotolna/>**

Živý prehľad kúrenia v rodinnom dome: výstup drevosplyňovacieho kotla Viessmann Vitoligno ide do zmiešavacieho ventilu ESBE
(riadi ho ADEX Comfort 12), akumulačná nádrž 800 l je naň pripojená odbočkou a spiatočka sa do kotla vracia cez Ladomat. Stránka si každých 20 sekúnd načíta aktuálne
teploty priamo z verejného ThingSpeak kanála
[66456 „Kotolňa (okamžité)“](https://thingspeak.mathworks.com/channels/66456).

## Čo zobrazuje

- **Schému systému** s aktuálnymi teplotami: kotol s Ladomatom, nádrž (farbí sa podľa teploty), zmiešavací ventil s čerpadlom a radiátory.
- **Stav kotla a nádrže**: horí / chladne, nabíja sa / vybíja sa, a odhad, koľko hodín nádrž vydrží.
- **Dlaždice** s hodnotami a trendom v °C za hodinu.
- **Graf** za posledné 3, 12, 24 alebo 40 hodín.

## Polia v ThingSpeaku

| Pole | Význam |
|---|---|
| field1 | Vonkajšia teplota |
| field2 | Stúpačka (vykurovací okruh) |
| field3 | Teplota kotla |
| field4 | Spodná časť nádrže |
| field5 | Stredná časť nádrže |
| field6 | Ventil ESBE – otvorenie do kúrenia, % (z času chodu servopohonu, snímané cez 2 relé na Raspberry Pi) |

## Ako sa počítajú odhady

- **Energia nádrže** = 400 l × 1,163 Wh/(l·K) × ((T_stredná − 30) + (T_spodná − 30)); maximum pri 85 °C je ≈ 51 kWh.
- **Výdrž nádrže** = energia / (0,25 kW/K × (20 °C − T_vonku)). Tepelná strata 0,25 kW/K je odhad z histórie kanála 163879 (2016–2026).
- **Poloha ventilu** sa berie z poľa field6. Keď chýba, odhaduje sa z toho, ako sa menia teploty.

Všetko je v jednom súbore `index.html`, bez servera a bez knižníc.

## Aplikácia v mobile (PWA)

Stránka sa dá nainštalovať ako aplikácia:

- **Android (Chrome):** tlačidlo *Nainštalovať* v hlavičke stránky, alebo menu ⋮ → *Pridať na plochu / Inštalovať aplikáciu*.
- **iPhone (Safari):** tlačidlo Zdieľať → *Pridať na plochu*.

Aplikácia sa otvorí aj bez siete (posledná uložená verzia stránky), živé dáta z ThingSpeaku sa však načítajú až so sieťou.
