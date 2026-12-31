/**
 * Test di COERENZA tra i due percorsi di stima della pensione INPS (C4 + E1):
 *
 *  - `pension-italy.ts` -> `calculateContributivePension`
 *      usato da `PensionCalculator.svelte` (Profilo -> Pensione);
 *  - `inps-simulator.ts` -> `simulateINPSPension`
 *      usato da `/pensione` e `INPSSimulator.svelte`.
 *
 * Dopo l'intervento E1 entrambi usano il MODELLO UNICO di capitalizzazione del
 * montante (`capitalizeMontante` in inps-core.ts, L. 335/1995 art. 1 c. 8-9):
 * contributi accreditati anno per anno e rivalutazione dell'INTERO montante
 * ogni anno fino alla decorrenza, anche negli anni senza versamenti (gap di
 * carriera, stop contributi all'eta' FIRE #37). Convenzione anno in corso
 * condivisa: l'anno corrente conta come anno di contribuzione allo stipendio
 * attuale. Con lo stesso input i due percorsi devono quindi COINCIDERE in
 * TUTTI gli scenari, incluso lo stop-FIRE (la divergenza fino a ~28%
 * documentata prima di E1 e' stata eliminata).
 */
import { describe, it, expect } from 'vitest';
import { calculateContributivePension } from './pension-italy';
import { simulateINPSPension, type INPSSimulatorParams } from './inps-simulator';
import {
	COMPUTATION_RATES,
	DEFAULT_MONTANTE_REVALUATION,
	capitalizeMontante,
	contributionBase,
	revalueMontante
} from './inps-core';

const CURRENT_YEAR = new Date().getFullYear();

/** Costruisce input equivalenti e restituisce la pensione mensile LORDA dai due percorsi. */
function bothPaths(o: {
	birthYear: number;
	firstEmploymentYear: number;
	salary: number;
	growthPct: number;
	retirementAge: number;
	contributionEndAge?: number;
}): { pensionItaly: number; inpsSimulator: number } {
	const currentAge = CURRENT_YEAR - o.birthYear;
	const existingYears = CURRENT_YEAR - o.firstEmploymentYear;

	const pi = calculateContributivePension({
		currentSalary: o.salary,
		salaryGrowthRate: o.growthPct / 100,
		currentContributionYears: existingYears,
		currentAge,
		retirementAge: o.retirementAge,
		inflationRate: 0.02,
		montanteRevaluationRate: DEFAULT_MONTANTE_REVALUATION,
		contributionEndAge: o.contributionEndAge
	});

	const params: INPSSimulatorParams = {
		birthYear: o.birthYear,
		gender: 'M',
		firstEmploymentYear: o.firstEmploymentYear,
		currentGrossSalary: o.salary,
		salaryGrowthRate: o.growthPct,
		contractType: 'dipendente',
		partTime: false,
		partTimePercentage: 100,
		existingContributionYears: existingYears,
		existingMontante: 0,
		targetRetirementAge: o.retirementAge,
		contributionEndAge: o.contributionEndAge
	};
	const sim = simulateINPSPension(params);
	const point = sim.pensionAtAge.find((p) => p.age === o.retirementAge);

	return { pensionItaly: pi.monthlyPension, inpsSimulator: point?.monthlyGross ?? 0 };
}

describe('inps-core: primitive condivise (fonte unica)', () => {
	it('aliquote di computo allineate alle fonti (L.335/1995, gestione separata)', () => {
		expect(COMPUTATION_RATES.dipendente).toBe(0.33);
		expect(COMPUTATION_RATES.autonomo).toBe(0.2623);
		expect(COMPUTATION_RATES.parasubordinato).toBe(0.3372);
	});
	it('tasso di rivalutazione montante = 1,5% (media PIL nominale, stima prudenziale)', () => {
		expect(DEFAULT_MONTANTE_REVALUATION).toBe(0.015);
	});
	it('revalueMontante capitalizza al tasso composto e clampa gli anni negativi', () => {
		expect(revalueMontante(1000, 10, 0.015)).toBeCloseTo(1000 * 1.015 ** 10, 6);
		expect(revalueMontante(1000, 0, 0.015)).toBe(1000);
		expect(revalueMontante(1000, -5, 0.015)).toBe(1000); // clamp a 0 anni
	});
});

describe('inps-core: capitalizeMontante (modello unico, L.335/1995 art.1 c.8-9)', () => {
	const r = 0.015;

	it('il contributo dell anno Y si rivaluta per (R-1-Y) anni (contribuzione dell anno esclusa, c.8)', () => {
		// Contributi di 1.000 negli anni 0..9, decorrenza nell'anno 27:
		// forma chiusa Somma( 1000 * (1+r)^(26 - y) ).
		let expected = 0;
		for (let y = 0; y < 10; y++) expected += 1000 * Math.pow(1 + r, 26 - y);
		const got = capitalizeMontante({
			startYear: 0,
			retirementYear: 27,
			rate: r,
			contributionForYear: (y) => (y < 10 ? 1000 : 0)
		});
		expect(got).toBeCloseTo(expected, 6);
	});

	it('il montante si rivaluta ANCHE negli anni senza contributi (gap FIRE)', () => {
		// Stessi contributi, decorrenza 17 anni piu' tardi senza nuovi versamenti:
		// l'intero montante si capitalizza per i 17 anni di gap.
		const at10 = capitalizeMontante({
			startYear: 0,
			retirementYear: 10,
			rate: r,
			contributionForYear: () => 1000
		});
		const at27 = capitalizeMontante({
			startYear: 0,
			retirementYear: 27,
			rate: r,
			contributionForYear: (y) => (y < 10 ? 1000 : 0)
		});
		// NB: at10 non include la rivalutazione dell'anno 9 sul contributo dell'anno 9
		// (esclusa per c.8), ma da li' in poi tutto il montante cresce di (1+r)^17.
		expect(at27).toBeCloseTo(at10 * Math.pow(1 + r, 17), 6);
	});

	it('initialMontante (estratto conto) viene rivalutato da startYear alla decorrenza', () => {
		const got = capitalizeMontante({
			startYear: 0,
			retirementYear: 17,
			rate: r,
			initialMontante: 10000,
			contributionForYear: () => 0
		});
		expect(got).toBeCloseTo(10000 * Math.pow(1 + r, 17), 6);
	});
});

// Con il modello unico i due percorsi devono coincidere al centesimo (stessa
// primitiva, stessa convenzione anno in corso): tolleranza solo di floating point.
function expectCoherent(r: { pensionItaly: number; inpsSimulator: number }) {
	expect(r.pensionItaly).toBeGreaterThan(0);
	expect(r.inpsSimulator).toBeGreaterThan(0);
	expect(r.pensionItaly).toBeCloseTo(r.inpsSimulator, 1);
}

describe('Coerenza pension-italy vs inps-simulator: carriera piena (nessuno stop)', () => {
	it('carriera media (41 anni, stipendio 35k, crescita 1%)', () => {
		const r = bothPaths({
			birthYear: CURRENT_YEAR - 41,
			firstEmploymentYear: CURRENT_YEAR - 16,
			salary: 35000,
			growthPct: 1,
			retirementAge: 67
		});
		expectCoherent(r);
		// Golden E1 (ricalcolato): prima di E1 pension-italy dava 2.617,59 e
		// inps-simulator 2.599,91 (blocco passato rivalutato solo fino ad oggi).
		expect(r.pensionItaly).toBeCloseTo(2925.04, 1);
	});

	it('carriera lunga giovane (31 anni, stipendio 30k, crescita 2%)', () => {
		const r = bothPaths({
			birthYear: CURRENT_YEAR - 31,
			firstEmploymentYear: CURRENT_YEAR - 8,
			salary: 30000,
			growthPct: 2,
			retirementAge: 67
		});
		expectCoherent(r);
		// Golden E1: prima 3.215,76 / 3.159,26.
		expect(r.pensionItaly).toBeCloseTo(3331.03, 1);
	});

	it('reddito alto sopra il massimale (150k): cap applicato nei due percorsi (E4)', () => {
		const r = bothPaths({
			birthYear: CURRENT_YEAR - 46,
			firstEmploymentYear: CURRENT_YEAR - 21,
			salary: 150000,
			growthPct: 1,
			retirementAge: 67
		});
		expectCoherent(r);
		// Golden E1: prima 10.545,39 / 10.487,87.
		// Senza massimale erano 11.927,48 euro/mese. Ora la base di ogni anno e'
		// min(stipendio, massimale indicizzato al 2%): forma chiusa indipendente.
		let montante = 0;
		for (let y = CURRENT_YEAR - 21; y < CURRENT_YEAR + 21; y++) {
			const salary = 150000 * 1.01 ** (y - CURRENT_YEAR);
			const cap = 126209 * 1.02 ** (y - 2027);
			montante = montante * 1.015 + Math.min(salary, cap) * 0.33;
		}
		expect(r.pensionItaly).toBeCloseTo((montante * 0.05514) / 13, 1);
		expect(r.pensionItaly).toBeLessThan(11927.48);
	});
});

describe('Massimale contributivo nel montante (E4, art. 2 c. 18 L. 335/1995)', () => {
	it('si applica solo a chi si e iscritto dal 1996', () => {
		expect(contributionBase(200000, 2027, 1996)).toBe(126209);
		expect(contributionBase(200000, 2027, 1995)).toBe(200000);
		expect(contributionBase(50000, 2027, 2010)).toBe(50000);
	});
	it('e indicizzato ai prezzi', () => {
		expect(contributionBase(1e6, 2037, 2010, 0.02)).toBeCloseTo(126209 * 1.02 ** 10, 4);
	});
});

describe('Accesso alla pensione nel simulatore INPS', () => {
	const base: INPSSimulatorParams = {
		birthYear: CURRENT_YEAR - 40,
		gender: 'M',
		firstEmploymentYear: CURRENT_YEAR - 15,
		currentGrossSalary: 35000,
		salaryGrowthRate: 1,
		contractType: 'dipendente',
		partTime: false,
		partTimePercentage: 100,
		existingContributionYears: 15,
		existingMontante: 0
	};

	it('chi smette presto non esce a 64 anni: gli anni di contributi si fermano', () => {
		// FIRE a 42: 17 anni di contributi, sotto i 20 di vecchiaia e contributiva
		const r = simulateINPSPension({ ...base, contributionEndAge: 42 });
		expect(r.totalContributionYears).toBe(17);
		expect(r.access.channel).toBe('vecchiaia-contributiva');
		expect(r.earliestRetirementAge).toBe(72); // 71 anni e 3 mesi
		expect(r.pensionAtAge.some((p) => p.age === 72)).toBe(true);
	});

	it('20 anni di contributi ma importo sotto soglia: slitta e dice perche', () => {
		const r = simulateINPSPension({ ...base, contributionEndAge: 47 });
		expect(r.access.channel).toBe('vecchiaia');
		expect(r.access.blockedByAmount?.age).toBe(65);
		expect(r.access.blockedByAmount!.monthlyPension).toBeLessThan(
			r.access.blockedByAmount!.threshold
		);
	});

	it('i gap di carriera futuri riducono gli anni maturati', () => {
		const gap = { fromYear: CURRENT_YEAR + 5, toYear: CURRENT_YEAR + 8, reason: 'x' };
		const con = simulateINPSPension({ ...base, careerGaps: [gap] });
		const senza = simulateINPSPension(base);
		expect(con.earliestRetirementAge).toBeGreaterThanOrEqual(senza.earliestRetirementAge);
	});
});

describe('Coerenza nello scenario stop contributi all eta FIRE (#37) — consolidato con E1', () => {
	// Prima di E1 qui c'era una DIVERGENZA documentata fino a ~28%: pension-italy
	// congelava il montante nel gap, inps-simulator lo rivalutava (e per giunta
	// double-contava la rivalutazione dei contributi futuri gia' capitalizzati
	// fino alla decorrenza). Col modello unico i due percorsi coincidono.
	it('stop a 50, pensione a 67 (~17 anni di gap): stessi numeri dai due percorsi', () => {
		const r = bothPaths({
			birthYear: CURRENT_YEAR - 41,
			firstEmploymentYear: CURRENT_YEAR - 16,
			salary: 40000,
			growthPct: 1,
			retirementAge: 67,
			contributionEndAge: 50 // FIRE a 50, ~17 anni di gap fino a 67
		});
		expectCoherent(r);
		// Golden E1 (ricalcolato): prima pension-italy 1.686,78 (montante congelato
		// nel gap) e inps-simulator 2.163,22 (doppia rivalutazione dei contributi
		// futuri). Il modello corretto sta in mezzo.
		expect(r.pensionItaly).toBeCloseTo(2072.73, 1);
	});

	it('lo stop riduce comunque la pensione rispetto alla carriera piena', () => {
		const base = {
			birthYear: CURRENT_YEAR - 41,
			firstEmploymentYear: CURRENT_YEAR - 16,
			salary: 40000,
			growthPct: 1,
			retirementAge: 67
		};
		const full = bothPaths(base);
		const stopped = bothPaths({ ...base, contributionEndAge: 50 });
		expect(stopped.pensionItaly).toBeLessThan(full.pensionItaly);
		expect(stopped.inpsSimulator).toBeLessThan(full.inpsSimulator);
	});
});
