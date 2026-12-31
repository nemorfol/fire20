import { describe, it, expect } from 'vitest';
import {
	assumptionsForYear,
	customizeAssumptions,
	DEFAULT_2026,
	DEFAULT_2027,
	DEFAULT_ASSUMPTIONS,
	getPreset,
	getTransformationCoefficient,
	getTransformationTable,
	SOCIAL_ALLOWANCE_MONTHLY,
	TRANSFORMATION_COEFFICIENTS_2025_2026,
	TRANSFORMATION_COEFFICIENTS_2027_2028
} from './assumptions';
import { calculateIRPEF } from './tax-italy';

describe('Coefficienti di trasformazione 2027-2028 (DD 16/10/2026)', () => {
	// Divisori della tabella allegata al decreto, eta' 57-71
	const divisori = [
		24.08, 23.507, 22.929, 22.345, 21.756, 21.163, 20.565, 19.963, 19.357, 18.747, 18.136, 17.523,
		16.908, 16.29, 15.669
	];

	it('ogni coefficiente coincide col reciproco del divisore ufficiale', () => {
		expect(TRANSFORMATION_COEFFICIENTS_2027_2028).toHaveLength(15);
		TRANSFORMATION_COEFFICIENTS_2027_2028.forEach(([age, c], i) => {
			expect(age).toBe(57 + i);
			expect(c).toBeCloseTo(Math.round(1e5 / divisori[i]) / 1e5, 10);
			expect(c).toBeLessThan(TRANSFORMATION_COEFFICIENTS_2025_2026[i][1]);
		});
	});

	it('la tabella dipende dall anno di decorrenza', () => {
		expect(getTransformationCoefficient(67, getTransformationTable(2026))).toBe(0.05608);
		expect(getTransformationCoefficient(67, getTransformationTable(2027))).toBe(0.05514);
		expect(getTransformationCoefficient(67, getTransformationTable(2050))).toBe(0.05514);
		expect(getTransformationCoefficient(67)).toBe(0.05514);
	});

	it('assegno sociale 2027 = 546,24 + 3,2%', () => {
		expect(SOCIAL_ALLOWANCE_MONTHLY).toBeCloseTo(546.24 * 1.032, 2);
	});
});

// Coefficienti di trasformazione 2025-2026 (DM 20/11/2024). Valori verificati
// con doppio cross-check (fonte secondaria + reciproco del divisore di
// speranza di vita). Questi golden test impediscono regressioni sui numeri
// previdenziali sensibili.
describe('Coefficienti di trasformazione 2025-2026 (DM 20/11/2024)', () => {
	it("valori ufficiali alle eta' chiave", () => {
		expect(getTransformationCoefficient(57, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			0.04204,
			5
		);
		expect(getTransformationCoefficient(65, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			0.0525,
			5
		);
		expect(getTransformationCoefficient(67, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			0.05608,
			5
		);
		expect(getTransformationCoefficient(71, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			0.0651,
			5
		);
	});

	it('reciproco coerente col divisore di speranza di vita', () => {
		// 1/17,831 ~ 5,608% a 67; 1/15,360 ~ 6,510% a 71
		expect(1 / getTransformationCoefficient(67, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			17.831,
			1
		);
		expect(1 / getTransformationCoefficient(71, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			15.36,
			1
		);
	});

	it('clamp sotto 57 e sopra 71', () => {
		expect(getTransformationCoefficient(50, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBe(
			getTransformationCoefficient(57, TRANSFORMATION_COEFFICIENTS_2025_2026)
		);
		expect(getTransformationCoefficient(80, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBe(
			getTransformationCoefficient(71, TRANSFORMATION_COEFFICIENTS_2025_2026)
		);
	});

	it("interpolazione lineare tra eta' intere", () => {
		// 66,5 = (5,423% + 5,608%) / 2 = 5,5155%
		expect(getTransformationCoefficient(66.5, TRANSFORMATION_COEFFICIENTS_2025_2026)).toBeCloseTo(
			(0.05423 + 0.05608) / 2,
			6
		);
	});

	it("monotono crescente con l'eta'", () => {
		for (let i = 1; i < TRANSFORMATION_COEFFICIENTS_2025_2026.length; i++) {
			expect(TRANSFORMATION_COEFFICIENTS_2025_2026[i][1]).toBeGreaterThan(
				TRANSFORMATION_COEFFICIENTS_2025_2026[i - 1][1]
			);
		}
	});
});

describe('Massimale contributivo e aliquote 2026', () => {
	it('massimale 2026 = 122.295 (INPS circ. 6/2026)', () => {
		expect(DEFAULT_2026.inps.massimale).toBe(122295);
	});

	it('capital gain 26% / 12,5% titoli di stato; bollo/IVAFE 0,2%', () => {
		expect(DEFAULT_2026.capital.stocksAndEtf).toBe(0.26);
		expect(DEFAULT_2026.capital.governmentBonds).toBe(0.125);
		expect(DEFAULT_2026.capital.stampDuty).toBe(0.002);
		expect(DEFAULT_2026.capital.ivafe).toBe(0.002);
	});
});

// IRPEF 2026: la Legge di Bilancio 2026 ha ridotto la SECONDA aliquota da 35%
// a 33% (23/33/43, soglie 28k/50k). Verificato su fonti fiscali 2026.
// Questo test blinda il valore: se qualcuno lo "corregge" a 35 pensando sia un
// refuso, il test fallisce e costringe a riverificare la fonte.
describe('IRPEF 2026 = 23 / 33 / 43 (taglio 2a aliquota 35->33)', () => {
	it('seconda aliquota effettiva sul tratto 28k-50k = 33%', () => {
		const t40 = calculateIRPEF(40000).tax; // 6440 + 12000*0.33 = 10400
		const t28 = calculateIRPEF(28000).tax; // 6440
		expect((t40 - t28) / (40000 - 28000)).toBeCloseTo(0.33, 6);
	});

	it('40.000 -> 10.400 con le aliquote 2026', () => {
		// 28000*0.23 + 12000*0.33 = 6440 + 3960 = 10400
		expect(calculateIRPEF(40000).tax).toBeCloseTo(10400, 2);
	});
});

// L. 242/2026 art. 1 c. 29: 33% fino a 55.000 SOLO per l'anno d'imposta 2027.
// Se gli scaglioni temporanei finissero in irpefBrackets, le proiezioni dal
// 2028 in poi sarebbero sbagliate.
describe('IRPEF 2027: estensione temporanea del 33% a 55.000', () => {
	const tax = (income: number, year: number) =>
		calculateIRPEF(income, assumptionsForYear(DEFAULT_2027, year)).tax;

	it('vale solo nel 2027, con risparmio massimo di 500 euro', () => {
		expect(tax(55000, 2027)).toBeCloseTo(15350, 2); // 6.440 + 27.000 * 33%
		expect(tax(55000, 2028)).toBeCloseTo(15850, 2);
		expect(tax(55000, 2026)).toBeCloseTo(15850, 2);
		expect(tax(100000, 2028) - tax(100000, 2027)).toBeCloseTo(500, 2);
		expect(tax(50000, 2027)).toBe(tax(50000, 2028));
	});

	it('il default e il 2027 e i profili senza preset lo usano', () => {
		expect(DEFAULT_ASSUMPTIONS).toBe(DEFAULT_2027);
		expect(getPreset(undefined)).toBe(DEFAULT_2027);
		expect(getPreset('default-2026')).toBe(DEFAULT_2026);
	});

	it('scaglioni personalizzati valgono per tutti gli anni', () => {
		const custom = customizeAssumptions(DEFAULT_2027, {
			irpefBrackets: [{ from: 0, to: Number.POSITIVE_INFINITY, rate: 0.2 }]
		});
		expect(assumptionsForYear(custom, 2027).irpefBrackets[0].rate).toBe(0.2);
		const soloInps = customizeAssumptions(DEFAULT_2027, { inps: { massimale: 1 } });
		expect(assumptionsForYear(soloInps, 2027).irpefBrackets[1].to).toBe(55000);
	});

	it('massimale e prima fascia 2027 (circ. INPS 134/2026)', () => {
		expect(DEFAULT_2027.inps.massimale).toBe(126209);
		expect(DEFAULT_2027.inps.primaFascia).toBe(58023.58);
	});
});
