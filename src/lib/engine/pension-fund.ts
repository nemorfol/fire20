/**
 * Motore di calcolo per il Fondo Pensione Complementare italiano.
 * Implementa le 5 modalita' di prestazione della riforma 2026 (Legge di Bilancio 2026).
 * Include calcoli per RITA e Riscatto Laurea.
 */

import { getTransformationCoefficient } from './pension-italy';
import {
	assumptionsForYear,
	DEFAULT_ASSUMPTIONS,
	RISCATTO_AGEVOLATO_COSTO_ANNUO,
	RISCATTO_LAUREA_AGEVOLATO_2026,
	SOCIAL_ALLOWANCE_MONTHLY
} from './assumptions';
import {
	calculateDeductionSaving,
	calculateExtraDeductibility,
	calculateNetPension
} from './tax-italy';
import { COMPUTATION_RATES } from './inps-core';

// ─── Tipi di prestazione ───────────────────────────────────────────────────────

export type PayoutStrategy =
	'vitalizia' | 'durata-definita' | 'prelievi-liberi' | 'frazionata' | 'capitale';

export interface PayoutSimulationParams {
	/** Montante accumulato nel fondo pensione */
	montante: number;
	/** Eta' al momento dell'erogazione */
	age: number;
	/** Genere */
	gender: 'M' | 'F';
	/** Anni di partecipazione al fondo (per calcolo aliquota fiscale) */
	yearsInFund: number;
	/** Rendimento atteso annuo del capitale che resta nel fondo */
	expectedReturnRate: number;
	/** Tasso di inflazione atteso */
	inflationRate: number;
	/** Per rendita vitalizia: reversibilita' al coniuge */
	reversibile: boolean;
	/** Per erogazione in capitale: percentuale (0-50%, vedi MAX_CAPITAL_PCT) */
	capitalPercentage: number;
	/**
	 * Base imponibile: contributi versati (dedotti) + TFR conferito.
	 * NON include i rendimenti maturati nel fondo, che sono gia' tassati al 20%
	 * annualmente durante l'accumulo. La tassazione agevolata (15%-9%) in fase di
	 * prestazione si applica solo a questa quota.
	 * Se omesso, fallback conservativo = montante (come se tutto fosse tassabile).
	 */
	contributionsBase?: number;
	/**
	 * Tasso di rivalutazione annua della rendita vitalizia (gestione separata
	 * della compagnia assicurativa, al netto della trattenuta). Tipico in Italia:
	 * max(0, rendimento gestione - 1.25%). Se omesso viene stimato a partire dal
	 * rendimento atteso meno uno spread di 1.25%.
	 */
	annuityRevaluationRate?: number;
}

export interface YearlyPayout {
	year: number;
	gross: number;
	tax: number;
	net: number;
	remainingCapital: number;
}

export interface PayoutSimulationResult {
	strategy: PayoutStrategy;
	strategyName: string;
	taxRate: number;
	yearlyPayouts: YearlyPayout[];
	totalGrossReceived: number;
	totalNetReceived: number;
	totalTaxPaid: number;
	capitalToHeirs: number;
	duration: number;
	monthlyNetAverage: number;
	pros: string[];
	cons: string[];
}

// ─── RITA ───────────────────────────────────────────────────────────────────────

export interface RITAParams {
	currentAge: number;
	pensionAge: number;
	unemploymentMonths: number;
	contributionYears: number;
	fondoPensioneBalance: number;
	yearsInFund: number;
	expectedReturnRate: number;
	/** Percentuale del montante da richiedere come RITA (0-100) */
	ritaPercentage: number;
}

export interface RITAResult {
	eligible: boolean;
	reason: string;
	earliestRITAAge: number;
	maxRequestable: number;
	ritaAmount: number;
	monthlyGross: number;
	monthlyNet: number;
	taxRate: number;
	durationMonths: number;
	totalNetReceived: number;
}

// ─── Riscatto Laurea ────────────────────────────────────────────────────────────

export interface RiscattoLaureaParams {
	yearsToRedeem: number;
	annualSalary: number;
	/** 'standard' o 'agevolato' */
	type: 'standard' | 'agevolato';
	currentAge: number;
	currentContributionYears: number;
	retirementAge: number;
	expectedMonthlyPension: number;
}

export interface RiscattoLaureaResult {
	totalCost: number;
	annualCost: number;
	taxDeduction: number;
	netCost: number;
	additionalMonthlyPension: number;
	earlierRetirementMonths: number;
	breakEvenYears: number;
	recommended: boolean;
	explanation: string;
}

// ─── Tabelle ISTAT aspettativa di vita ──────────────────────────────────────────

const LIFE_EXPECTANCY_MALE: [number, number][] = [
	[57, 25.5],
	[60, 23.0],
	[62, 21.3],
	[64, 19.6],
	[65, 18.8],
	[67, 17.2],
	[70, 14.8],
	[75, 11.0],
	[80, 7.8],
	[85, 5.2]
];

const LIFE_EXPECTANCY_FEMALE: [number, number][] = [
	[57, 29.0],
	[60, 26.3],
	[62, 24.5],
	[64, 22.7],
	[65, 21.8],
	[67, 20.1],
	[70, 17.5],
	[75, 13.4],
	[80, 9.8],
	[85, 6.8]
];

/**
 * Interpola l'aspettativa di vita residua dalla tabella ISTAT.
 */
export function getLifeExpectancy(age: number, gender: 'M' | 'F'): number {
	const table = gender === 'M' ? LIFE_EXPECTANCY_MALE : LIFE_EXPECTANCY_FEMALE;

	if (age <= table[0][0]) return table[0][1];
	const last = table[table.length - 1];
	if (age >= last[0]) return last[1];

	for (let i = 0; i < table.length - 1; i++) {
		const [a1, v1] = table[i];
		const [a2, v2] = table[i + 1];
		if (age >= a1 && age < a2) {
			const frac = (age - a1) / (a2 - a1);
			return v1 + frac * (v2 - v1);
		}
	}
	return last[1];
}

// ─── Fattori conversione rendita vitalizia ──────────────────────────────────────

const CONVERSION_FACTORS_MALE: [number, number][] = [
	[57, 0.038],
	[60, 0.042],
	[62, 0.046],
	[64, 0.048],
	[65, 0.05],
	[67, 0.054],
	[70, 0.06],
	[75, 0.07]
];

const CONVERSION_FACTORS_FEMALE: [number, number][] = [
	[57, 0.034],
	[60, 0.038],
	[62, 0.041],
	[64, 0.044],
	[65, 0.045],
	[67, 0.048],
	[70, 0.053],
	[75, 0.063]
];

function getConversionFactor(age: number, gender: 'M' | 'F', reversibile: boolean): number {
	const table = gender === 'M' ? CONVERSION_FACTORS_MALE : CONVERSION_FACTORS_FEMALE;

	let factor: number;
	if (age <= table[0][0]) {
		factor = table[0][1];
	} else if (age >= table[table.length - 1][0]) {
		factor = table[table.length - 1][1];
	} else {
		factor = table[table.length - 1][1];
		for (let i = 0; i < table.length - 1; i++) {
			const [a1, f1] = table[i];
			const [a2, f2] = table[i + 1];
			if (age >= a1 && age < a2) {
				const frac = (age - a1) / (a2 - a1);
				factor = f1 + frac * (f2 - f1);
				break;
			}
		}
	}
	// Nota: i due rami assegnano entrambi table[last][1] come fallback difensivo;
	// l'interpolazione avviene nel ciclo solo se age cade tra a1 e a2.

	// La reversibilita' riduce la rendita di circa 15%
	if (reversibile) {
		factor *= 0.85;
	}
	return factor;
}

// ─── Calcolo aliquota fiscale ───────────────────────────────────────────────────

/**
 * Calcola l'aliquota fiscale sulla prestazione del fondo pensione.
 * Standard: 15% base, -0.3%/anno oltre il 15°, minimo 9%.
 */
export function calculateBenefitTaxRate(yearsInFund: number): number {
	const extraYears = Math.max(0, yearsInFund - 15);
	const reduction = Math.min(extraYears * 0.003, 0.06);
	return 0.15 - reduction;
}

/**
 * Calcola l'aliquota fiscale per l'erogazione frazionata.
 * Frazionata: 20% base, -0.25%/anno oltre il 15°, minimo 15%.
 */
function calculateFrazionataTaxRate(yearsInFund: number): number {
	const extraYears = Math.max(0, yearsInFund - 15);
	const reduction = Math.min(extraYears * 0.0025, 0.05);
	return 0.2 - reduction;
}

// ─── Assegno sociale 2026 ───────────────────────────────────────────────────────

/**
 * Spread tipico trattenuto dalla compagnia assicurativa sulla gestione
 * separata della rendita vitalizia. Tipicamente 1-1.5%.
 */
const ANNUITY_INSURER_SPREAD = 0.0125;

/**
 * Quota massima della prestazione liquidabile in capitale (art. 11, c. 3,
 * D.Lgs. 252/2005): 50%. La L. 199/2025 (Bilancio 2026) l'aveva portata al 60%,
 * ma l'innalzamento e' stato soppresso dall'art. 16-ter della L. 112/2026
 * (conversione del D.L. 62/2026, "decreto Lavoro"). Eccezione: 100% se la
 * rendita sarebbe inferiore al 50% dell'assegno sociale.
 */
export const MAX_CAPITAL_PCT = 50;

/**
 * Frazione del montante soggetta a tassazione in fase di prestazione.
 * I rendimenti maturati nel fondo sono stati gia' tassati al 20% annualmente
 * durante l'accumulo, quindi la tassazione agevolata (15%-9%) si applica
 * solo a contributi + TFR.
 */
function getTaxableFraction(montante: number, contributionsBase?: number): number {
	if (!contributionsBase || contributionsBase <= 0 || montante <= 0) return 1;
	return Math.min(1, contributionsBase / montante);
}

// ─── Simulazioni per strategia ──────────────────────────────────────────────────

function simulateVitalizia(params: PayoutSimulationParams): PayoutSimulationResult {
	const {
		montante,
		age,
		gender,
		yearsInFund,
		reversibile,
		expectedReturnRate,
		contributionsBase,
		annuityRevaluationRate
	} = params;
	const taxRate = calculateBenefitTaxRate(yearsInFund);
	const convFactor = getConversionFactor(age, gender, reversibile);
	const lifeExp = getLifeExpectancy(age, gender);
	const duration = Math.round(lifeExp);
	const taxableFraction = getTaxableFraction(montante, contributionsBase);

	// Rivalutazione annua: rendimento gestione separata - spread compagnia.
	// Se non passato esplicitamente dall'utente, stimato dal rendimento atteso.
	const revaluationRate =
		annuityRevaluationRate ?? Math.max(0, expectedReturnRate - ANNUITY_INSURER_SPREAD);

	const yearlyPayouts: YearlyPayout[] = [];
	let totalGross = 0;
	let totalTax = 0;
	let totalNet = 0;
	let currentAnnualGross = montante * convFactor;

	for (let y = 1; y <= duration; y++) {
		// La rendita si rivaluta annualmente (dopo il primo anno)
		if (y > 1) currentAnnualGross *= 1 + revaluationRate;
		const annualTax = currentAnnualGross * taxableFraction * taxRate;
		const annualNet = currentAnnualGross - annualTax;

		yearlyPayouts.push({
			year: y,
			gross: Math.round(currentAnnualGross),
			tax: Math.round(annualTax),
			net: Math.round(annualNet),
			remainingCapital: 0 // Capitale trasferito alla compagnia assicurativa
		});

		totalGross += currentAnnualGross;
		totalTax += annualTax;
		totalNet += annualNet;
	}

	return {
		strategy: 'vitalizia',
		strategyName: 'Rendita Vitalizia',
		taxRate,
		yearlyPayouts,
		totalGrossReceived: Math.round(totalGross),
		totalNetReceived: Math.round(totalNet),
		totalTaxPaid: Math.round(totalTax),
		capitalToHeirs: 0, // Capitale perso alla morte (salvo reversibilita')
		duration,
		monthlyNetAverage: duration > 0 ? Math.round(totalNet / duration / 12) : 0,
		pros: [
			"Rendita garantita a vita, anche se si vive oltre l'aspettativa",
			`La rendita si rivaluta annualmente (~${(revaluationRate * 100).toFixed(2)}% stimato): compensa in parte l'inflazione`,
			reversibile
				? 'Reversibile al coniuge (60% della rendita)'
				: 'Tassazione agevolata (dal 15% al 9%)'
		],
		cons: [
			'Capitale trasferito alla compagnia assicurativa',
			'Nessun capitale agli eredi (salvo opzione reversibile)',
			"Rivalutazione spesso inferiore all'inflazione reale",
			'Fattore di conversione spesso poco vantaggioso'
		]
	};
}

function simulateDurataDefinita(params: PayoutSimulationParams): PayoutSimulationResult {
	const { montante, age, gender, yearsInFund, expectedReturnRate, contributionsBase } = params;
	const taxRate = calculateBenefitTaxRate(yearsInFund);
	const lifeExp = getLifeExpectancy(age, gender);
	const duration = Math.round(lifeExp);
	const taxableFraction = getTaxableFraction(montante, contributionsBase);

	const yearlyPayouts: YearlyPayout[] = [];
	let remainingCapital = montante;
	let totalGross = 0;
	let totalTax = 0;
	let totalNet = 0;

	for (let y = 1; y <= duration; y++) {
		// Il capitale continua a generare rendimenti
		const returns = remainingCapital * expectedReturnRate;
		remainingCapital += returns;

		// Rata annuale = capitale rimanente / anni restanti
		const remainingYears = duration - y + 1;
		const annualGross = remainingCapital / remainingYears;
		const annualTax = annualGross * taxableFraction * taxRate;
		const annualNet = annualGross - annualTax;

		remainingCapital -= annualGross;

		yearlyPayouts.push({
			year: y,
			gross: Math.round(annualGross),
			tax: Math.round(annualTax),
			net: Math.round(annualNet),
			remainingCapital: Math.round(Math.max(0, remainingCapital))
		});

		totalGross += annualGross;
		totalTax += annualTax;
		totalNet += annualNet;
	}

	// Capitale residuo agli eredi se si muore prima
	const midpointCapital =
		yearlyPayouts.length > 0
			? (yearlyPayouts[Math.floor(yearlyPayouts.length / 2)]?.remainingCapital ?? 0)
			: 0;

	return {
		strategy: 'durata-definita',
		strategyName: 'Rendita a Durata Definita',
		taxRate,
		yearlyPayouts,
		totalGrossReceived: Math.round(totalGross),
		totalNetReceived: Math.round(totalNet),
		totalTaxPaid: Math.round(totalTax),
		capitalToHeirs: midpointCapital,
		duration,
		monthlyNetAverage: duration > 0 ? Math.round(totalNet / duration / 12) : 0,
		pros: [
			'Capitale resta investito nel fondo: continua a generare rendimenti',
			'In caso di morte, il capitale residuo va agli eredi',
			'Tassazione agevolata (dal 15% al 9%)',
			'Pagamenti crescenti se i rendimenti sono buoni'
		],
		cons: [
			"Non protegge dalla longevita': rendita si esaurisce al termine",
			"Il rendimento del fondo non e' garantito",
			"Rata variabile, dipende dall'andamento del fondo"
		]
	};
}

function simulatePrelieriLiberi(params: PayoutSimulationParams): PayoutSimulationResult {
	const { montante, age, gender, yearsInFund, expectedReturnRate, contributionsBase } = params;
	const taxRate = calculateBenefitTaxRate(yearsInFund);
	const lifeExp = getLifeExpectancy(age, gender);
	const duration = Math.round(lifeExp);
	const taxableFraction = getTaxableFraction(montante, contributionsBase);

	// I prelievi liberi hanno un tetto: non si puo' prelevare piu' di quanto
	// si sarebbe ricevuto con la rendita a durata definita (cumulativamente).
	// Simuliamo un prelievo uniforme ottimale.
	const yearlyPayouts: YearlyPayout[] = [];
	let remainingCapital = montante;
	let totalGross = 0;
	let totalTax = 0;
	let totalNet = 0;

	// Calcola il prelievo ottimale: simile a durata definita ma con piu' flessibilita'
	// Per semplicita', usiamo lo stesso schema ma con possibilita' di variare
	for (let y = 1; y <= duration; y++) {
		const returns = remainingCapital * expectedReturnRate;
		remainingCapital += returns;

		const remainingYears = duration - y + 1;
		// Con prelievi liberi, si puo' scegliere quanto prelevare (entro i limiti)
		// Simuliamo un prelievo uniforme
		const annualGross = remainingCapital / remainingYears;
		const annualTax = annualGross * taxableFraction * taxRate;
		const annualNet = annualGross - annualTax;

		remainingCapital -= annualGross;

		yearlyPayouts.push({
			year: y,
			gross: Math.round(annualGross),
			tax: Math.round(annualTax),
			net: Math.round(annualNet),
			remainingCapital: Math.round(Math.max(0, remainingCapital))
		});

		totalGross += annualGross;
		totalTax += annualTax;
		totalNet += annualNet;
	}

	const midpointCapital =
		yearlyPayouts.length > 0
			? (yearlyPayouts[Math.floor(yearlyPayouts.length / 2)]?.remainingCapital ?? 0)
			: 0;

	return {
		strategy: 'prelievi-liberi',
		strategyName: 'Prelievi Liberi',
		taxRate,
		yearlyPayouts,
		totalGrossReceived: Math.round(totalGross),
		totalNetReceived: Math.round(totalNet),
		totalTaxPaid: Math.round(totalTax),
		capitalToHeirs: midpointCapital,
		duration,
		monthlyNetAverage: duration > 0 ? Math.round(totalNet / duration / 12) : 0,
		pros: [
			"Massima flessibilita': prelevi quando vuoi e quanto vuoi",
			'Capitale resta investito nel fondo',
			'Tassazione agevolata (dal 15% al 9%)',
			'Ideale per chi ha altri redditi e non ha bisogno di un flusso costante',
			'Perfetto per la strategia FIRE: adatti i prelievi alle tue esigenze'
		],
		cons: [
			"Tetto massimo cumulativo: non puoi prelevare piu' della rendita a durata definita",
			'Richiede disciplina nella gestione dei prelievi',
			"Il rendimento del fondo non e' garantito",
			'Rischio di esaurire troppo presto il capitale se si preleva troppo'
		]
	};
}

function simulateFrazionata(params: PayoutSimulationParams): PayoutSimulationResult {
	const { montante, age, gender, yearsInFund, expectedReturnRate, contributionsBase } = params;
	const taxRate = calculateFrazionataTaxRate(yearsInFund);
	const lifeExp = getLifeExpectancy(age, gender);
	// Erogazione frazionata: minimo 5 anni, massimo aspettativa di vita
	const duration = Math.max(5, Math.round(lifeExp));
	const taxableFraction = getTaxableFraction(montante, contributionsBase);

	const yearlyPayouts: YearlyPayout[] = [];
	let remainingCapital = montante;
	let totalGross = 0;
	let totalTax = 0;
	let totalNet = 0;

	// L'erogazione frazionata divide il capitale in rate fisse
	const annualGrossBase = montante / duration;

	for (let y = 1; y <= duration; y++) {
		const returns = remainingCapital * expectedReturnRate;
		remainingCapital += returns;

		const annualGross = annualGrossBase;
		const annualTax = annualGross * taxableFraction * taxRate;
		const annualNet = annualGross - annualTax;

		remainingCapital -= annualGross;

		yearlyPayouts.push({
			year: y,
			gross: Math.round(annualGross),
			tax: Math.round(annualTax),
			net: Math.round(annualNet),
			remainingCapital: Math.round(Math.max(0, remainingCapital))
		});

		totalGross += annualGross;
		totalTax += annualTax;
		totalNet += annualNet;
	}

	return {
		strategy: 'frazionata',
		strategyName: 'Erogazione Frazionata',
		taxRate,
		yearlyPayouts,
		totalGrossReceived: Math.round(totalGross),
		totalNetReceived: Math.round(totalNet),
		totalTaxPaid: Math.round(totalTax),
		capitalToHeirs: Math.round(Math.max(0, remainingCapital)),
		duration,
		monthlyNetAverage: duration > 0 ? Math.round(totalNet / duration / 12) : 0,
		pros: [
			'Semplice da comprendere: rate fisse',
			'Importo prevedibile ogni anno',
			'Capitale residuo (con rendimenti) va agli eredi'
		],
		cons: [
			"Tassazione piu' alta: dal 20% al 15% (vs 15%-9% delle altre opzioni)",
			"Meno flessibilita' rispetto ai prelievi liberi",
			'Non si adatta ai rendimenti del fondo',
			'Scelta generalmente meno vantaggiosa fiscalmente'
		]
	};
}

function simulateCapitale(params: PayoutSimulationParams): PayoutSimulationResult {
	const {
		montante,
		age,
		gender,
		yearsInFund,
		capitalPercentage,
		expectedReturnRate,
		reversibile,
		contributionsBase,
		annuityRevaluationRate
	} = params;
	const taxRate = calculateBenefitTaxRate(yearsInFund);
	const lifeExp = getLifeExpectancy(age, gender);
	const duration = Math.round(lifeExp);
	const taxableFraction = getTaxableFraction(montante, contributionsBase);
	const revaluationRate =
		annuityRevaluationRate ?? Math.max(0, expectedReturnRate - ANNUITY_INSURER_SPREAD);

	// Massimo 50% in capitale, il resto in rendita
	const capPct = Math.min(MAX_CAPITAL_PCT, Math.max(0, capitalPercentage)) / 100;

	// Controlla se l'importo della rendita e' inferiore al 50% dell'assegno sociale
	// Se si', si puo' richiedere il 100% in capitale
	const annuityAmount = montante * (1 - capPct);
	const annualAnnuity = annuityAmount * getConversionFactor(age, gender, reversibile);
	const monthlyAnnuity = annualAnnuity / 12;
	const threshold = SOCIAL_ALLOWANCE_MONTHLY * 0.5;

	let effectiveCapPct = capPct;
	let fullCapitalAllowed = false;
	if (monthlyAnnuity < threshold && capPct < 1) {
		effectiveCapPct = 1;
		fullCapitalAllowed = true;
	}

	const capitalAmount = montante * effectiveCapPct;
	const annuityMontante = montante * (1 - effectiveCapPct);

	// Primo anno: capitale (la stessa frazione tassabile si applica alla quota capitale)
	const capitalTax = capitalAmount * taxableFraction * taxRate;
	const capitalNet = capitalAmount - capitalTax;

	const yearlyPayouts: YearlyPayout[] = [];
	let totalGross = capitalAmount;
	let totalTax = capitalTax;
	let totalNet = capitalNet;

	// Anno 1: erogazione del capitale
	yearlyPayouts.push({
		year: 1,
		gross: Math.round(capitalAmount),
		tax: Math.round(capitalTax),
		net: Math.round(capitalNet),
		remainingCapital: Math.round(annuityMontante)
	});

	// Anni successivi: rendita vitalizia sulla parte residua con rivalutazione annua
	if (annuityMontante > 0) {
		const convFactor = getConversionFactor(age, gender, reversibile);
		let currentRenditaGross = annuityMontante * convFactor;

		for (let y = 2; y <= duration; y++) {
			if (y > 2) currentRenditaGross *= 1 + revaluationRate;
			const annualRenditaTax = currentRenditaGross * taxableFraction * taxRate;
			const annualRenditaNet = currentRenditaGross - annualRenditaTax;

			yearlyPayouts.push({
				year: y,
				gross: Math.round(currentRenditaGross),
				tax: Math.round(annualRenditaTax),
				net: Math.round(annualRenditaNet),
				remainingCapital: 0
			});
			totalGross += currentRenditaGross;
			totalTax += annualRenditaTax;
			totalNet += annualRenditaNet;
		}
	}

	const pros: string[] = [
		`Ricevi subito ${Math.round(effectiveCapPct * 100)}% del montante in un'unica soluzione`,
		'Tassazione agevolata (dal 15% al 9%)',
		'Utile per estinguere un mutuo o fare un investimento importante'
	];
	if (fullCapitalAllowed) {
		pros.push('100% in capitale: rendita annua sotto soglia assegno sociale');
	}

	return {
		strategy: 'capitale',
		strategyName: fullCapitalAllowed
			? 'Capitale 100%'
			: `Capitale ${Math.round(effectiveCapPct * 100)}% + Rendita`,
		taxRate,
		yearlyPayouts,
		totalGrossReceived: Math.round(totalGross),
		totalNetReceived: Math.round(totalNet),
		totalTaxPaid: Math.round(totalTax),
		capitalToHeirs: 0,
		duration: annuityMontante > 0 ? duration : 1,
		monthlyNetAverage:
			duration > 0 ? Math.round(totalNet / duration / 12) : Math.round(totalNet / 12),
		pros,
		cons: [
			'Perdi la rendita sulla parte in capitale',
			effectiveCapPct < 1 ? 'Massimo 50% in capitale (il resto obbligatoriamente in rendita)' : '',
			'Il capitale ricevuto va reinvestito autonomamente',
			'Rischio di consumare il capitale troppo velocemente'
		].filter(Boolean)
	};
}

// ─── Funzioni pubbliche ─────────────────────────────────────────────────────────

/**
 * Simula una singola strategia di erogazione del fondo pensione.
 */
export function simulatePayout(
	params: PayoutSimulationParams,
	strategy: PayoutStrategy
): PayoutSimulationResult {
	switch (strategy) {
		case 'vitalizia':
			return simulateVitalizia(params);
		case 'durata-definita':
			return simulateDurataDefinita(params);
		case 'prelievi-liberi':
			return simulatePrelieriLiberi(params);
		case 'frazionata':
			return simulateFrazionata(params);
		case 'capitale':
			return simulateCapitale(params);
	}
}

/**
 * Confronta tutte e 5 le strategie di erogazione.
 */
export function compareAllStrategies(params: PayoutSimulationParams): PayoutSimulationResult[] {
	const strategies: PayoutStrategy[] = [
		'vitalizia',
		'durata-definita',
		'prelievi-liberi',
		'frazionata',
		'capitale'
	];
	return strategies.map((s) => simulatePayout(params, s));
}

/**
 * Calcola l'idoneita' e la stima RITA.
 */
export function calculateRITA(params: RITAParams): RITAResult {
	const {
		currentAge,
		pensionAge,
		unemploymentMonths,
		contributionYears,
		fondoPensioneBalance,
		yearsInFund,
		expectedReturnRate,
		ritaPercentage
	} = params;

	const yearsToOldAge = 67 - currentAge;
	const taxRate = calculateBenefitTaxRate(yearsInFund);
	const ritaPct = Math.min(100, Math.max(0, ritaPercentage)) / 100;

	// Verifica idoneita'
	// Caso 1: fino a 5 anni prima (eta' >= 62), con 20+ anni di contributi
	// Caso 2: fino a 10 anni prima (eta' >= 57), disoccupato da 24+ mesi
	let eligible = false;
	let reason = '';
	let earliestAge = 67;

	if (yearsToOldAge <= 5 && contributionYears >= 20) {
		eligible = true;
		earliestAge = Math.max(62, currentAge);
		reason = `Idoneo: meno di 5 anni alla pensione di vecchiaia con ${contributionYears} anni di contributi (requisito: 20).`;
	} else if (yearsToOldAge <= 10 && unemploymentMonths >= 24) {
		eligible = true;
		earliestAge = Math.max(57, currentAge);
		reason = `Idoneo: inoccupato da ${unemploymentMonths} mesi (requisito: 24) e meno di 10 anni dalla pensione di vecchiaia.`;
	} else if (yearsToOldAge > 10) {
		reason = `Non idoneo: servono al massimo 10 anni alla pensione di vecchiaia (67 anni). Attualmente ne mancano ${yearsToOldAge.toFixed(0)}.`;
	} else if (yearsToOldAge > 5 && unemploymentMonths < 24) {
		reason = `Non idoneo: tra 5 e 10 anni dalla pensione, serve essere inoccupato da almeno 24 mesi (attualmente ${unemploymentMonths} mesi).`;
	} else {
		reason = `Non idoneo: servono almeno 20 anni di contributi (attualmente ${contributionYears}).`;
	}

	const ritaAmount = fondoPensioneBalance * ritaPct;
	const durationMonths = Math.max(1, (67 - Math.max(currentAge, earliestAge)) * 12);
	const monthlyGross = durationMonths > 0 ? ritaAmount / durationMonths : 0;
	const monthlyNet = monthlyGross * (1 - taxRate);

	return {
		eligible,
		reason,
		earliestRITAAge: earliestAge,
		maxRequestable: fondoPensioneBalance,
		ritaAmount: Math.round(ritaAmount),
		monthlyGross: Math.round(monthlyGross),
		monthlyNet: Math.round(monthlyNet),
		taxRate,
		durationMonths,
		totalNetReceived: Math.round(monthlyNet * durationMonths)
	};
}

/**
 * Calcola il costo e il beneficio del Riscatto Laurea.
 */
export function calculateRiscattoLaurea(params: RiscattoLaureaParams): RiscattoLaureaResult {
	const {
		yearsToRedeem,
		annualSalary,
		type,
		currentAge,
		currentContributionYears,
		retirementAge,
		expectedMonthlyPension
	} = params;

	// Costo standard: retribuzione degli ultimi 12 mesi * aliquota * anni
	// Costo agevolato: minimale artigiani/commercianti * 33% (vedi assumptions.ts)
	const annualCost =
		type === 'agevolato'
			? RISCATTO_AGEVOLATO_COSTO_ANNUO
			: annualSalary * COMPUTATION_RATES.dipendente;
	const totalCost = annualCost * yearsToRedeem;

	// L'onere e' DEDUCIBILE dal reddito (art. 10 TUIR), quindi il risparmio segue
	// lo scaglione. La detrazione del 50% riguardava la "pace contributiva" e non si
	// applica al riscatto di laurea (circ. INPS 106/2019). Ipotesi: 10 anni di rate.
	const installments = RISCATTO_LAUREA_AGEVOLATO_2026.anniRateazione;
	const taxDeduction =
		calculateDeductionSaving(annualSalary, totalCost / installments) * installments;
	const netCost = totalCost - taxDeduction;

	// Beneficio: il montante cresce dell'onere versato (con l'agevolato la
	// retribuzione accreditata e' il minimale, NON lo stipendio). Stima prudente:
	// non si conta la rivalutazione fino alla pensione.
	const additionalContributions = totalCost;
	// Coefficiente di trasformazione interpolato in base all'età di pensionamento
	const transformationCoeff = getTransformationCoefficient(retirementAge);
	const additionalAnnualPension = additionalContributions * transformationCoeff;
	const additionalMonthlyPension = additionalAnnualPension / 13;

	// Anticipo pensionistico
	const earlierRetirementMonths = yearsToRedeem * 12;

	// Break-even: costo netto / incremento annuale netto
	// La pensione aggiuntiva e' tassata sopra quella gia' attesa (aliquota marginale)
	const basePension = expectedMonthlyPension * 13;
	const netAnnualBenefit =
		calculateNetPension(basePension + additionalAnnualPension) - calculateNetPension(basePension);
	const breakEvenYears = netAnnualBenefit > 0 ? Math.ceil(netCost / netAnnualBenefit) : Infinity;

	const recommended = breakEvenYears <= 15 && breakEvenYears < Infinity;

	let explanation = '';
	if (recommended) {
		explanation = `Conviene: il costo netto di ${netCost.toLocaleString('it-IT', { maximumFractionDigits: 0 })}€ viene recuperato in circa ${breakEvenYears} anni di pensione. `;
		explanation += `Ottieni ${Math.round(additionalMonthlyPension)}€/mese in piu' e puoi anticipare la pensione fino a ${yearsToRedeem} anni.`;
	} else if (breakEvenYears <= 25) {
		explanation = `Valutazione incerta: il break-even e' a ${breakEvenYears} anni. Puo' convenire se si prevede una vita lunga. `;
		explanation += `Il vantaggio principale puo' essere l'anticipo della pensione, che qui non e' monetizzato.`;
	} else {
		explanation = `Non conviene in termini puramente economici: servirebbero ${breakEvenYears === Infinity ? 'troppi' : breakEvenYears} anni per recuperare il costo. `;
		explanation += `Valuta comunque la convenienza di anticipare la pensione.`;
	}

	return {
		totalCost: Math.round(totalCost),
		annualCost: Math.round(annualCost),
		taxDeduction: Math.round(taxDeduction),
		netCost: Math.round(netCost),
		additionalMonthlyPension: Math.round(additionalMonthlyPension),
		earlierRetirementMonths,
		breakEvenYears: breakEvenYears === Infinity ? 99 : breakEvenYears,
		recommended,
		explanation
	};
}

// ─── Ottimizzatore contributi ───────────────────────────────────────────────────

export interface ContributionOptimizationParams {
	annualSalary: number;
	currentContribution: number;
	employerContribution: number;
	tfrToFund: boolean;
	firstEmploymentYear: number;
	fundJoinYear: number;
	currentYear: number;
	avgFirst5Contributions: number;
	currentAge: number;
	retirementAge: number;
	expectedReturnRate: number;
}

export interface ContributionOptimizationResult {
	ordinaryDeduction: number;
	extraDeduction: number;
	totalMaxDeduction: number;
	optimalContribution: number;
	irpefSaved: number;
	tfrAmount: number;
	projectedMontante: number;
	projectedMonthlyPension: number;
	levels: ContributionLevel[];
}

export interface ContributionLevel {
	label: string;
	annualContribution: number;
	taxSaving: number;
	netCost: number;
	montanteAt67: number;
	/** Livello che satura il plafond deducibile insieme al contributo del datore */
	isOptimal: boolean;
}

/**
 * Calcola i risparmi IRPEF per diversi livelli di contribuzione al fondo pensione.
 */
export function optimizeContributions(
	params: ContributionOptimizationParams
): ContributionOptimizationResult {
	const {
		annualSalary,
		currentContribution,
		employerContribution,
		tfrToFund,
		firstEmploymentYear,
		fundJoinYear,
		currentYear,
		avgFirst5Contributions,
		currentAge,
		retirementAge,
		expectedReturnRate
	} = params;

	// Limiti deducibilita' (ordinaria + eventuale extra post-2007)
	const ordinaryDeduction = DEFAULT_ASSUMPTIONS.pensionFund.maxDeduction;
	const { extraDeduction, totalMaxDeduction } = calculateExtraDeductibility(
		firstEmploymentYear,
		fundJoinYear,
		currentYear,
		avgFirst5Contributions
	);

	// TFR annuale: stipendio / 13.5
	const annualTFR = tfrToFund ? annualSalary / DEFAULT_ASSUMPTIONS.tfr.divisor : 0;

	// Contributo ottimale = max deducibile - contributo datore. Il TFR conferito NON
	// e' deducibile e non consuma il plafond (art. 8 D.Lgs. 252/2005).
	const optimalContribution = Math.max(0, totalMaxDeduction - employerContribution);

	const taxRules = assumptionsForYear(DEFAULT_ASSUMPTIONS, currentYear);
	// Risparmio IRPEF: solo contributi propri + datore, entro il tetto
	const irpefSaved = calculateDeductionSaving(
		annualSalary,
		Math.min(currentContribution + employerContribution, totalMaxDeduction),
		'dipendente',
		taxRules
	);

	// Proiezione montante alla pensione
	const yearsToRetirement = Math.max(0, retirementAge - currentAge);
	const annualTotal = currentContribution + employerContribution + annualTFR;
	let projectedMontante = 0;
	for (let y = 0; y < yearsToRetirement; y++) {
		projectedMontante = (projectedMontante + annualTotal) * (1 + expectedReturnRate);
	}

	// Pensione stimata con coefficiente interpolato per età
	const coefficient = getTransformationCoefficient(retirementAge);
	const projectedMonthlyPension = (projectedMontante * coefficient) / 13;

	// Livelli di contribuzione; quello ottimale satura il plafond insieme al datore
	const optimalRounded = Math.round(optimalContribution);
	const levels: ContributionLevel[] = [
		{ label: '1.000 EUR/anno', annualContribution: 1000, isOptimal: false },
		{ label: '2.500 EUR/anno', annualContribution: 2500, isOptimal: false },
		{
			label: `${ordinaryDeduction.toLocaleString('it-IT')} EUR/anno`,
			annualContribution: ordinaryDeduction,
			isOptimal: false
		}
	]
		.filter((l) => l.annualContribution !== optimalRounded)
		.concat({
			label: `${optimalRounded.toLocaleString('it-IT')} EUR/anno (satura il plafond)`,
			annualContribution: optimalRounded,
			isOptimal: true
		})
		.sort((a, b) => a.annualContribution - b.annualContribution)
		.map((l) => {
			const totalWithEmployer = l.annualContribution + employerContribution + annualTFR;
			const saving = calculateDeductionSaving(
				annualSalary,
				Math.min(l.annualContribution + employerContribution, totalMaxDeduction),
				'dipendente',
				taxRules
			);
			const netCost = l.annualContribution - saving;

			// Proiezione montante
			let mont = 0;
			for (let y = 0; y < yearsToRetirement; y++) {
				mont = (mont + totalWithEmployer) * (1 + expectedReturnRate);
			}

			return {
				...l,
				taxSaving: Math.round(saving),
				netCost: Math.round(netCost),
				montanteAt67: Math.round(mont)
			};
		});

	return {
		ordinaryDeduction,
		extraDeduction: Math.round(extraDeduction),
		totalMaxDeduction: Math.round(totalMaxDeduction),
		optimalContribution: Math.round(optimalContribution),
		irpefSaved: Math.round(irpefSaved),
		tfrAmount: Math.round(annualTFR),
		projectedMontante: Math.round(projectedMontante),
		projectedMonthlyPension: Math.round(projectedMonthlyPension),
		levels
	};
}
