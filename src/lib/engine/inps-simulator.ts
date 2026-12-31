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
import { getPensionRequirements } from './pension-italy';
import { COMPUTATION_RATES, capitalizeMontante, type ContractType } from './inps-core.js';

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
 * Calcola il numero di anni di gap nella carriera.
 */
function calculateGapYears(gaps: { fromYear: number; toYear: number }[] | undefined): number {
	if (!gaps || gaps.length === 0) return 0;
	return gaps.reduce((total, gap) => total + Math.max(0, gap.toYear - gap.fromYear), 0);
}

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
				return pastSalary * contributionRate * partTimeFactor;
			}
			// Stop contribuzione alla fine lavoro / FIRE: oltre contributionEndAge il
			// montante si rivaluta ma non si versano nuovi contributi. (#37)
			const ageThisYear = year - params.birthYear;
			if (params.contributionEndAge != null && ageThisYear >= params.contributionEndAge) return 0;
			const futureSalary = params.currentGrossSalary * Math.pow(1 + growthRate, year - currentYear);
			lastSalary = futureSalary;
			contributionYears++;
			return futureSalary * contributionRate * partTimeFactor;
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

/**
 * Calcola l'eta minima di pensionamento.
 */
function calculateEarliestRetirementAge(params: INPSSimulatorParams): {
	earliest: number;
	oldAge: number;
} {
	const contributionStartAge = params.firstEmploymentYear - params.birthYear;
	const gapYears = calculateGapYears(params.careerGaps);
	const riscattoYears = params.riscattoLaurea?.years || 0;

	// Requisiti con adeguamento alla speranza di vita per l'anno di decorrenza
	// (approssimato all'anno in cui si compiono i 67).
	const req = getPensionRequirements(params.birthYear + 67);

	// Canale 1: Pensione di vecchiaia (67 anni + adeguamento, 20 anni contributi)
	const oldAge = req.oldAge.age;
	const totalContribYearsAtOldAge = oldAge - contributionStartAge - gapYears + riscattoYears;
	const oldAgeEligible = totalContribYearsAtOldAge >= req.oldAge.minContributionYears;

	// Canale 2: Pensione anticipata (42a 10m uomini / 41a 10m donne + adeguamento)
	const requiredMonths =
		params.gender === 'M'
			? req.early.menYears * 12 + req.early.menMonths
			: req.early.womenYears * 12 + req.early.womenMonths;
	const effectiveContribMonths = (params.existingContributionYears + riscattoYears) * 12;
	const currentAge = new Date().getFullYear() - params.birthYear;
	const remainingMonths = Math.max(0, requiredMonths - effectiveContribMonths);
	const earlyAge = currentAge + remainingMonths / 12;

	// Canale 3: Pensione anticipata contributiva (64 anni, 20 anni contributi, requisito importo)
	const isFullContributive = params.firstEmploymentYear >= 1996;
	const contributive = getPensionRequirements(params.birthYear + 64).earlyContributive;
	const contributionYearsAt64 = contributive.age - contributionStartAge - gapYears + riscattoYears;
	const earlyContributiveAge =
		isFullContributive && contributionYearsAt64 >= contributive.minContributionYears
			? contributive.age
			: Infinity;

	const earliest = Math.min(oldAgeEligible ? oldAge : Infinity, earlyAge, earlyContributiveAge);

	return {
		earliest: earliest === Infinity ? 67 : Math.ceil(earliest),
		oldAge
	};
}

/**
 * Simula la pensione INPS con parametri dettagliati.
 */
export function simulateINPSPension(params: INPSSimulatorParams): INPSSimulatorResult {
	const currentYear = new Date().getFullYear();
	const currentAge = currentYear - params.birthYear;
	const { earliest, oldAge } = calculateEarliestRetirementAge(params);

	// Calcola pensione per ogni eta da 57 a 71
	const pensionAtAge: PensionAtAge[] = [];
	let bestAge = earliest;
	let bestNetMonthly = 0;

	for (let age = 57; age <= 71; age++) {
		if (age < currentAge) continue; // Non puo andare in pensione nel passato

		const { montante, contributionYears, lastSalary } = projectMontante(params, age);
		const coefficient = getTransformationCoefficient(
			age,
			getTransformationTable(params.birthYear + age)
		);
		const grossAnnual = montante * coefficient;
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
