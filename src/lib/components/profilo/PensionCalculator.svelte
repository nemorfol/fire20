<script lang="ts">
	import { Card, Heading, Label, Input, Select, Badge, Alert, Toggle } from 'flowbite-svelte';
	import { InfoCircleSolid } from 'flowbite-svelte-icons';
	import PensionAccessNote from '$lib/components/pensione/PensionAccessNote.svelte';
	import CurrencyInput from '$lib/components/shared/CurrencyInput.svelte';
	import PercentInput from '$lib/components/shared/PercentInput.svelte';
	import {
		calculateContributivePension,
		estimatePensionAccess,
		getPensionRequirements,
		PENSION_CHANNEL_LABELS,
		calculatePensionGap,
		type ContributivePensionResult
	} from '$lib/engine/pension-italy';
	import { calculateNetPension } from '$lib/engine/tax-italy';
	import { formatCurrency, formatPercent } from '$lib/utils/format';
	import { t } from '$lib/i18n/store.svelte';

	let {
		birthYear = 1990,
		retirementAge = 50,
		annualExpenses = 20000,
		stopContributionsAtFire = $bindable(true)
	}: {
		birthYear?: number;
		retirementAge?: number;
		annualExpenses?: number;
		/** #37: se true, i contributi INPS si fermano all'età FIRE (retirementAge)
		 *  quando questa precede la pensione. Bindable per persistere nel profilo. */
		stopContributionsAtFire?: boolean;
	} = $props();

	// Input state
	let contributionStartYear = $state(2015);
	let currentSalary = $state(35000);
	let salaryGrowthRate = $state(2.0);
	let gender = $state<'M' | 'F'>('M');
	let contributionYears = $state(10);
	let workerType = $state<'dipendente' | 'autonomo'>('dipendente');

	// Derived calculations
	let currentAge = $derived(new Date().getFullYear() - birthYear);
	let contributionStartAge = $derived(contributionStartYear - birthYear);
	let contributionRate = $derived(workerType === 'dipendente' ? 0.33 : 0.2623);

	// Eta', anni di contributi (fermi al FIRE se richiesto) e importo minimo
	let pensionAccess = $derived(
		estimatePensionAccess(birthYear, contributionStartAge, gender, {
			contributionEndAge: stopContributionsAtFire ? retirementAge : undefined,
			monthlyPensionAt: (age) =>
				computePension(stopContributionsAtFire ? retirementAge : undefined, age).monthlyPension *
				(contributionRate / 0.33)
		})
	);
	let estimatedPensionAge = $derived(pensionAccess.age);
	let requirements = $derived(getPensionRequirements(birthYear + 67));
	// #37: i contributi si fermano all'età FIRE solo se questa precede la pensione.
	let willStopContributions = $derived(
		stopContributionsAtFire && retirementAge < estimatedPensionAge
	);

	function computePension(
		contribEnd: number | undefined,
		pensionAge: number = estimatedPensionAge
	): ContributivePensionResult {
		return calculateContributivePension({
			currentSalary,
			salaryGrowthRate: salaryGrowthRate / 100,
			currentContributionYears: contributionYears,
			currentAge,
			retirementAge: pensionAge,
			firstContributionYear: contributionStartYear,
			inflationRate: 0.02,
			montanteRevaluationRate: 0.015,
			contributionEndAge: contribEnd
		});
	}

	let pensionResult = $derived(computePension(willStopContributions ? retirementAge : undefined));
	// Confronto: pensione se si continuasse a lavorare fino alla pensione (#37)
	let pensionResultNoStop = $derived(computePension(undefined));

	// Adjust montante for self-employed (different contribution rate)
	let adjustedResult = $derived.by((): ContributivePensionResult => {
		if (workerType === 'dipendente') return pensionResult;

		// Recalculate with self-employed contribution rate
		// The engine uses 33%, so we scale the result
		const scale = 0.2623 / 0.33;
		return {
			...pensionResult,
			totalMontante: Math.round(pensionResult.totalMontante * scale * 100) / 100,
			annualPension: Math.round(pensionResult.annualPension * scale * 100) / 100,
			monthlyPension: Math.round(pensionResult.monthlyPension * scale * 100) / 100,
			replacementRate: Math.round(pensionResult.replacementRate * scale * 10000) / 10000
		};
	});

	// Netto stimato: IRPEF con detrazione pensionati + addizionali (tax-italy.ts)
	let netMonthlyPension = $derived(
		Math.round((calculateNetPension(adjustedResult.annualPension) / 13) * 100) / 100
	);

	let earlyRetirementAge = $derived(estimatedPensionAge);
	let oldAgeRetirementAge = $derived(Math.ceil(requirements.oldAge.age));

	// FIRE gap calculation
	let fireGapYears = $derived(Math.max(0, earlyRetirementAge - retirementAge));
	let fireGapCost = $derived(
		calculatePensionGap(retirementAge, earlyRetirementAge, annualExpenses)
	);

	// RITA eligibility: within 5 years of old-age pension (10 if unemployed)
	let ritaEligible = $derived(retirementAge >= oldAgeRetirementAge - 10);

	let genderOptions = $derived([
		{ value: 'M', name: t('pension.male') },
		{ value: 'F', name: t('pension.female') }
	]);

	let workerTypeOptions = $derived([
		{ value: 'dipendente', name: t('pension.employee') },
		{ value: 'autonomo', name: t('pension.selfEmployed') }
	]);
</script>

<div class="space-y-6">
	<Heading tag="h4" class="text-lg">{t('pension.title')}</Heading>

	<!-- Input fields -->
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
		<div>
			<Label for="contributionStartYear" class="mb-2 font-semibold"
				>{t('pension.contributionStartYear')}</Label
			>
			<Input
				id="contributionStartYear"
				type="number"
				bind:value={contributionStartYear}
				min={1970}
				max={2025}
				class="w-full"
			/>
		</div>

		<div>
			<CurrencyInput
				bind:value={currentSalary}
				label={t('pension.currentSalary')}
				id="pensionSalary"
				step={500}
			/>
		</div>

		<div>
			<PercentInput
				bind:value={salaryGrowthRate}
				label={t('pension.salaryGrowth')}
				id="pensionSalaryGrowth"
				min={0}
				max={10}
				step={0.5}
			/>
		</div>

		<div>
			<Label for="pensionGender" class="mb-2 font-semibold">{t('pension.gender')}</Label>
			<Select id="pensionGender" items={genderOptions} bind:value={gender} />
		</div>

		<div>
			<Label for="pensionContribYears" class="mb-2 font-semibold"
				>{t('pension.contributionYears')}</Label
			>
			<Input
				id="pensionContribYears"
				type="number"
				bind:value={contributionYears}
				min={0}
				max={50}
				class="w-full"
			/>
		</div>

		<div>
			<Label for="pensionWorkerType" class="mb-2 font-semibold">{t('pension.workerType')}</Label>
			<Select id="pensionWorkerType" items={workerTypeOptions} bind:value={workerType} />
			{#if workerType === 'autonomo'}
				<p class="mt-1 text-xs text-amber-600 dark:text-amber-400">
					{t('pension.selfEmployedRate')}
				</p>
			{/if}
		</div>
	</div>

	<!-- #37: Stop contributi INPS all'età FIRE -->
	{#if retirementAge < estimatedPensionAge}
		<div class="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
			<Toggle bind:checked={stopContributionsAtFire}>
				<span class="font-medium text-gray-900 dark:text-white">
					Interrompi i contributi INPS all'età FIRE ({retirementAge} anni)
				</span>
			</Toggle>
			<p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
				In un percorso FIRE smetti di lavorare (e di versare) prima della pensione. Con lo stop
				attivo, dopo i {retirementAge} anni il montante si <strong>rivaluta</strong> ma
				<strong>non</strong> ricevi nuovi contributi fino ai {estimatedPensionAge} anni. Disattivalo per
				assumere lavoro continuato fino alla pensione (stima più ottimistica).
			</p>
			{#if willStopContributions && pensionResultNoStop.monthlyPension > 0}
				<div class="mt-3 flex flex-wrap gap-4 text-sm">
					<span class="text-gray-700 dark:text-gray-300">
						Con stop a {retirementAge}:
						<strong class="text-green-600 dark:text-green-400"
							>{formatCurrency(pensionResult.monthlyPension)}/mese</strong
						>
					</span>
					<span class="text-gray-500 dark:text-gray-400">
						Lavoro fino a {estimatedPensionAge}: {formatCurrency(
							pensionResultNoStop.monthlyPension
						)}/mese
						<span class="text-red-500 dark:text-red-400">
							(−{formatCurrency(pensionResultNoStop.monthlyPension - pensionResult.monthlyPension)})
						</span>
					</span>
				</div>
			{/if}
		</div>
	{/if}

	<!-- Results Card -->
	{#if adjustedResult.monthlyPension > 0}
		<Card
			class="max-w-none border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:border-blue-800 dark:from-blue-950/30 dark:to-indigo-950/30"
		>
			<Heading tag="h4" class="mb-4 text-blue-800 dark:text-blue-300"
				>{t('pension.results')}</Heading
			>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<!-- Montante -->
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('pension.montante')}</p>
					<p class="text-xl font-bold text-gray-900 dark:text-white">
						{formatCurrency(adjustedResult.totalMontante)}
					</p>
				</div>

				<!-- Coefficient -->
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('pension.coefficient')}</p>
					<p class="text-xl font-bold text-gray-900 dark:text-white">
						{(adjustedResult.transformationCoefficient * 100).toFixed(3)}%
					</p>
				</div>

				<!-- Replacement Rate -->
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">
						{t('pension.replacementRate')}
					</p>
					<p class="text-xl font-bold text-gray-900 dark:text-white">
						{formatPercent(adjustedResult.replacementRate * 100)}
					</p>
				</div>

				<!-- Gross Monthly -->
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('pension.grossMonthly')}</p>
					<p class="text-2xl font-bold text-green-600 dark:text-green-400">
						{formatCurrency(adjustedResult.monthlyPension)}
					</p>
				</div>

				<!-- Net Monthly -->
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('pension.netMonthly')}</p>
					<p class="text-2xl font-bold text-green-700 dark:text-green-300">
						{formatCurrency(netMonthlyPension)}
					</p>
				</div>

				<!-- Gross Annual -->
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">{t('pension.grossAnnual')}</p>
					<p class="text-xl font-bold text-gray-900 dark:text-white">
						{formatCurrency(adjustedResult.annualPension)}
					</p>
				</div>
			</div>

			<PensionAccessNote access={pensionAccess} />

			<!-- Pension Ages -->
			<div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">
						{t('pension.earlyRetirementAge')}
					</p>
					<p class="text-xl font-bold text-gray-900 dark:text-white">
						{earlyRetirementAge}
						{t('common.years')}
					</p>
					<p class="text-xs text-gray-400">
						{PENSION_CHANNEL_LABELS[pensionAccess.channel]}
					</p>
				</div>

				<div class="rounded-lg bg-white p-4 shadow-sm dark:bg-gray-800">
					<p class="mb-1 text-xs text-gray-500 dark:text-gray-400">
						{t('pension.oldAgeRetirementAge')}
					</p>
					<p class="text-xl font-bold text-gray-900 dark:text-white">
						{oldAgeRetirementAge}
						{t('common.years')}
					</p>
					<p class="text-xs text-gray-400">{requirements.oldAge.description}</p>
				</div>
			</div>

			<!-- FIRE Gap -->
			{#if fireGapYears > 0}
				<div
					class="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30"
				>
					<p class="mb-2 font-semibold text-amber-800 dark:text-amber-300">
						{t('pension.fireGap')}
					</p>
					<div class="flex flex-wrap gap-6">
						<div>
							<p class="text-2xl font-bold text-amber-700 dark:text-amber-400">{fireGapYears}</p>
							<p class="text-xs text-amber-600 dark:text-amber-500">{t('pension.fireGapYears')}</p>
						</div>
						<div>
							<p class="text-2xl font-bold text-amber-700 dark:text-amber-400">
								{formatCurrency(fireGapCost)}
							</p>
							<p class="text-xs text-amber-600 dark:text-amber-500">{t('pension.fireGapCost')}</p>
						</div>
					</div>
				</div>
			{/if}

			<!-- RITA -->
			<div class="mt-4">
				<Alert color="blue">
					<div class="flex items-start gap-2">
						<InfoCircleSolid class="mt-0.5 h-5 w-5 flex-shrink-0" />
						<div>
							<p class="mb-1 font-semibold">{t('pension.rita')}</p>
							<p class="text-sm">{t('pension.ritaInfo')}</p>
							{#if ritaEligible}
								<Badge color="green" class="mt-2">{t('pension.ritaEligible')}</Badge>
							{:else}
								<Badge color="yellow" class="mt-2">{t('pension.ritaNotEligible')}</Badge>
							{/if}
						</div>
					</div>
				</Alert>
			</div>
		</Card>
	{/if}
</div>
