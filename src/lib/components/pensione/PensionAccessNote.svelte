<script lang="ts">
	/**
	 * Avviso sull'accesso alla pensione INPS: spiega quando la decorrenza slitta
	 * per importo insufficiente o pochi anni di contributi (tipico del FIRE).
	 */
	import { Alert } from 'flowbite-svelte';
	import type { PensionAccess } from '$lib/engine/pension-italy';
	import { formatCurrency } from '$lib/utils/format';

	let { access, targetAge }: { access: PensionAccess; targetAge?: number } = $props();

	let beforeAccess = $derived(targetAge !== undefined && targetAge < access.age);
	let visible = $derived(
		beforeAccess ||
			access.blockedByAmount !== undefined ||
			access.channel === 'vecchiaia-contributiva' ||
			access.channel === 'nessuno'
	);
</script>

{#if visible}
	<Alert color="yellow" class="mt-4">
		{#if access.channel === 'nessuno'}
			<p>
				Con meno di 5 anni di contributi non si matura una pensione INPS: gli importi mostrati sono
				solo teorici.
			</p>
		{:else}
			{#if beforeAccess}
				<p>
					A <strong>{targetAge} anni</strong> i requisiti non risultano raggiunti: la prima età
					utile stimata è <strong>{access.age} anni</strong>.
				</p>
			{/if}
			{#if access.blockedByAmount}
				<p>
					A {access.blockedByAmount.age} anni la pensione stimata ({formatCurrency(
						access.blockedByAmount.monthlyPension
					)}/mese lordi) è sotto l'importo minimo di legge, circa {formatCurrency(
						access.blockedByAmount.threshold
					)}/mese in euro di quell'anno: l'uscita slitta a {access.age} anni.
				</p>
			{/if}
			{#if access.channel === 'vecchiaia-contributiva'}
				<p>
					Mancano i 20 anni di contributi o l'importo minimo per la vecchiaia ordinaria: resta la
					pensione a 71 anni e 3 mesi con almeno 5 anni di contributi.
				</p>
			{/if}
		{/if}
	</Alert>
{/if}
