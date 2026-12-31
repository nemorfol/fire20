<script lang="ts">
	import {
		Card,
		Label,
		Select,
		Input,
		Button,
		Radio,
		Helper,
		Tooltip,
		Badge,
		Spinner,
		Toggle
	} from 'flowbite-svelte';
	import { InfoCircleSolid, PlaySolid } from 'flowbite-svelte-icons';
	import { untrack } from 'svelte';
	import type { MonteCarloParams, AssetClassConfig } from '$lib/engine/monte-carlo';
	import { goldStats } from '$lib/data/gold';
	import { currentCAPE } from '$lib/data/cape';
	import {
		correlationMatrix as fullCorrMatrix,
		assetLabels,
		type AssetClass
	} from '$lib/data/correlations';

	let {
		onRun,
		running = false,
		progress = 0,
		elapsedTime = 0,
		profileLoaded = false,
		seriesLabel = 'Serie storica di riferimento',
		seriesDescription = '',
		defaults = {}
	}: {
		onRun: (params: Partial<MonteCarloParams>) => void;
		running?: boolean;
		progress?: number;
		elapsedTime?: number;
		profileLoaded?: boolean;
		seriesLabel?: string;
		seriesDescription?: string;
		/** Valori iniziali ereditati dal profilo (issue #5). */
		defaults?: {
			initialPortfolio?: number;
			annualContribution?: number;
			annualExpenses?: number;
			yearsToFire?: number;
			yearsInRetirement?: number;
			currentAge?: number;
			pensionAnnual?: number;
			pensionStartAge?: number;
			otherIncomeAnnual?: number;
			otherIncomeEndAge?: number;
		};
	} = $props();

	// Snapshot non-reattivo dei default: il render e' gated finche' il profilo non
	// e' caricato, quindi inizializziamo lo stato una sola volta da qui (issue #5).
	const d = untrack(() => defaults);

	// Configuration state
	let iterations = $state(10000);
	let simulationMode = $state<'parametric' | 'historical' | 'block-bootstrap'>('historical');
	let yearsToSimulate = $state(d.yearsInRetirement ?? 30);
	let yearsToFire = $state(d.yearsToFire ?? 10);

	// Parametric params
	let stockReturn = $state(7.0);
	let stockStdDev = $state(16.0);
	let bondReturn = $state(3.5);
	let bondStdDev = $state(7.0);
	let useCorrelation = $state(true);

	// Portfolio params
	let stockAllocation = $state(70);
	let bondAllocation = $state(30);
	let initialPortfolio = $state(d.initialPortfolio ?? 200000);
	let annualContribution = $state(d.annualContribution ?? 20000);
	let annualExpenses = $state(d.annualExpenses ?? 30000);
	let withdrawalRate = $state(4.0);
	let inflationRate = $state(2.0);

	// Strategia di prelievo in pensione (fissa o variabile)
	type Strategy = MonteCarloParams['withdrawalStrategy'];
	let withdrawalStrategy = $state<Strategy>('fixed');
	let targetBequest = $state(0);
	let capeRatio = $state(currentCAPE);
	let plannedRealReturn = $state(3.0);
	// Reddito livellato (VPW / die-with-X): la rata considera anche il valore
	// attuale di pensione e altri redditi futuri (approccio ciclo di vita).
	let levelIncomeWithPension = $state(true);
	// Capital gain: 'realization' = alla vendita, sulla quota di plusvalenza
	// (ETF ad accumulazione); 'accrual' = ogni anno sui rendimenti (prudente).
	let capitalGainsTaxMode = $state<'realization' | 'accrual'>('realization');
	/** Plusvalenza latente oggi, in % del valore del portafoglio */
	let latentGainPct = $state(0);
	/** Spesa minima accettabile, in % delle spese annue (strategie variabili) */
	let minSpendingPct = $state(80);
	const levelApplies = $derived(withdrawalStrategy === 'vpw' || withdrawalStrategy === 'amortized');

	const strategyOptions: { value: Strategy; name: string; description: string }[] = [
		{
			value: 'fixed',
			name: 'Spesa reale fissa (senza guardrail)',
			description:
				"Prelevi ogni anno l'importo delle spese annue in pensione (es. 24.000 €), rivalutato con l'inflazione realizzata: potere d'acquisto costante, nessun taglio. Il tasso di prelievo qui non conta. Spesa stabile, ma il portafoglio puo' esaurirsi."
		},
		{
			value: 'guyton-klinger',
			name: 'Guyton-Klinger (guardrail)',
			description:
				"Parte da portafoglio al FIRE x tasso di prelievo e lo rivaluta con l'inflazione; taglia del 10% se il tasso corrente supera il 120% di quello iniziale, aumenta del 10% sotto l'80%."
		},
		{
			value: 'vpw',
			name: "VPW (percentuale per eta')",
			description:
				"Prelevi una percentuale del portafoglio CORRENTE che cresce con l'eta' (dal 3,3% a 40 anni al 25% a 95). Non si esaurisce mai, ma la spesa segue i mercati."
		},
		{
			value: 'cape-based',
			name: 'CAPE-based',
			description:
				'Prelevi portafoglio corrente x (2% + 0,5 / CAPE). Nel Monte Carlo il CAPE resta fisso al valore indicato: equivale a una percentuale costante del portafoglio corrente.'
		},
		{
			value: 'amortized',
			name: 'Die-with-X (ammortamento)',
			description:
				"Ogni anno ricalcola la rata che consuma il portafoglio fino a lasciare l'importo scelto alla fine dell'orizzonte simulato, a un rendimento reale di pianificazione."
		}
	];
	const strategyDescription = $derived(
		strategyOptions.find((o) => o.value === withdrawalStrategy)?.description ?? ''
	);

	// Redditi in pensione (opzionali): pensione INPS + altri redditi riducono il
	// prelievo netto dal portafoglio nella fase di decumulo. 0 = non considerati.
	let currentAge = $state(d.currentAge ?? 40);
	let pensionAnnual = $state(d.pensionAnnual ?? 0);
	let pensionStartAge = $state(d.pensionStartAge ?? 67);
	let otherIncomeAnnual = $state(d.otherIncomeAnnual ?? 0);
	let otherIncomeEndAge = $state(d.otherIncomeEndAge ?? 90);

	// Multi-asset advanced mode
	let advancedMode = $state(false);
	let goldEnabled = $state(false);
	let cashEnabled = $state(false);
	let realEstateEnabled = $state(false);

	// Multi-asset allocations (%)
	let goldAllocation = $state(10);
	let cashAllocation = $state(5);
	let realEstateAllocation = $state(10);

	// Multi-asset parametric defaults
	let goldReturn = $state(6.0);
	let goldStdDevParam = $state(15.0);
	let cashReturn = $state(2.0);
	let cashStdDevParam = $state(1.0);
	let realEstateReturn = $state(7.0);
	let realEstateStdDevParam = $state(12.0);

	const iterationOptions = [
		{ value: 1000, name: '1.000 (veloce)' },
		{ value: 5000, name: '5.000 (bilanciato)' },
		{ value: 10000, name: '10.000 (raccomandato)' },
		{ value: 50000, name: '50.000 (preciso)' },
		{ value: 100000, name: '100.000 (molto preciso)' }
	];

	/** Mappa dai nomi interni alle chiavi della matrice di correlazione */
	const assetKeyMap: Record<string, AssetClass> = {
		stocks: 'usStocks',
		bonds: 'bonds',
		gold: 'gold',
		cash: 'cash',
		realEstate: 'realEstate'
	};

	/** Calcola le asset class attive in modalità avanzata */
	let activeAssetKeys = $derived.by(() => {
		const keys: string[] = ['stocks', 'bonds'];
		if (goldEnabled) keys.push('gold');
		if (cashEnabled) keys.push('cash');
		if (realEstateEnabled) keys.push('realEstate');
		return keys;
	});

	/** Etichette italiane per le asset class nel pannello */
	const localLabels: Record<string, string> = {
		stocks: 'Azioni',
		bonds: 'Obbligazioni',
		gold: 'Oro',
		cash: 'Liquidità',
		realEstate: 'Immobiliare'
	};

	/** Somma totale delle allocazioni in modalità avanzata */
	let totalAllocation = $derived.by(() => {
		if (!advancedMode) return stockAllocation + bondAllocation;
		let total = stockAllocation + bondAllocation;
		if (goldEnabled) total += goldAllocation;
		if (cashEnabled) total += cashAllocation;
		if (realEstateEnabled) total += realEstateAllocation;
		return total;
	});

	let allocationValid = $derived(Math.abs(totalAllocation - 100) < 0.01);

	/** Costruisci la sotto-matrice di correlazione per gli asset attivi */
	function buildCorrelationMatrix(keys: string[]): number[][] {
		return keys.map((rowKey) =>
			keys.map((colKey) => {
				const r = assetKeyMap[rowKey];
				const c = assetKeyMap[colKey];
				return fullCorrMatrix[r][c];
			})
		);
	}

	function handleRun() {
		if (advancedMode) {
			// Multi-asset mode
			const assetClasses: AssetClassConfig[] = [];

			// Stocks
			assetClasses.push({
				name: 'stocks',
				allocation: stockAllocation / 100,
				expectedReturn: stockReturn / 100,
				stdDev: stockStdDev / 100
			});

			// Bonds
			assetClasses.push({
				name: 'bonds',
				allocation: bondAllocation / 100,
				expectedReturn: bondReturn / 100,
				stdDev: bondStdDev / 100
			});

			if (goldEnabled) {
				assetClasses.push({
					name: 'gold',
					allocation: goldAllocation / 100,
					expectedReturn: goldReturn / 100,
					stdDev: goldStdDevParam / 100
				});
			}

			if (cashEnabled) {
				assetClasses.push({
					name: 'cash',
					allocation: cashAllocation / 100,
					expectedReturn: cashReturn / 100,
					stdDev: cashStdDevParam / 100
				});
			}

			if (realEstateEnabled) {
				assetClasses.push({
					name: 'realEstate',
					allocation: realEstateAllocation / 100,
					expectedReturn: realEstateReturn / 100,
					stdDev: realEstateStdDevParam / 100
				});
			}

			const corrMatrix = buildCorrelationMatrix(assetClasses.map((a) => a.name));

			const params: Partial<MonteCarloParams> = {
				iterations,
				simulationMode,
				yearsToFire,
				yearsInRetirement: yearsToSimulate,
				// Legacy fields for backwards compat
				stockAllocation: stockAllocation / 100,
				bondAllocation: bondAllocation / 100,
				initialPortfolio,
				annualContribution,
				annualExpenses,
				withdrawalRate: withdrawalRate / 100,
				inflationRate: inflationRate / 100,
				withdrawalStrategy,
				// Orizzonte della simulazione = eta' finale per VPW/ammortamento
				lifeExpectancy: currentAge + yearsToFire + yearsToSimulate,
				capeRatio,
				targetBequest,
				plannedRealReturn: plannedRealReturn / 100,
				levelIncomeWithPension: levelApplies && levelIncomeWithPension,
				minAcceptableSpending:
					withdrawalStrategy !== 'fixed'
						? (annualExpenses * Math.min(100, Math.max(0, minSpendingPct || 0))) / 100
						: 0,
				capitalGainsTaxMode,
				initialCostBasis:
					initialPortfolio * (1 - Math.min(100, Math.max(0, latentGainPct || 0)) / 100),
				currentAge,
				annualPension: pensionAnnual,
				pensionAge: pensionStartAge,
				otherIncome: otherIncomeAnnual,
				otherIncomeEndAge,
				// Multi-asset fields
				assetClasses,
				correlationMatrix: corrMatrix,
				useCorrelation
			};

			if (simulationMode === 'parametric') {
				params.expectedStockReturn = stockReturn / 100;
				params.stockStdDev = stockStdDev / 100;
				params.expectedBondReturn = bondReturn / 100;
				params.bondStdDev = bondStdDev / 100;
			}

			onRun(params);
		} else {
			// Legacy 2-asset mode
			const params: Partial<MonteCarloParams> = {
				iterations,
				simulationMode,
				yearsToFire,
				yearsInRetirement: yearsToSimulate,
				stockAllocation: stockAllocation / 100,
				bondAllocation: bondAllocation / 100,
				initialPortfolio,
				annualContribution,
				annualExpenses,
				withdrawalRate: withdrawalRate / 100,
				inflationRate: inflationRate / 100,
				withdrawalStrategy,
				// Orizzonte della simulazione = eta' finale per VPW/ammortamento
				lifeExpectancy: currentAge + yearsToFire + yearsToSimulate,
				capeRatio,
				targetBequest,
				plannedRealReturn: plannedRealReturn / 100,
				levelIncomeWithPension: levelApplies && levelIncomeWithPension,
				minAcceptableSpending:
					withdrawalStrategy !== 'fixed'
						? (annualExpenses * Math.min(100, Math.max(0, minSpendingPct || 0))) / 100
						: 0,
				capitalGainsTaxMode,
				initialCostBasis:
					initialPortfolio * (1 - Math.min(100, Math.max(0, latentGainPct || 0)) / 100),
				currentAge,
				annualPension: pensionAnnual,
				pensionAge: pensionStartAge,
				otherIncome: otherIncomeAnnual,
				otherIncomeEndAge
			};

			if (simulationMode === 'parametric') {
				params.expectedStockReturn = stockReturn / 100;
				params.stockStdDev = stockStdDev / 100;
				params.expectedBondReturn = bondReturn / 100;
				params.bondStdDev = bondStdDev / 100;
				params.useCorrelation = useCorrelation;
			}

			onRun(params);
		}
	}

	let formattedElapsed = $derived.by(() => {
		const secs = Math.floor(elapsedTime / 1000);
		const ms = elapsedTime % 1000;
		if (secs > 0) return `${secs},${Math.floor(ms / 100)}s`;
		return `${ms}ms`;
	});
</script>

<Card class="max-w-none">
	<h3 class="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
		Configurazione Simulazione
	</h3>

	<div class="space-y-5">
		<!-- Portfolio Parameters -->
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			<div>
				<Label for="initial-portfolio" class="mb-2">Portafoglio iniziale (&euro;)</Label>
				<Input
					id="initial-portfolio"
					type="number"
					bind:value={initialPortfolio}
					min={0}
					step={10000}
				/>
			</div>
			<div>
				<Label for="annual-contribution" class="mb-2">Contributo annuale (&euro;)</Label>
				<Input
					id="annual-contribution"
					type="number"
					bind:value={annualContribution}
					min={0}
					step={1000}
				/>
			</div>
			<div>
				<Label for="annual-expenses" class="mb-2">Spese annuali in pensione (&euro;)</Label>
				<Input id="annual-expenses" type="number" bind:value={annualExpenses} min={0} step={1000} />
			</div>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			<div>
				<Label for="stock-alloc" class="mb-2">Allocazione azioni (%)</Label>
				<Input
					id="stock-alloc"
					type="number"
					bind:value={stockAllocation}
					min={0}
					max={100}
					step={5}
				/>
			</div>
			<div>
				<Label for="bond-alloc" class="mb-2">Allocazione obbligazioni (%)</Label>
				<Input
					id="bond-alloc"
					type="number"
					bind:value={bondAllocation}
					min={0}
					max={100}
					step={5}
				/>
			</div>
			<div>
				<Label for="withdrawal-rate" class="mb-2">Tasso di prelievo (%)</Label>
				<Input
					id="withdrawal-rate"
					type="number"
					bind:value={withdrawalRate}
					min={1}
					max={10}
					step={0.5}
				/>
			</div>
			<div>
				<Label for="inflation-rate" class="mb-2">Inflazione (%)</Label>
				<Input
					id="inflation-rate"
					type="number"
					bind:value={inflationRate}
					min={0}
					max={10}
					step={0.5}
				/>
			</div>
		</div>

		<!-- Strategia di prelievo in pensione (fissa o variabile) -->
		<div
			class="space-y-3 rounded-lg border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-800 dark:bg-indigo-900/20"
		>
			<div>
				<Label for="withdrawal-strategy" class="mb-2">Strategia di prelievo in pensione</Label>
				<Select id="withdrawal-strategy" items={strategyOptions} bind:value={withdrawalStrategy} />
				<p class="mt-2 text-xs text-indigo-800 dark:text-indigo-300">{strategyDescription}</p>
			</div>
			{#if withdrawalStrategy === 'guyton-klinger'}
				<p class="text-xs text-indigo-800 dark:text-indigo-300">
					Il prelievo iniziale usa il <strong>tasso di prelievo</strong> impostato sopra ({withdrawalRate}%),
					non le spese annue: le spese restano il riferimento per l'indicatore «anni sotto le spese
					obiettivo».
				</p>
			{/if}
			{#if withdrawalStrategy === 'cape-based'}
				<div class="max-w-xs">
					<Label for="cape-ratio" class="mb-2">CAPE (fisso nella simulazione)</Label>
					<Input id="cape-ratio" type="number" bind:value={capeRatio} min={5} max={60} step={0.5} />
					<Helper class="mt-1 text-xs">Default: CAPE S&amp;P 500 attuale ({currentCAPE}).</Helper>
				</div>
			{/if}
			{#if withdrawalStrategy !== 'fixed'}
				<div class="max-w-md">
					<Label for="min-spending" class="mb-2"
						>Spesa minima accettabile (% delle spese annue)</Label
					>
					<Input
						id="min-spending"
						type="number"
						bind:value={minSpendingPct}
						min={0}
						max={100}
						step={5}
					/>
					<Helper class="mt-1 text-xs"
						>Con le strategie variabili il portafoglio quasi non si esaurisce (VPW e CAPE-based
						prelevano una percentuale del capitale: successo 100% per costruzione). La misura utile
						e' la quota di simulazioni in cui la spesa reale non scende mai sotto questa soglia ({Math.round(
							(annualExpenses * (minSpendingPct || 0)) / 100
						).toLocaleString('it-IT')} &euro;).</Helper
					>
				</div>
			{/if}
			{#if levelApplies}
				<label class="flex items-start gap-2 text-sm text-indigo-900 dark:text-indigo-200">
					<input
						type="checkbox"
						bind:checked={levelIncomeWithPension}
						class="mt-0.5 rounded border-gray-300"
					/>
					<span
						><strong>Reddito livellato con la pensione</strong>: la rata si calcola su portafoglio +
						valore attuale di pensione INPS, fondo pensione e altri redditi futuri. Prima della
						pensione prelevi di piu', dopo di meno: il reddito totale resta circa costante.</span
					>
				</label>
			{/if}
			{#if withdrawalStrategy === 'vpw' && levelIncomeWithPension}
				<div class="max-w-xs">
					<Label for="planned-real-return-vpw" class="mb-2"
						>Rendimento reale per scontare i redditi futuri (%)</Label
					>
					<Input
						id="planned-real-return-vpw"
						type="number"
						bind:value={plannedRealReturn}
						min={-2}
						max={8}
						step={0.5}
					/>
				</div>
			{/if}
			{#if withdrawalStrategy === 'amortized'}
				<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<div>
						<Label for="target-bequest" class="mb-2"
							>Da lasciare a fine orizzonte (&euro; di oggi)</Label
						>
						<Input
							id="target-bequest"
							type="number"
							bind:value={targetBequest}
							min={0}
							step={10000}
						/>
					</div>
					<div>
						<Label for="planned-real-return" class="mb-2"
							>Rendimento reale di pianificazione (%)</Label
						>
						<Input
							id="planned-real-return"
							type="number"
							bind:value={plannedRealReturn}
							min={-2}
							max={8}
							step={0.5}
						/>
					</div>
				</div>
			{/if}
		</div>

		<!-- Tassazione del capital gain nel Monte Carlo -->
		<div
			class="grid grid-cols-1 gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 sm:grid-cols-2 dark:border-amber-800 dark:bg-amber-900/20"
		>
			<div>
				<Label for="cg-mode" class="mb-2">Capital gain</Label>
				<Select
					id="cg-mode"
					items={[
						{ value: 'realization', name: 'Alla vendita, sulla plusvalenza (ETF ad accumulo)' },
						{ value: 'accrual', name: 'Ogni anno sui rendimenti (prudente)' }
					]}
					bind:value={capitalGainsTaxMode}
				/>
				<p class="mt-2 text-xs text-amber-800 dark:text-amber-300">
					{#if capitalGainsTaxMode === 'realization'}
						Paghi l'aliquota solo sulla parte di guadagno di cio' che vendi per coprire le spese: il
						resto continua a rendere (differimento d'imposta).
					{:else}
						Tassa ogni anno i rendimenti positivi come se fossero realizzati: sottostima il
						risultato di chi detiene ETF ad accumulazione.
					{/if}
				</p>
			</div>
			{#if capitalGainsTaxMode === 'realization'}
				<div>
					<Label for="latent-gain" class="mb-2">Plusvalenza latente oggi (% del portafoglio)</Label>
					<Input
						id="latent-gain"
						type="number"
						bind:value={latentGainPct}
						min={0}
						max={100}
						step={5}
					/>
					<Helper class="mt-1 text-xs"
						>Quota del valore attuale che e' guadagno non ancora tassato (0 = appena investito).</Helper
					>
				</div>
			{/if}
		</div>

		<!-- Redditi in pensione (opzionali): riducono il prelievo netto dal portafoglio -->
		<div
			class="space-y-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/20"
		>
			<div class="flex items-center gap-2">
				<p class="text-sm font-medium text-emerald-800 dark:text-emerald-300">
					Redditi in pensione (opzionale)
				</p>
				<span id="tip-redditi-pensione">
					<InfoCircleSolid class="h-4 w-4 cursor-help text-gray-400" />
				</span>
				<Tooltip triggeredBy="#tip-redditi-pensione" class="max-w-xs">
					Pensione INPS e altri redditi (affitti, dividendi) riducono il prelievo dal portafoglio
					durante la pensione. Lascia a 0 per ignorarli (il portafoglio coprir&agrave; da solo tutte
					le spese).
				</Tooltip>
			</div>
			<div class="grid grid-cols-2 gap-3 lg:grid-cols-3">
				<div>
					<Label for="current-age" class="mb-1 text-xs">Et&agrave; attuale</Label>
					<Input
						id="current-age"
						type="number"
						bind:value={currentAge}
						min={18}
						max={90}
						size="sm"
					/>
				</div>
				<div>
					<Label for="pension-annual" class="mb-1 text-xs">Pensione INPS annua (&euro;)</Label>
					<Input
						id="pension-annual"
						type="number"
						bind:value={pensionAnnual}
						min={0}
						step={1000}
						size="sm"
					/>
				</div>
				<div>
					<Label for="pension-age" class="mb-1 text-xs">Et&agrave; pensione INPS</Label>
					<Input
						id="pension-age"
						type="number"
						bind:value={pensionStartAge}
						min={50}
						max={90}
						size="sm"
					/>
				</div>
				<div>
					<Label for="other-income" class="mb-1 text-xs">Altri redditi annui (&euro;)</Label>
					<Input
						id="other-income"
						type="number"
						bind:value={otherIncomeAnnual}
						min={0}
						step={1000}
						size="sm"
					/>
				</div>
				<div>
					<Label for="other-income-end" class="mb-1 text-xs">Fino a et&agrave;</Label>
					<Input
						id="other-income-end"
						type="number"
						bind:value={otherIncomeEndAge}
						min={18}
						max={110}
						size="sm"
					/>
				</div>
			</div>
		</div>

		<!-- Multi-asset advanced toggle -->
		<div class="flex items-center gap-3">
			<Toggle bind:checked={advancedMode} size="small">
				Modalit&agrave; avanzata (multi-asset)
			</Toggle>
			<span id="tip-advanced">
				<InfoCircleSolid class="h-4 w-4 cursor-help text-gray-400" />
			</span>
			<Tooltip triggeredBy="#tip-advanced" class="max-w-xs">
				Abilita la simulazione con pi&ugrave; di 2 asset class (oro, liquidit&agrave;, immobiliare)
				con matrice di correlazione completa NxN.
			</Tooltip>
		</div>

		{#if advancedMode}
			<div
				class="space-y-4 rounded-lg border border-purple-200 bg-purple-50 p-4 dark:border-purple-800 dark:bg-purple-900/20"
			>
				<p class="text-sm font-medium text-purple-800 dark:text-purple-300">
					Asset class aggiuntive
				</p>

				<!-- Asset toggles + allocations -->
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
					<div class="space-y-2">
						<Toggle bind:checked={goldEnabled} size="small">Oro</Toggle>
						{#if goldEnabled}
							<div>
								<Label for="gold-alloc" class="mb-1 text-xs">Allocazione (%)</Label>
								<Input
									id="gold-alloc"
									type="number"
									bind:value={goldAllocation}
									min={0}
									max={100}
									step={5}
									size="sm"
								/>
							</div>
						{/if}
					</div>
					<div class="space-y-2">
						<Toggle bind:checked={cashEnabled} size="small">Liquidit&agrave;</Toggle>
						{#if cashEnabled}
							<div>
								<Label for="cash-alloc" class="mb-1 text-xs">Allocazione (%)</Label>
								<Input
									id="cash-alloc"
									type="number"
									bind:value={cashAllocation}
									min={0}
									max={100}
									step={5}
									size="sm"
								/>
							</div>
						{/if}
					</div>
					<div class="space-y-2">
						<Toggle bind:checked={realEstateEnabled} size="small">Immobiliare</Toggle>
						{#if realEstateEnabled}
							<div>
								<Label for="re-alloc" class="mb-1 text-xs">Allocazione (%)</Label>
								<Input
									id="re-alloc"
									type="number"
									bind:value={realEstateAllocation}
									min={0}
									max={100}
									step={5}
									size="sm"
								/>
							</div>
						{/if}
					</div>
				</div>

				<!-- Allocation total -->
				<div class="flex items-center gap-2">
					<span
						class={[
							'text-sm font-medium',
							{ 'text-green-700': allocationValid, 'text-red-600': !allocationValid }
						]}
					>
						Totale allocazione: {totalAllocation}%
					</span>
					{#if !allocationValid}
						<Badge color="red">Deve essere 100%</Badge>
					{/if}
				</div>

				<!-- Parametric params for extra assets -->
				{#if simulationMode === 'parametric'}
					<div class="space-y-3">
						<p class="text-xs font-medium text-purple-700 dark:text-purple-400">
							Parametri distribuzione asset aggiuntivi
						</p>
						<div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
							{#if goldEnabled}
								<div>
									<Label for="gold-ret" class="mb-1 text-xs">Rendimento oro (%)</Label>
									<Input id="gold-ret" type="number" bind:value={goldReturn} step={0.5} size="sm" />
								</div>
								<div>
									<Label for="gold-std" class="mb-1 text-xs">Volatilit&agrave; oro (%)</Label>
									<Input
										id="gold-std"
										type="number"
										bind:value={goldStdDevParam}
										step={0.5}
										size="sm"
									/>
								</div>
							{/if}
							{#if cashEnabled}
								<div>
									<Label for="cash-ret" class="mb-1 text-xs">Rendimento liquidit&agrave; (%)</Label>
									<Input id="cash-ret" type="number" bind:value={cashReturn} step={0.5} size="sm" />
								</div>
								<div>
									<Label for="cash-std" class="mb-1 text-xs"
										>Volatilit&agrave; liquidit&agrave; (%)</Label
									>
									<Input
										id="cash-std"
										type="number"
										bind:value={cashStdDevParam}
										step={0.5}
										size="sm"
									/>
								</div>
							{/if}
							{#if realEstateEnabled}
								<div>
									<Label for="re-ret" class="mb-1 text-xs">Rendimento immobiliare (%)</Label>
									<Input
										id="re-ret"
										type="number"
										bind:value={realEstateReturn}
										step={0.5}
										size="sm"
									/>
								</div>
								<div>
									<Label for="re-std" class="mb-1 text-xs">Volatilit&agrave; immobiliare (%)</Label>
									<Input
										id="re-std"
										type="number"
										bind:value={realEstateStdDevParam}
										step={0.5}
										size="sm"
									/>
								</div>
							{/if}
						</div>
					</div>
				{/if}

				<!-- Correlation matrix (read-only) -->
				{#if activeAssetKeys.length > 2}
					<div class="space-y-2">
						<p class="text-xs font-medium text-purple-700 dark:text-purple-400">
							Matrice di correlazione (dati storici 1970-2024)
						</p>
						<div class="overflow-x-auto">
							<table class="border-collapse text-xs">
								<thead>
									<tr>
										<th class="p-1.5 text-left"></th>
										{#each activeAssetKeys as key}
											<th class="p-1.5 text-center font-medium text-purple-800 dark:text-purple-300"
												>{localLabels[key]}</th
											>
										{/each}
									</tr>
								</thead>
								<tbody>
									{#each activeAssetKeys as rowKey}
										<tr>
											<td class="p-1.5 font-medium text-purple-800 dark:text-purple-300"
												>{localLabels[rowKey]}</td
											>
											{#each activeAssetKeys as colKey}
												{const val = $derived(
													fullCorrMatrix[assetKeyMap[rowKey]][assetKeyMap[colKey]]
												)}
												<td
													class={[
														'p-1.5 text-center tabular-nums',
														{
															'font-bold': rowKey === colKey,
															'text-green-700': val > 0.3 && rowKey !== colKey,
															'text-red-600': val < -0.05,
															'text-gray-600': val >= -0.05 && val <= 0.3 && rowKey !== colKey
														}
													]}
												>
													{val.toFixed(3)}
												</td>
											{/each}
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{/if}
			</div>
		{/if}

		<hr class="border-gray-200 dark:border-gray-700" />

		<!-- Simulation Parameters -->
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
			<div>
				<Label for="iterations" class="mb-2">Numero di iterazioni</Label>
				<Select id="iterations" bind:value={iterations} items={iterationOptions} />
			</div>
			<div>
				<Label for="years-to-fire" class="mb-2">Anni di accumulazione</Label>
				<Input id="years-to-fire" type="number" bind:value={yearsToFire} min={0} max={50} />
			</div>
			<div>
				<Label for="years-retire" class="mb-2">Anni in pensione</Label>
				<Input id="years-retire" type="number" bind:value={yearsToSimulate} min={5} max={60} />
			</div>
		</div>

		<!-- Simulation Mode -->
		<div>
			<Label class="mb-3 block text-sm font-medium">Modalit&agrave; di simulazione</Label>
			<div class="flex flex-wrap gap-4">
				<div class="flex items-center gap-2">
					<Radio name="sim-mode" value="parametric" bind:group={simulationMode}>Parametrica</Radio>
					<span id="tip-parametric">
						<InfoCircleSolid class="h-4 w-4 cursor-help text-gray-400" />
					</span>
					<Tooltip triggeredBy="#tip-parametric" class="max-w-xs">
						Genera rendimenti casuali da distribuzioni statistiche (log-normale per azioni, normale
						per obbligazioni). Permette di specificare rendimento medio e volatilit&agrave;.
					</Tooltip>
				</div>
				<div class="flex items-center gap-2">
					<Radio name="sim-mode" value="historical" bind:group={simulationMode}>
						Bootstrap Storico
					</Radio>
					<span id="tip-historical">
						<InfoCircleSolid class="h-4 w-4 cursor-help text-gray-400" />
					</span>
					<Tooltip triggeredBy="#tip-historical" class="max-w-xs">
						Campiona casualmente dai rendimenti storici reali (S&P 500 e Treasury Bond dal 1928).
						Cattura la distribuzione reale dei rendimenti.
					</Tooltip>
				</div>
				<div class="flex items-center gap-2">
					<Radio name="sim-mode" value="block-bootstrap" bind:group={simulationMode}>
						Block Bootstrap
					</Radio>
					<span id="tip-block">
						<InfoCircleSolid class="h-4 w-4 cursor-help text-gray-400" />
					</span>
					<Tooltip triggeredBy="#tip-block" class="max-w-xs">
						Campiona blocchi consecutivi di 5 anni dai dati storici, preservando le autocorrelazioni
						temporali e i cicli di mercato.
					</Tooltip>
				</div>
			</div>
		</div>

		<!-- Parametric mode inputs -->
		{#if simulationMode === 'parametric'}
			<div
				class="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20"
			>
				<p class="mb-3 text-sm font-medium text-blue-800 dark:text-blue-300">
					Parametri distribuzione
				</p>
				<div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
					<div>
						<Label for="stock-ret" class="mb-1 text-xs">Rendimento azioni (%)</Label>
						<Input id="stock-ret" type="number" bind:value={stockReturn} step={0.5} size="sm" />
					</div>
					<div>
						<Label for="stock-std" class="mb-1 text-xs">Volatilit&agrave; azioni (%)</Label>
						<Input id="stock-std" type="number" bind:value={stockStdDev} step={0.5} size="sm" />
					</div>
					<div>
						<Label for="bond-ret" class="mb-1 text-xs">Rendimento bond (%)</Label>
						<Input id="bond-ret" type="number" bind:value={bondReturn} step={0.5} size="sm" />
					</div>
					<div>
						<Label for="bond-std" class="mb-1 text-xs">Volatilit&agrave; bond (%)</Label>
						<Input id="bond-std" type="number" bind:value={bondStdDev} step={0.5} size="sm" />
					</div>
				</div>
				<div class="mt-3 flex items-center gap-2">
					<Toggle bind:checked={useCorrelation} size="small">Rendimenti correlati</Toggle>
					<span id="tip-correlation">
						<InfoCircleSolid class="h-4 w-4 cursor-help text-gray-400" />
					</span>
					<Tooltip triggeredBy="#tip-correlation" class="max-w-xs">
						Usa la decomposizione di Cholesky per generare rendimenti azionari e obbligazionari
						correlati (correlazione storica ~0.189). Disattivando questa opzione i rendimenti
						vengono generati in modo indipendente, sottostimando il rischio reale del portafoglio.
					</Tooltip>
				</div>
			</div>
		{:else}
			<div
				class="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-900/20"
			>
				<p class="mb-2 text-sm font-medium text-emerald-800 dark:text-emerald-300">
					Dati storici utilizzati
				</p>
				<div
					class="grid grid-cols-1 gap-3 text-sm text-emerald-700 sm:grid-cols-2 dark:text-emerald-400"
				>
					<div>
						<span class="font-medium">{seriesLabel}</span>
						{seriesDescription}
					</div>
					<div>
						<span class="font-medium">Modalita':</span>
						{simulationMode === 'historical' ? 'bootstrap storico' : 'block bootstrap'}
					</div>
					{#if advancedMode && goldEnabled}
						<div>
							<span class="font-medium">Oro (1971-2025):</span>
							media {goldStats.mean}%, dev.std {goldStats.stdDev}%
						</div>
					{/if}
				</div>
				{#if simulationMode === 'block-bootstrap'}
					<p class="mt-2 text-xs text-emerald-600 dark:text-emerald-500">
						Blocchi di 5 anni consecutivi per preservare le autocorrelazioni.
					</p>
				{/if}
			</div>
		{/if}

		<hr class="border-gray-200 dark:border-gray-700" />

		{#if !allocationValid}
			<Helper class="mb-2 text-red-600 dark:text-red-400">
				Totale allocazione: {totalAllocation}% — deve essere 100% per avviare la simulazione.
			</Helper>
		{/if}

		<!-- Run Button + Progress -->
		<div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
			<Button
				color="primary"
				size="lg"
				class="px-8"
				disabled={running || !allocationValid}
				onclick={handleRun}
			>
				{#if running}
					<Spinner size="4" class="me-2" />
					Simulazione in corso...
				{:else}
					<PlaySolid class="me-2 h-4 w-4" />
					Avvia Simulazione
				{/if}
			</Button>

			{#if running}
				<div class="w-full flex-1 sm:w-auto">
					<div class="mb-1 flex items-center justify-between">
						<span class="text-primary-700 dark:text-primary-400 text-sm font-medium">
							Progresso: {Math.round(progress)}%
						</span>
						<span class="text-xs text-gray-500 dark:text-gray-400">
							{formattedElapsed}
						</span>
					</div>
					<div class="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
						<div
							class="from-primary-500 to-primary-600 h-full rounded-full bg-gradient-to-r transition-all duration-300 ease-out"
							style="width: {progress}%"
						></div>
					</div>
				</div>
			{/if}
		</div>

		{#if !running && iterations >= 50000}
			<Helper class="text-yellow-600 dark:text-yellow-400">
				Con {iterations.toLocaleString('it-IT')} iterazioni la simulazione potrebbe richiedere qualche
				secondo.
			</Helper>
		{/if}
	</div>
</Card>
