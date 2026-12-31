import { describe, it, expect } from 'vitest';
import { spouseYearlyCashFlow } from './couple';
import { calculateNetPension, calculateNetSalary } from './tax-italy';
import type { Spouse } from '$lib/db/index';

const spouse = {
	birthYear: 1956,
	annualIncome: 30000,
	incomeGrowthRate: 0,
	retirementAge: 65,
	contractType: 'dipendente',
	pensionAge: 67,
	pensionMonthly: 1200,
	pensionFundContribution: 0
} as unknown as Spouse;

describe('Cash flow del coniuge', () => {
	it('la pensione usa la detrazione pensionati, non quella da lavoro', () => {
		const cf = spouseYearlyCashFlow(spouse, 2026, 2026, 0);
		expect(cf.pensionGross).toBe(15600);
		expect(cf.pensionNet).toBe(Math.round(calculateNetPension(15600)));
		expect(cf.pensionNet + cf.pensionIrpef).toBe(cf.pensionGross);
		// Il vecchio calcolo (busta paga da dipendente) sovrastimava il netto
		const old = 15600 - calculateNetSalary(15600).totalTax;
		expect(cf.pensionNet).toBeLessThan(old);
	});

	it('rispetta le addizionali passate dal chiamante', () => {
		const zero = spouseYearlyCashFlow(spouse, 2026, 2026, 0, 0, 0);
		const alte = spouseYearlyCashFlow(spouse, 2026, 2026, 0, 0.03, 0.01);
		expect(zero.pensionNet - alte.pensionNet).toBe(624); // 15.600 * 4%
	});

	it('il 33% fino a 55.000 vale solo nel 2027', () => {
		const lavoro = { ...spouse, birthYear: 1990, annualIncome: 80000 };
		const net = (y: number) => spouseYearlyCashFlow(lavoro, y, y, 0).netSalary;
		expect(net(2027) - net(2028)).toBe(500);
		expect(net(2026)).toBe(net(2028));
	});

	it('lo stipendio prima della pensione resta calcolato come busta paga', () => {
		const cf = spouseYearlyCashFlow({ ...spouse, birthYear: 1980 }, 2026, 2026, 0);
		expect(cf.netSalary).toBe(Math.round(calculateNetSalary(30000).net));
		expect(cf.pensionNet).toBe(0);
	});
});
