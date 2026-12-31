/**
 * Simulatore avanzato pensione INPS.
 * Replica la logica di calcolo contributivo con proiezioni dettagliate,
 * analisi riscatto laurea, RITA e gap FIRE.
 */
import {
	getTransformationCoefficient,
	getTransformationTable,
	RISCATTO_AGEVOLATO_COSTO_ANNUO,
	RISCATTO_LAUREA_AGEVOLATO_2026
} from './assumptions.js';
import { calculateDeductionSaving, calculateNetPension } from './tax-italy';
import { findEarliestPension, getPensionRequirements, type PensionAccess } from './pension-italy';
import {
	COMPUTATION_RATES,
	capitalizeMontante,
	contributionBase,
	FULL_CONTRIBUTIVE_FROM,
	type ContractType
} from './inps-core.js';

export interface INPSSimulatorParams {
	birthYear: number;
	gender: 'M' | 'F';
	firstEmploymentYear: number;
	currentGrossSalary: number;
	salaryGrowthRate: number; // annual % growth (e.g. 2 for 2%)
	contractType: ContractType;
	partTime: boolean;
	partTimePercentage: number; // 50-100
	existingContributionYears: number;
	existingMontante: number; // if known from INPS extract
	targetRetirementAge?: number;
	careerGaps?: { fromYear: number; toYear: number; reason: string }[];
	riscattoLaurea?: { years: number; cost: number };
	/** Età di fine contribuzione (fine lavoro/FIRE): oltre questa età il montante
	 *  si rivaluta senza nuovi versamenti. Default: nessuno stop (fino a pensione). #37 */
	contributionEndAge?: number;
	/** Inflazione attesa per massimale e assegno sociale futuri (default 2%) */
	inflationRate?: number;
}

export interface PensionAtAge {
	age: number;
	monthlyGross: number;
	monthlyNet: number;
	replacementRate: number;
}

export interface RiscattoLaureaROI {
	costTotal: number;
	taxSaving: number;
	additionalPension: number;
	breakEvenYears: number;
}

export interface INPSSimulatorResult {
	pensionAtAge: PensionAtAge[];
	earliestRetirementAge: number;
	/** Canale di accesso ed eventuale blocco per importo insufficiente */
	access: PensionAccess;
	oldAgePensionAge: number;
	optimalRetirementAge: number;
	projectedMontante: number;
	totalContributionYears: number;
	riscattoLaureaROI?: RiscattoLaureaROI;
	fireGapYears: number;
	fireGapCost: number;
	ritaEligible: boolean;
	ritaEarliestAge: number;
	ritaMaxAmount: number;
}

// Aliquote di computo e tasso di rivalutazione del montante sono condivisi con
// pension-italy.ts tramite inps-core.ts (COMPUTATION_RATES,
// DEFAULT_MONTANTE_REVALUATION): fonte unica, per evitare copie divergenti (C4).

/**
 * Verifica se un anno cade in un gap di carriera.
 */
function isInGap(year: number, gaps: { fromYear: number; toYear: number }[] | undefined): boolean {
	if (!gaps) return false;
	return gaps.some((g) => year >= g.fromYear && year < g.toYear);
}

/**
 * Proietta il montante contributivo anno per anno con il modello unico di
 * `inps-core.ts` (E1, L. 335/1995 art. 1 c. 8-9): contributi accreditati anno
 * per anno e rivalutazione dell'INTERO montante ogni anno fino alla decorrenza,
 * anche negli anni senza versamenti (gap di carriera, stop FIRE #37).
 * Convenzione anno in corso: l'anno solare corrente conta come anno di
 * contribuzione allo stipendio attuale.
 */
function projectMontante(
	params: INPSSimulatorParams,
	retirementAge: number
): {
	montante: number;
	contributionYears: number;
	lastSalary: number;
} {
	const currentYear = new Date().getFullYear();
	const retirementYear = params.birthYear + retirementAge;
	const contributionRate = COMPUTATION_RATES[params.contractType] ?? COMPUTATION_RATES.dipendente;
	const growthRate = params.salaryGrowthRate / 100;
	const partTimeFactor = params.partTime ? params.partTimePercentage / 100 : 1;

	// Se il montante maturato e' noto (estratto conto INPS) lo usiamo come base
	// e partiamo dall'anno corrente; altrimenti ricostruiamo anche il passato.
	const existingMontante = params.existingMontante || 0;
	const startYear =
		existingMontante > 0
			? currentYear
			: currentYear - Math.max(0, params.existingContributionYears);

	let contributionYears = params.existingContributionYears;
	let lastSalary = params.currentGrossSalary;

	// Contributo accreditato: retribuzione effettiva entro il massimale (E4)
	const creditedContribution = (salary: number, year: number) =>
		contributionBase(
			salary * partTimeFactor,
			year,
			params.firstEmploymentYear,
			params.inflationRate
		) * contributionRate;

	let montante = capitalizeMontante({
		startYear,
		retirementYear,
		initialMontante: existingMontante,
		contributionForYear: (year) => {
			if (isInGap(year, params.careerGaps)) return 0;
			if (year < currentYear) {
				// Ricostruzione del passato: stipendio deflazionato con la crescita
				const yearsFromNow = currentYear - year;
				const pastSalary = params.currentGrossSalary / Math.pow(1 + growthRate, yearsFromNow);
				return creditedContribution(pastSalary, year);
			}
			// Stop contribuzione alla fine lavoro / FIRE: oltre contributionEndAge il
			// montante si rivaluta ma non si versano nuovi contributi. (#37)
			const ageThisYear = year - params.birthYear;
			if (params.contributionEndAge != null && ageThisYear >= params.contributionEndAge) return 0;
			const futureSalary = params.currentGrossSalary * Math.pow(1 + growthRate, year - currentYear);
			lastSalary = futureSalary;
			contributionYears++;
			return creditedContribution(futureSalary, year);
		}
	});

	// Aggiungi riscatto laurea
	if (params.riscattoLaurea && params.riscattoLaurea.years > 0) {
		// Il montante cresce dell'onere versato, non del 33% dello stipendio: la
		// retribuzione accreditata e' quella su cui si paga (art. 2 D.Lgs. 184/1997).
		montante += params.riscattoLaurea.cost;
		contributionYears += params.riscattoLaurea.years;
	}

	return { montante, contributionYears, lastSalary };
}

/** Pensione lorda annua con decorrenza all'eta' data. */
function grossPensionAt(params: INPSSimulatorParams, age: number): number {
	const table = getTransformationTable(params.birthYear + age);
	return projectMontante(params, age).montante * getTransformationCoefficient(age, table);
}

/**
 * Simula la pensione INPS con parametri dettagliati.
 */
export function simulateINPSPension(params: INPSSimulatorParams): INPSSimulatorResult {
	const currentYear = new Date().getFullYear();
	const currentAge = currentYear - params.birthYear;
	const oldAge = getPensionRequirements(params.birthYear + 67).oldAge.age;
	const access = findEarliestPension({
		birthYear: params.birthYear,
		gender: params.gender,
		fullContributive: params.firstEmploymentYear >= FULL_CONTRIBUTIVE_FROM,
		fromAge: currentAge,
		contributionYearsAt: (age) => projectMontante(params, age).contributionYears,
		monthlyPensionAt: (age) => grossPensionAt(params, age) / 13,
		inflationRate: params.inflationRate
	});
	const earliest = access.age;

	// Calcola pensione per ogni eta da 57 a 71 (72 se e' la prima eta' di accesso)
	const pensionAtAge: PensionAtAge[] = [];
	let bestAge = earliest;
	let bestNetMonthly = 0;

	for (let age = 57; age <= Math.max(71, earliest); age++) {
		if (age < currentAge) continue; // Non puo andare in pensione nel passato

		const { lastSalary } = projectMontante(params, age);
		const grossAnnual = grossPensionAt(params, age);
		const grossMonthly = Math.round((grossAnnual / 13) * 100) / 100;
		const netAnnual = calculateNetPension(grossAnnual);
		const netMonthly = Math.round((netAnnual / 13) * 100) / 100;
		const replacementRate = lastSalary > 0 ? grossAnnual / lastSalary : 0;

		pensionAtAge.push({
			age,
			monthlyGross: grossMonthly,
			monthlyNet: netMonthly,
			replacementRate: Math.round(replacementRate * 10000) / 10000
		});

		// Trova l'eta ottimale (miglior rapporto netto)
		if (age >= earliest && netMonthly > bestNetMonthly) {
			bestNetMonthly = netMonthly;
			bestAge = age;
		}
	}

	// Montante proiettato all'eta piu bassa di pensionamento
	const projectionAtEarliest = projectMontante(params, earliest);

	// Riscatto laurea ROI
	let riscattoLaureaROI: RiscattoLaureaROI | undefined;
	if (params.riscattoLaurea && params.riscattoLaurea.years > 0) {
		const costTotal = params.riscattoLaurea.cost;
		// Risparmio fiscale: onere deducibile dall'IRPEF, pagato in 10 anni
		const installments = RISCATTO_LAUREA_AGEVOLATO_2026.anniRateazione;
		const taxSaving = Math.round(
			calculateDeductionSaving(
				params.currentGrossSalary,
				costTotal / installments,
				params.contractType
			) * installments
		);

		// Pensione aggiuntiva: confronto con/senza riscatto
		const paramsWithout = { ...params, riscattoLaurea: undefined };
		const withRiscatto = projectMontante(params, oldAge);
		const withoutRiscatto = projectMontante(paramsWithout, oldAge);
		const coeffAtOldAge = getTransformationCoefficient(
			oldAge,
			getTransformationTable(Math.floor(params.birthYear + oldAge))
		);
		const grossWith = withRiscatto.montante * coeffAtOldAge;
		const grossWithout = withoutRiscatto.montante * coeffAtOldAge;
		const additionalAnnual = grossWith - grossWithout;
		const additionalNet = calculateNetPension(grossWith) - calculateNetPension(grossWithout);
		const additionalPension = Math.round(additionalAnnual / 13);

		// Break-even: quanti anni di pensione per recuperare il costo netto
		const netCost = costTotal - taxSaving;
		const breakEvenYears = additionalNet > 0 ? Math.ceil(netCost / additionalNet) : 999;

		riscattoLaureaROI = {
			costTotal,
			taxSaving,
			additionalPension,
			breakEvenYears
		};
	}

	// FIRE gap
	const targetAge = params.targetRetirementAge || earliest;
	const fireGapYears = Math.max(0, earliest - targetAge);
	const fireGapCost = fireGapYears * params.currentGrossSalary * 0.6; // Stima spese = 60% stipendio

	// RITA
	const ritaEarliestAge = Math.max(57, oldAge - 10);
	const ritaEligible = currentAge <= oldAge && targetAge !== undefined;
	// RITA max: intero fondo pensione complementare (stima)
	const ritaMaxAmount = 0; // Dipende dal fondo complementare, non calcolabile qui

	return {
		pensionAtAge,
		earliestRetirementAge: earliest,
		access,
		oldAgePensionAge: oldAge,
		optimalRetirementAge: bestAge,
		projectedMontante: Math.round(projectionAtEarliest.montante),
		totalContributionYears: projectionAtEarliest.contributionYears,
		riscattoLaureaROI,
		fireGapYears,
		fireGapCost: Math.round(fireGapCost),
		ritaEligible,
		ritaEarliestAge,
		ritaMaxAmount
	};
}

/**
 * Costo del riscatto laurea agevolato (art. 2 c. 5-quater D.Lgs. 184/1997):
 * minimale artigiani/commercianti x 33% per ogni anno, qualunque sia il contratto.
 */
export function calculateRiscattoLaureaCost(years: number): number {
	return Math.round(RISCATTO_AGEVOLATO_COSTO_ANNUO * years);
}
