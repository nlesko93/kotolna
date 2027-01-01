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

- **Energia nádrže** (800 l, výška 170 cm) = integrál teploty po výške od 30 °C; maximum pri 85 °C je ≈ 51 kWh. Teplotný profil je z odpočtov analógových teplomerov: nad 105 cm ako „stredná“, na 80 cm spodná + 0,83 × (stredná − spodná), na 30 cm ako „spodná“, pri dne chladnejšie. Pri 6 odpočtoch sedí na ±1,3 kWh.
- **Výdrž nádrže** = energia / (0,29 kW/K × (20 °C − T_vonku)). Tepelná strata je odhad z vybíjania nádrže 2016–2026 (kanál 163879).
- **Poloha ventilu** sa berie z poľa field6. Keď chýba, odhaduje sa z toho, ako sa menia teploty.

Aplikácia je v súbore `index.html`, uzavreté sezóny v `data/historia.json`, bez servera a bez knižníc.

## Aplikácia v mobile (PWA)

Stránka sa dá nainštalovať ako aplikácia:

- **Android (Chrome):** tlačidlo *Nainštalovať* v hlavičke stránky, alebo menu ⋮ → *Pridať na plochu / Inštalovať aplikáciu*.
- **iPhone (Safari):** tlačidlo Zdieľať → *Pridať na plochu*.

Aplikácia sa otvorí aj bez siete (posledná uložená verzia stránky), živé dáta z ThingSpeaku sa však načítajú až so sieťou.
