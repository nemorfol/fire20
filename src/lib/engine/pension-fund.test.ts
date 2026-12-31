import { describe, it, expect } from 'vitest';
import { calculateRiscattoLaurea, optimizeContributions } from './pension-fund';
import { calculateRiscattoLaureaCost, simulateINPSPension } from './inps-simulator';
import { calculateNetPension, calculatePensionerRelief } from './tax-italy';
import { getTransformationCoefficient } from './assumptions';

describe('Detrazione e netto pensione (art. 13 co. 3 TUIR)', () => {
	it('segue le soglie di legge', () => {
		expect(calculatePensionerRelief(8500)).toBe(1955);
		expect(calculatePensionerRelief(20000)).toBeCloseTo(1214.87, 2);
		expect(calculatePensionerRelief(28000)).toBe(750); // 700 + 50 (co. 3-bis)
		expect(calculatePensionerRelief(39000)).toBe(350);
		expect(calculatePensionerRelief(50000)).toBe(0);
	});

	it('no-tax area: 8.500 lordi restano netti, senza addizionali', () => {
		expect(calculateNetPension(8500)).toBe(8500);
		expect(calculateNetPension(0)).toBe(0);
	});

	it('20.000 lordi: 4.600 - 1.214,87 di IRPEF e 486 di addizionali', () => {
		expect(calculateNetPension(20000)).toBeCloseTo(16128.87, 2);
	});
});

describe('Riscatto laurea', () => {
	const base = {
		yearsToRedeem: 4,
		annualSalary: 40000,
		currentAge: 35,
		currentContributionYears: 10,
		retirementAge: 67,
		expectedMonthlyPension: 1500
	};

	it('costo agevolato 2026, uguale nei due percorsi della UI', () => {
		const r = calculateRiscattoLaurea({ ...base, type: 'agevolato' });
		expect(r.totalCost).toBe(24827); // 18.808 * 33% * 4
		expect(calculateRiscattoLaureaCost(4)).toBe(r.totalCost);
	});

	it("il beneficio agevolato dipende dall'onere, non dallo stipendio", () => {
		const a = calculateRiscattoLaurea({ ...base, type: 'agevolato' });
		const b = calculateRiscattoLaurea({ ...base, annualSalary: 80000, type: 'agevolato' });
		expect(a.additionalMonthlyPension).toBe(b.additionalMonthlyPension);
		expect(a.additionalMonthlyPension).toBe(
			Math.round((24826.56 * getTransformationCoefficient(67)) / 13)
		);
	});

	it('il risparmio segue lo scaglione, non il 50%', () => {
		const r = calculateRiscattoLaurea({ ...base, type: 'agevolato' });
		expect(r.taxDeduction).toBe(Math.round(24826.56 * 0.33));
		expect(r.netCost).toBe(Math.round(24826.56 * 0.67));
	});

	it("nel simulatore INPS il montante cresce esattamente dell'onere", () => {
		const params = {
			birthYear: new Date().getFullYear() - 40,
			gender: 'M' as const,
			firstEmploymentYear: new Date().getFullYear() - 15,
			currentGrossSalary: 40000,
			salaryGrowthRate: 0,
			contractType: 'dipendente' as const,
			partTime: false,
			partTimePercentage: 100,
			existingContributionYears: 15,
			existingMontante: 0
		};
		const cost = calculateRiscattoLaureaCost(3);
		const senza = simulateINPSPension(params).pensionAtAge.find((p) => p.age === 67)!;
		const con = simulateINPSPension({
			...params,
			riscattoLaurea: { years: 3, cost }
		}).pensionAtAge.find((p) => p.age === 67)!;
		expect(con.monthlyGross - senza.monthlyGross).toBeCloseTo(
			(cost * getTransformationCoefficient(67)) / 13,
			1
		);
	});
});

describe('Ottimizzatore contributi', () => {
	const base = {
		annualSalary: 40000,
		currentContribution: 2000,
		employerContribution: 1000,
		tfrToFund: true,
		firstEmploymentYear: 2000, // nessuna extradeducibilita'
		fundJoinYear: 2012,
		currentYear: 2026,
		avgFirst5Contributions: 2000,
		currentAge: 35,
		retirementAge: 67,
		expectedReturnRate: 0.04
	};

	it('il TFR non cambia deduzione ne contributo ottimale, ma alza il montante', () => {
		const con = optimizeContributions(base);
		const senza = optimizeContributions({ ...base, tfrToFund: false });
		expect(con.irpefSaved).toBe(990); // (2.000 + 1.000) * 33%
		expect(con.irpefSaved).toBe(senza.irpefSaved);
		expect(con.optimalContribution).toBe(4300);
		expect(senza.optimalContribution).toBe(4300);
		expect(con.projectedMontante).toBeGreaterThan(senza.projectedMontante);
	});

	it('scaglione valutato al netto INPS: RAL 30.000 resta al 23%', () => {
		expect(optimizeContributions({ ...base, annualSalary: 30000 }).irpefSaved).toBe(690);
	});

	it('un solo livello ottimale, pari al contributo consigliato, senza doppioni', () => {
		for (const employerContribution of [0, 1000]) {
			const r = optimizeContributions({ ...base, employerContribution });
			const best = r.levels.filter((l) => l.isOptimal);
			expect(best).toHaveLength(1);
			expect(best[0].annualContribution).toBe(r.optimalContribution);
			const amounts = r.levels.map((l) => l.annualContribution);
			expect(new Set(amounts).size).toBe(amounts.length);
		}
	});
});
