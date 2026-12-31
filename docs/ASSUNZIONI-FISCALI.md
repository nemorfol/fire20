# Registro delle assunzioni fiscali

> **Premessa — la fonte di verità è il codice.**
> Questo documento è un **indice navigabile** delle aliquote, soglie e coefficienti usati dal
> motore. I valori sono estratti dal preset `DEFAULT_ASSUMPTIONS` in
> [`src/lib/engine/assumptions.ts`](../src/lib/engine/assumptions.ts) e dalla pagina
> [`/metodologia`](../src/routes/metodologia/+page.svelte) che li legge a runtime.
> **In caso di divergenza fa fede il codice**, non questo file. Ogni modifica ai valori va
> fatta in `assumptions.ts`, con la fonte normativa citata nel commento, e verrà poi riflessa
> qui a mano.
>
> Le fonti riportate nella colonna «Fonte» sono copiate dai commenti già presenti nel codice e
> nella pagina metodologia; nessun valore è stato inventato.

Anno fiscale di riferimento del preset: **2027** (`DEFAULT_ASSUMPTIONS` = `DEFAULT_2027`).

> **Misura temporanea.** Per il solo 2027 il 33% si applica fino a 55.000 € (L. 30/12/2026 n. 242,
> art. 1 c. 29, GU n. 302 S.O. 48/L). Sta in `irpefYearOverrides` e si applica con
> `assumptionsForYear`; dal 2028 valgono gli scaglioni strutturali della tabella.
> Dal 1/1/2027 il TUIR è il D.Lgs. 117/2026 (artt. 11 e 13 con lo stesso numero).

---

## Redditi da lavoro e IRPEF

| Parametro                                                  | Valore 2027                                                                                                                       | Fonte normativa                                                                                    | Costante / file                                                                           |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| IRPEF — 1° scaglione                                       | 23% da 0 a 28.000 €                                                                                                               | Riforma IRPEF 2024, confermata 2026                                                                | `DEFAULT_ASSUMPTIONS.irpefBrackets[0]` — `assumptions.ts`                                 |
| IRPEF — 2° scaglione                                       | **33%** da 28.000 a 50.000 €                                                                                                      | Legge di Bilancio 2026 (riduzione della 2ª aliquota dal 35% al 33% — **valore corretto, non 35%**) | `DEFAULT_ASSUMPTIONS.irpefBrackets[1]` — `assumptions.ts`                                 |
| IRPEF — 3° scaglione                                       | 43% oltre 50.000 €                                                                                                                | Riforma IRPEF 2024, confermata 2026                                                                | `DEFAULT_ASSUMPTIONS.irpefBrackets[2]` — `assumptions.ts`                                 |
| Detrazioni da lavoro dipendente + no-tax area + cuneo 2026 | art. 13 TUIR (1.955 € fino a 15k, decrescente) + cuneo 2026                                                                       | Art. 13 co. 1 TUIR; riduzione del cuneo fiscale resa strutturale (Legge di Bilancio 2025/2026)     | calcolate in `tax-italy.ts` (non costante di `assumptions.ts`); esposte in `/metodologia` |
| Detrazione redditi da pensione                             | 1.955 € fino a 8.500; 700 + 1.255×(28.000−R)/19.500 fino a 28.000; 700×(50.000−R)/22.000 fino a 50.000; +50 € tra 25.000 e 29.000 | Art. 13 co. 3 e 3-bis TUIR (L. 234/2021)                                                           | `calculatePensionerRelief` — `tax-italy.ts`                                               |
| Riscatto laurea agevolato (domande 2026)                   | 18.808 € × 33% = 6.206,64 € per anno, deducibile                                                                                  | Art. 2 c. 5-quater D.Lgs. 184/1997; circ. INPS 14/2026 (minimale, da fonte secondaria) e 106/2019  | `RISCATTO_LAUREA_AGEVOLATO_2026` — `assumptions.ts`                                       |
| Addizionale IRPEF regionale (media)                        | 1,73%                                                                                                                             | Media nazionale indicativa (varia per regione; selettore regione dedicato dal 2026-07)             | `DEFAULT_ASSUMPTIONS.surtaxes.regional` — `assumptions.ts`                                |
| Addizionale IRPEF comunale (media)                         | 0,7%                                                                                                                              | Media nazionale indicativa (varia per comune)                                                      | `DEFAULT_ASSUMPTIONS.surtaxes.municipal` — `assumptions.ts`                               |

---

## Redditi finanziari e imposte patrimoniali

| Parametro                                                           | Valore 2027                                                                                                         | Fonte normativa                                                                   | Costante / file                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Capital gain azioni / ETF / fondi / corporate bond                  | 26%                                                                                                                 | TUIR                                                                              | `DEFAULT_ASSUMPTIONS.capital.stocksAndEtf` — `assumptions.ts`         |
| Capital gain e cedole su titoli di Stato ed equiparati (white list) | 12,5%                                                                                                               | TUIR; aliquota agevolata su titoli di Stato ed equiparati (white list)            | `DEFAULT_ASSUMPTIONS.capital.governmentBonds` — `assumptions.ts`      |
| Plusvalenze su cripto-attività                                      | 33% dal 1/1/2026 (e-money/stablecoin in euro restano al 26%, qui non distinte; franchigia 2.000 € abolita dal 2025) | Legge di Bilancio 2025 art. 1 c. 25; conferma Manovra 2026                        | `DEFAULT_ASSUMPTIONS.capital.cryptoGains` — `assumptions.ts`          |
| Cedolare secca affitti (canone libero)                              | 21%                                                                                                                 | Regime sostitutivo canone libero (il 10% del canone concordato non è gestito qui) | `DEFAULT_ASSUMPTIONS.capital.cedolareSecca` — `assumptions.ts`        |
| Bollo titoli annuo (deposito titoli)                                | 0,2% sul controvalore                                                                                               | Imposta di bollo su prodotti finanziari                                           | `DEFAULT_ASSUMPTIONS.capital.stampDuty` — `assumptions.ts`            |
| IVAFE (attività finanziarie all'estero)                             | 0,2% annuo                                                                                                          | IVAFE su attività finanziarie estere                                              | `DEFAULT_ASSUMPTIONS.capital.ivafe` — `assumptions.ts`                |
| Imposta di bollo conto corrente (forfait)                           | 34,20 € annui (solo se giacenza > 5.000 €)                                                                          | Imposta di bollo su conto corrente                                                | `DEFAULT_ASSUMPTIONS.capital.stampDutyCash` — `assumptions.ts`        |
| Anni di compensazione minusvalenze                                  | 4 (anno di realizzo + N)                                                                                            | Standard italiano                                                                 | `DEFAULT_ASSUMPTIONS.capitalLossCompensationYears` — `assumptions.ts` |

---

## Contributi INPS

| Parametro                                        | Valore 2027                                                                          | Fonte normativa                                             | Costante / file                                                  |
| ------------------------------------------------ | ------------------------------------------------------------------------------------ | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| Aliquota IVS lavoratore dipendente               | 9,19% fino alla prima fascia                                                         | L. 335/1995 (massimale post-1995)                           | `DEFAULT_ASSUMPTIONS.inps.employeeBase` — `assumptions.ts`       |
| Addizionale 1%                                   | +1,00% sulla fascia eccedente la prima fascia (9,19% + 1,00% = 10,19%)               | Art. 3-ter L. 438/1992                                      | `DEFAULT_ASSUMPTIONS.inps.employeeAdditional` — `assumptions.ts` |
| Prima fascia di retribuzione                     | 58.023,58 € (oltre scatta l'1% aggiuntivo; provvisorio, circ. INPS 134/2026)         | L. 438/1992                                                 | `DEFAULT_ASSUMPTIONS.inps.primaFascia` — `assumptions.ts`        |
| Massimale contributivo annuo                     | 126.209 € (oltre: nessun versamento IVS, iscritti post-1995; era 122.295 € nel 2026) | INPS, circolare n. 134 del 30/12/2026, all. 2 (provvisorio) | `DEFAULT_ASSUMPTIONS.inps.massimale` — `assumptions.ts`          |
| Aliquota parasubordinato (quota collaboratore)   | 11,24%                                                                               | Gestione separata INPS                                      | `DEFAULT_ASSUMPTIONS.inps.parasubordinato` — `assumptions.ts`    |
| Aliquota autonomo (gestione separata, referenza) | 26,23%                                                                               | Gestione separata INPS                                      | `DEFAULT_ASSUMPTIONS.inps.autonomo` — `assumptions.ts`           |

### Montante contributivo: rivalutazione (capitalizzazione)

| Parametro                              | Valore                                                                                                                                                                                                                            | Fonte normativa                                    | Costante / file                                                      |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| Tasso di capitalizzazione del montante | 1,5% annuo (stima prudenziale della variazione media quinquennale del PIL nominale calcolata dall'ISTAT; sovrascrivibile dal chiamante)                                                                                           | Art. 1, c. 9, L. 335/1995                          | `DEFAULT_MONTANTE_REVALUATION` — `inps-core.ts`                      |
| Modello di capitalizzazione            | L'INTERO montante si rivaluta su base composta al 31/12 di ogni anno fino alla decorrenza, esclusa la contribuzione dell'anno stesso, **anche negli anni senza nuovi versamenti** (gap di carriera, stop contributi all'età FIRE) | Art. 1, c. 8, L. 335/1995 (testo su normattiva.it) | `capitalizeMontante` — `inps-core.ts` (usato da entrambi i percorsi) |

> Nota (intervento E1, 2026-07): prima i due percorsi divergevano fino a ~28% nello scenario
> stop-contributi FIRE (`pension-italy` congelava il montante nel gap, `inps-simulator` lo
> rivalutava contando due volte la rivalutazione dei contributi futuri) ed entrambi rivalutavano
> il blocco già maturato solo fino ad oggi anziché fino alla decorrenza. Il modello unico
> corregge entrambe le cose: le stime coincidono e risultano più alte di prima.

### Coefficienti di trasformazione (montante → pensione annua)

Fonte unica per tutto il motore (`pension-italy.ts` e `inps-simulator.ts` li importano da qui):
`getTransformationTable(anno di decorrenza)` in `assumptions.ts`.

- **Biennio 2027-2028**: Decreto Direttoriale MLPS-MEF del **16 ottobre 2026** (lavoro.gov.it), per
  decorrenze dal 1/1/2027. Usato anche oltre il 2028, perché le revisioni future non sono note.
- **Biennio 2025-2026**: Decreto Direttoriale del **20 novembre 2024**, decorrenze fino al 31/12/2026.
- Interpolazione lineare tra le età intere (`getTransformationCoefficient`); sotto i 57 usa il valore
  a 57, sopra i 71 quello a 71.

| Età | 2025-2026 | 2027-2028 | Divisore 2027-2028 |
| --- | --------- | --------- | ------------------ |
| 57  | 4,204%    | 4,153%    | 24,080             |
| 58  | 4,308%    | 4,254%    | 23,507             |
| 59  | 4,419%    | 4,361%    | 22,929             |
| 60  | 4,536%    | 4,475%    | 22,345             |
| 61  | 4,661%    | 4,596%    | 21,756             |
| 62  | 4,795%    | 4,725%    | 21,163             |
| 63  | 4,936%    | 4,863%    | 20,565             |
| 64  | 5,088%    | 5,009%    | 19,963             |
| 65  | 5,250%    | 5,166%    | 19,357             |
| 66  | 5,423%    | 5,334%    | 18,747             |
| 67  | 5,608%    | 5,514%    | 18,136             |
| 68  | 5,808%    | 5,707%    | 17,523             |
| 69  | 6,024%    | 5,914%    | 16,908             |
| 70  | 6,258%    | 6,139%    | 16,290             |
| 71  | 6,510%    | 6,382%    | 15,669             |

Ogni coefficiente 2027-2028 coincide col reciproco del divisore pubblicato (test in
`assumptions.test.ts`).

**Requisiti di accesso** (`findEarliestPension` in `pension-italy.ts`; art. 24 c. 6-7 e 10-11
D.L. 201/2011, circ. INPS 28/2026). Contributivi puri: 64 anni + 20 di contributi + importo ≥ 3,0
volte l'assegno sociale (3,2 dal 2030); 67 anni + 20 + importo ≥ 1 volta; 71 anni + 5, senza importo.
Età e anni minimi dei 64 anni seguono la speranza di vita. Soglie future indicizzate al 2%.
Non modellati: soglia ridotta per le madri (2,8/2,6), finestre di 3 mesi, tetto di 5 volte il minimo
prima della vecchiaia.

**Massimale nel montante** (`contributionBase` in `inps-core.ts`; art. 2 c. 18 L. 335/1995): solo per
iscritti dal 1996, indicizzato al 2% annuo.

**Assegno sociale 2027**: 563,72 €/mese (546,24 € + 3,2%), circolare INPS 134/2026 (da stampa di
settore; rivalutazione provvisoria) — `SOCIAL_ALLOWANCE_MONTHLY` in `assumptions.ts`.

---

## Fondo pensione complementare

| Parametro                                    | Valore 2027                   | Fonte normativa                                             | Costante / file                                                                 |
| -------------------------------------------- | ----------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Deduzione massima annua sui contributi       | 5.300 €                       | D.Lgs. 252/2005; deduzione 5.300 € (Legge di Bilancio 2026) | `DEFAULT_ASSUMPTIONS.pensionFund.maxDeduction` — `assumptions.ts`               |
| Deduzione extra «nuovi lavoratori post-2007» | 2.650 € (aggiuntivi)          | D.Lgs. 252/2005 (extradeducibilità post-2007)               | `DEFAULT_ASSUMPTIONS.pensionFund.extraDeduction` — `assumptions.ts`             |
| Tassazione dei rendimenti annui              | 20%                           | D.Lgs. 252/2005                                             | `DEFAULT_ASSUMPTIONS.pensionFund.returnTaxRate` — `assumptions.ts`              |
| Aliquota base sulla prestazione finale       | 15%                           | D.Lgs. 252/2005                                             | `DEFAULT_ASSUMPTIONS.pensionFund.benefitTaxBase` — `assumptions.ts`             |
| Riduzione annua dopo il 15° anno             | −0,3% l'anno (fino al minimo) | D.Lgs. 252/2005                                             | `DEFAULT_ASSUMPTIONS.pensionFund.benefitTaxReductionPerYear` — `assumptions.ts` |
| Aliquota minima sulla prestazione            | 9%                            | D.Lgs. 252/2005                                             | `DEFAULT_ASSUMPTIONS.pensionFund.benefitTaxFloor` — `assumptions.ts`            |

---

## TFR (Trattamento di Fine Rapporto)

| Parametro                            | Valore 2027         | Fonte normativa | Costante / file                                                        |
| ------------------------------------ | ------------------- | --------------- | ---------------------------------------------------------------------- |
| Coefficiente di accantonamento annuo | stipendio ÷ 13,5    | Art. 2120 c.c.  | `DEFAULT_ASSUMPTIONS.tfr.divisor` — `assumptions.ts`                   |
| Rivalutazione — componente fissa     | 1,5%                | Art. 2120 c.c.  | `DEFAULT_ASSUMPTIONS.tfr.revaluationFixed` — `assumptions.ts`          |
| Rivalutazione — quota inflazione     | 75% dell'inflazione | Art. 2120 c.c.  | `DEFAULT_ASSUMPTIONS.tfr.revaluationInflationQuota` — `assumptions.ts` |

---

## Preset alternativi disponibili in UI

Oltre a `DEFAULT_ASSUMPTIONS`, `assumptions.ts` espone (in `PRESET_ASSUMPTIONS`):

- **`DEFAULT_2026`** — normativa 2026, per confronto.
- **`PRE_RIFORMA_2023`** — IRPEF a 4 scaglioni (23% / 25% / 35% / 43%), deduzione fondo pensione
  5.164,57 €. Utile per riconciliare CUD storici.
- **`IPOTESI_FLAT_2027`** — scenario **speculativo** con IRPEF a 2 aliquote 23% / 33%. Non
  corrisponde ad alcuna norma vigente: solo stress test fiscale.

L'utente può inoltre creare un set **custom** (`customizeAssumptions`) partendo da un preset e
sovrascrivendo i singoli valori dai pannelli del calcolatore.
