/**
 * Sistema pensionistico italiano (INPS) per la pianificazione FIRE.
 * Implementa il metodo contributivo e i requisiti di accesso alla pensione.
 */
import {
	getTransformationCoefficient,
	getTransformationTable,
	SOCIAL_ALLOWANCE_MONTHLY
} from './assumptions.js';
import {
	COMPUTATION_RATES,
	DEFAULT_MONTANTE_REVALUATION,
	capitalizeMontante,
	contributionBase,
	DEFAULT_THRESHOLD_INFLATION,
	FULL_CONTRIBUTIVE_FROM,
	indexToYear
} from './inps-core.js';

// Re-export per retrocompatibilita': altri moduli (es. pension-fund.ts)
// importano getTransformationCoefficient da qui. La fonte unica e' ora
// assumptions.ts (tabella per anno di decorrenza).
export { getTransformationCoefficient };

/** Parametri per il calcolo della pensione contributiva */
export interface ContributivePensionParams {
	/** Stipendio annuo lordo attuale */
	currentSalary: number;
	/** Tasso di crescita annuale dello stipendio */
	salaryGrowthRate: number;
	/** Anni di contribuzione già maturati */
	currentContributionYears: number;
	/** Età attuale */
	currentAge: number;
	/** Età di pensionamento prevista */
	retirementAge: number;
	/** Tasso di inflazione medio annuale (indicizza il massimale contributivo) */
	inflationRate: number;
	/**
	 * Anno del primo contributo: dal 1996 si applica il massimale. Default: anno
	 * corrente meno gli anni di contribuzione maturati.
	 */
	firstContributionYear?: number;
	/** Tasso di rivalutazione del montante (media PIL nominale, default 1.5%) */
	montanteRevaluationRate?: number;
	/**
	 * Età di fine contribuzione (fine lavoro / FIRE). Oltre questa età non si
	 * versano nuovi contributi ma il montante continua a rivalutarsi fino alla
	 * pensione. Default: `retirementAge` (contribuzione piena, legacy). Issue #37.
	 */
	contributionEndAge?: number;
}

/** Risultato del calcolo della pensione contributiva */
export interface ContributivePensionResult {
	/** Pensione mensile lorda stimata */
	monthlyPension: number;
	/** Pensione annuale lorda stimata */
	annualPension: number;
	/** Tasso di sostituzione (pensione / ultimo stipendio) */
	replacementRate: number;
	/** Montante contributivo totale */
	totalMontante: number;
	/** Coefficiente di trasformazione applicato */
	transformationCoefficient: number;
}

/** Requisiti pensionistici italiani */
export interface PensionRequirements {
	/** Pensione di vecchiaia */
	oldAge: {
		age: number;
		minContributionYears: number;
		/** Importo minimo in multipli dell'assegno sociale (solo contributivi puri) */
		minPensionMultiple: number;
		description: string;
	};
	/** Pensione anticipata (basata sugli anni di contributi) */
	early: {
		menYears: number;
		menMonths: number;
		womenYears: number;
		womenMonths: number;
		description: string;
	};
	/** Pensione anticipata contributiva */
	earlyContributive: {
		age: number;
		minContributionYears: number;
		minPensionMultiple: number;
		socialAllowanceMonthly: number;
		description: string;
	};
	/** Vecchiaia contributiva: nessun requisito d'importo, solo contributivi puri */
	oldAgeContributive: {
		age: number;
		minContributionYears: number;
		description: string;
	};
}

/**
 * Aliquota di computo IVS per lavoratori dipendenti (33% dello stipendio
 * lordo, di cui ~9,19% a carico del lavoratore). Fonte unica condivisa con
 * `inps-simulator.ts`: `COMPUTATION_RATES.dipendente` in `inps-core.ts`.
 */
const CONTRIBUTION_RATE = COMPUTATION_RATES.dipendente;

/**
 * Calcola la pensione con il metodo contributivo INPS.
 *
 * Il calcolo:
 * 1. Si calcola il montante contributivo: contributi versati (33% dello stipendio)
 *    accreditati anno per anno, con rivalutazione dell'intero montante ogni anno
 *    al tasso medio del PIL nominale FINO ALLA DECORRENZA, anche negli anni senza
 *    nuovi versamenti (L. 335/1995 art. 1 c. 8-9 — vedi inps-core.ts)
 * 2. Si applica il coefficiente di trasformazione basato sull'età di pensionamento
 * 3. Pensione annuale = montante * coefficiente
 *
 * @param params - Parametri per il calcolo
 * @returns Risultato con pensione mensile, annuale e tasso di sostituzione
 */
export function calculateContributivePension(
	params: ContributivePensionParams
): ContributivePensionResult {
	const {
		currentSalary,
		salaryGrowthRate,
		currentContributionYears,
		currentAge,
		retirementAge,
		inflationRate,
		montanteRevaluationRate = DEFAULT_MONTANTE_REVALUATION,
		contributionEndAge,
		firstContributionYear
	} = params;

	if (currentSalary <= 0 || retirementAge <= currentAge) {
		return {
			monthlyPension: 0,
			annualPension: 0,
			replacementRate: 0,
			totalMontante: 0,
			transformationCoefficient: 0
		};
	}

	// Clamp difensivo: anni di contribuzione fuori range (input senza guard JS)
	// falserebbero il montante (issue #10).
	const safeContribYears = Math.max(0, Math.min(50, currentContributionYears || 0));

	// Modello unico del montante (E1, L. 335/1995 art. 1 c. 8-9, vedi
	// `capitalizeMontante` in inps-core.ts): contributi accreditati anno per anno
	// e rivalutazione dell'INTERO montante ogni anno fino alla decorrenza, anche
	// negli anni senza versamenti (gap FIRE, #37). Convenzione anno in corso:
	// l'anno corrente CONTA come anno di contribuzione allo stipendio attuale
	// (stessa convenzione di inps-simulator.ts). L'asse "anno" e' qui l'eta'.
	// Semplificazione: stipendio passato ricostruito deflazionando quello attuale
	// con il tasso di crescita.
	const contribEndAge = Math.min(contributionEndAge ?? retirementAge, retirementAge);
	const currentYear = new Date().getFullYear();
	const firstYear = firstContributionYear ?? currentYear - safeContribYears;
	let lastSalary = currentSalary;
	const montante = capitalizeMontante({
		startYear: currentAge - safeContribYears,
		retirementYear: retirementAge,
		rate: montanteRevaluationRate,
		contributionForYear: (age) => {
			// Gli anni passati hanno sempre contribuito; dai futuri (incluso l'anno
			// in corso) si versa solo fino all'eta' di fine lavoro/FIRE.
			if (age >= currentAge && age >= contribEndAge) return 0;
			const salaryAtAge =
				age >= currentAge
					? currentSalary * Math.pow(1 + salaryGrowthRate, age - currentAge)
					: currentSalary / Math.pow(1 + salaryGrowthRate, currentAge - age);
			lastSalary = salaryAtAge;
			const year = currentYear + age - currentAge;
			return contributionBase(salaryAtAge, year, firstYear, inflationRate) * CONTRIBUTION_RATE;
		}
	});

	// Coefficiente di trasformazione dell'anno di decorrenza
	const retirementYear = currentYear + Math.floor(retirementAge - currentAge);
	const coefficient = getTransformationCoefficient(
		retirementAge,
		getTransformationTable(retirementYear)
	);

	// Pensione annuale lorda
	const annualPension = montante * coefficient;
	const monthlyPension = annualPension / 13; // 13 mensilità in Italia

	// Tasso di sostituzione rispetto all'ultimo stipendio
	const replacementRate = lastSalary > 0 ? annualPension / lastSalary : 0;

	return {
		monthlyPension: Math.round(monthlyPension * 100) / 100,
		annualPension: Math.round(annualPension * 100) / 100,
		replacementRate: Math.round(replacementRate * 10000) / 10000,
		totalMontante: Math.round(montante * 100) / 100,
		transformationCoefficient: coefficient
	};
}

/**
 * Calcola il gap pensionistico: il costo del periodo tra il pensionamento
 * anticipato FIRE e l'inizio della pensione INPS.
 *
 * @param fireAge - Età di pensionamento FIRE
 * @param pensionAge - Età di accesso alla pensione INPS
 * @param annualExpenses - Spese annuali previste
 * @returns Costo totale del gap (spese * anni di gap)
 */
export function calculatePensionGap(
	fireAge: number,
	pensionAge: number,
	annualExpenses: number
): number {
	const gapYears = Math.max(0, pensionAge - fireAge);
	return annualExpenses * gapYears;
}

/**
 * Mesi di adeguamento dei requisiti pensionistici agli incrementi della
 * speranza di vita, per ANNO DI DECORRENZA. Dopo il blocco fino al 2026, il
 * decreto direttoriale 19/12/2025 (biennio 2027-2028) reintroduce l'adeguamento
 * in modo graduale: +1 mese dal 1/1/2027, +3 mesi dal 1/1/2028.
 * Fonti: INPS (msg./circ. 2026), decreto dir. MEF-MLPS 19/12/2025.
 *
 * @param year - Anno di decorrenza della pensione
 * @returns Mesi aggiuntivi da sommare ai requisiti (0 fino al 2026)
 */
export function lifeExpectancyAdjustmentMonths(year: number): number {
	if (year >= 2028) return 3;
	if (year >= 2027) return 1;
	return 0;
}

/**
 * Restituisce i requisiti pensionistici italiani per un dato anno di decorrenza,
 * applicando l'adeguamento alla speranza di vita (vedi lifeExpectancyAdjustmentMonths).
 * Per il 2025-2026 i requisiti sono quelli base (67 anni; anticipata 42a10m / 41a10m).
 *
 * @param referenceYear - Anno di decorrenza (default 2026 = nessun adeguamento)
 * @returns Oggetto con i tre canali di accesso alla pensione
 */
export function getPensionRequirements(referenceYear: number = 2026): PensionRequirements {
	const adj = lifeExpectancyAdjustmentMonths(referenceYear);

	const oldAgeMonths = 67 * 12 + adj;
	const earlyMenMonths = 42 * 12 + 10 + adj;
	const earlyWomenMonths = 41 * 12 + 10 + adj;
	// Art. 24 c. 11 DL 201/2011: 3,0 volte l'assegno sociale, 3,2 dal 1/1/2030
	const contributiveMultiple = referenceYear >= 2030 ? 3.2 : 3;
	const fmt = (m: number) => {
		const y = Math.floor(m / 12);
		const mm = m % 12;
		return mm > 0 ? `${y} anni e ${mm} mesi` : `${y} anni`;
	};

	return {
		oldAge: {
			age: oldAgeMonths / 12,
			minContributionYears: 20,
			minPensionMultiple: 1,
			description: `Pensione di vecchiaia: ${fmt(oldAgeMonths)} di età con almeno 20 anni di contributi`
		},
		early: {
			menYears: Math.floor(earlyMenMonths / 12),
			menMonths: earlyMenMonths % 12,
			womenYears: Math.floor(earlyWomenMonths / 12),
			womenMonths: earlyWomenMonths % 12,
			description: `Pensione anticipata: ${fmt(earlyMenMonths)} di contributi (uomini) o ${fmt(earlyWomenMonths)} (donne), indipendentemente dall'età`
		},
		earlyContributive: {
			// Anche questo canale segue la speranza di vita (circ. INPS 28/2026):
			// 64a 1m + 20a 1m nel 2027, 64a 3m + 20a 3m dal 2028
			age: 64 + adj / 12,
			minContributionYears: 20 + adj / 12,
			minPensionMultiple: contributiveMultiple,
			socialAllowanceMonthly: SOCIAL_ALLOWANCE_MONTHLY,
			description: `Pensione anticipata contributiva: ${fmt(64 * 12 + adj)} di età, ${fmt(20 * 12 + adj)} di contributi, pensione >= ${contributiveMultiple.toLocaleString('it-IT')} volte l'assegno sociale (${SOCIAL_ALLOWANCE_MONTHLY.toLocaleString('it-IT')} €/mese)`
		},
		oldAgeContributive: {
			age: 71 + adj / 12,
			minContributionYears: 5,
			description: `Vecchiaia contributiva: ${fmt(71 * 12 + adj)} di età con almeno 5 anni di contributi effettivi, senza importo minimo`
		}
	};
}

/** Canale con cui si raggiunge la pensione. */
export type PensionChannel =
	'vecchiaia' | 'anticipata' | 'anticipata-contributiva' | 'vecchiaia-contributiva' | 'nessuno';

/** Etichette per la UI. */
export const PENSION_CHANNEL_LABELS: Record<PensionChannel, string> = {
	vecchiaia: 'Pensione di vecchiaia',
	anticipata: 'Pensione anticipata',
	'anticipata-contributiva': 'Pensione anticipata contributiva',
	'vecchiaia-contributiva': 'Vecchiaia contributiva (5 anni di contributi)',
	nessuno: 'Meno di 5 anni di contributi: nessuna pensione INPS'
};

/** Esito della verifica dei requisiti di accesso. */
export interface PensionAccess {
	/** Prima eta' intera in cui un canale e' aperto (72 se nessuno lo e') */
	age: number;
	channel: PensionChannel;
	/**
	 * Prima eta' in cui eta' e anni bastavano ma l'importo no: spiega perche' la
	 * pensione slitta. Assente se l'importo non e' mai stato il vincolo.
	 */
	blockedByAmount?: { age: number; monthlyPension: number; threshold: number };
}

/**
 * Trova la prima eta' intera di accesso alla pensione INPS verificando, anno per
 * anno, TUTTI i requisiti di ogni canale: eta', anni di contributi maturati a
 * quell'eta' (quindi fermi se si smette di versare) e importo minimo.
 *
 * Fonti: art. 24 c. 6-7 e 10-11 DL 201/2011; circolare INPS 28/2026. Per i
 * contributivi puri: vecchiaia con pensione >= 1 volta l'assegno sociale;
 * anticipata a 64 anni con >= 3,0 volte (3,2 dal 2030); altrimenti vecchiaia a
 * 71 anni con 5 anni di contributi, senza importo minimo (tutte le eta' piu'
 * l'adeguamento alla speranza di vita).
 *
 * Non modellati: soglia ridotta per le madri (2,8/2,6), finestre di 3 mesi, tetto
 * di 5 volte il minimo fino alla vecchiaia, deroghe per lavori gravosi.
 */
export function findEarliestPension(options: {
	birthYear: number;
	gender: 'M' | 'F';
	/** true se il primo contributo e' dal 1996 in poi */
	fullContributive: boolean;
	/** Eta' da cui cercare (es. eta' attuale) */
	fromAge?: number;
	/** Anni di contributi maturati alla data in cui si compie l'eta' */
	contributionYearsAt: (age: number) => number;
	/** Pensione lorda mensile a quell'eta'; se omessa l'importo non e' verificato */
	monthlyPensionAt?: (age: number) => number;
	inflationRate?: number;
}): PensionAccess {
	const {
		birthYear,
		gender,
		fullContributive,
		contributionYearsAt,
		monthlyPensionAt,
		inflationRate = DEFAULT_THRESHOLD_INFLATION
	} = options;
	const from = Math.max(50, Math.ceil(options.fromAge ?? 50));
	const EPS = 1e-9;
	let blockedByAmount: PensionAccess['blockedByAmount'];

	for (let age = from; age <= Math.max(72, from); age++) {
		const year = birthYear + age;
		const req = getPensionRequirements(year);
		const years = contributionYearsAt(age) + EPS;
		const meets = (r: { age: number; minContributionYears: number }) =>
			age + EPS >= r.age && years >= r.minContributionYears;
		const amountOk = (multiple: number) => {
			if (!fullContributive || !monthlyPensionAt) return true;
			const monthlyPension = monthlyPensionAt(age);
			const threshold = multiple * indexToYear(SOCIAL_ALLOWANCE_MONTHLY, year, inflationRate);
			if (monthlyPension >= threshold) return true;
			blockedByAmount ??= { age, monthlyPension, threshold };
			return false;
		};
		const found = (channel: PensionChannel): PensionAccess => ({ age, channel, blockedByAmount });

		const earlyMonths =
			gender === 'M'
				? req.early.menYears * 12 + req.early.menMonths
				: req.early.womenYears * 12 + req.early.womenMonths;
		if (years >= earlyMonths / 12) return found('anticipata');
		if (meets(req.oldAge) && amountOk(req.oldAge.minPensionMultiple)) return found('vecchiaia');
		if (
			fullContributive &&
			meets(req.earlyContributive) &&
			amountOk(req.earlyContributive.minPensionMultiple)
		) {
			return found('anticipata-contributiva');
		}
		if (fullContributive && meets(req.oldAgeContributive)) return found('vecchiaia-contributiva');
	}
	return { age: Math.max(72, from), channel: 'nessuno', blockedByAmount };
}

/**
 * Stima l'accesso alla pensione INPS da anno di nascita, inizio contribuzione e
 * genere, con carriera continua fino alla pensione o a `contributionEndAge`.
 */
export function estimatePensionAccess(
	birthYear: number,
	contributionStartAge: number,
	gender: 'M' | 'F',
	options: {
		/** Eta' di fine lavoro/FIRE: da li' gli anni di contributi non crescono */
		contributionEndAge?: number;
		monthlyPensionAt?: (age: number) => number;
		inflationRate?: number;
	} = {}
): PensionAccess {
	const end = options.contributionEndAge ?? Infinity;
	return findEarliestPension({
		birthYear,
		gender,
		fullContributive: birthYear + contributionStartAge >= FULL_CONTRIBUTIVE_FROM,
		contributionYearsAt: (age) => Math.max(0, Math.min(age, end) - contributionStartAge),
		monthlyPensionAt: options.monthlyPensionAt,
		inflationRate: options.inflationRate
	});
}

/** Come `estimatePensionAccess`, ma restituisce solo l'eta'. */
export function estimatePensionAge(...args: Parameters<typeof estimatePensionAccess>): number {
	return estimatePensionAccess(...args).age;
}
