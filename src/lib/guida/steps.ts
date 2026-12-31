export interface GuideStep {
	id: string;
	number: number;
	title: string;
	category: string;
	icon: string;
	summary: string;
	content: string;
	appLink?: string;
	appLinkLabel?: string;
}

export const categories = [
	'Fondamenti',
	'Calcoli e Simulazioni',
	'Fiscalità Italiana',
	'Strategie Avanzate',
	'Preparazione Finale'
] as const;

export type GuideCategory = (typeof categories)[number];

export const guideSteps: GuideStep[] = [
	// ============================================================
	// CATEGORY: Fondamenti (Steps 1-4)
	// ============================================================
	{
		id: 'cos-e-fire',
		number: 1,
		title: "Cos'è il FIRE",
		category: 'Fondamenti',
		icon: '🔥',
		summary:
			'Introduzione al movimento FIRE: Financial Independence, Retire Early. Scopri la filosofia, la storia e le diverse varianti.',
		content: `
<h3>Il Movimento FIRE: Libertà Finanziaria</h3>
<p>FIRE è l'acronimo di <strong>Financial Independence, Retire Early</strong> (Indipendenza Finanziaria, Pensionamento Anticipato). Non si tratta semplicemente di smettere di lavorare il prima possibile, ma di raggiungere un livello di patrimonio tale da rendere il lavoro una <strong>scelta</strong>, non un obbligo.</p>

<p>Il concetto è semplice: se accumuli un patrimonio sufficiente a generare rendimenti passivi che coprono le tue spese annuali, sei finanziariamente indipendente. Non devi più scambiare il tuo tempo per denaro, a meno che tu non lo voglia.</p>

<h3>Una Breve Storia</h3>
<p>Il movimento FIRE ha le sue radici nel libro <strong>"Your Money or Your Life"</strong> di Vicki Robin e Joe Dominguez (1992), che per primo ha posto la domanda: "Quanta della tua vita stai scambiando per comprare cose di cui non hai bisogno?". Il concetto è stato poi formalizzato dalla comunità finanziaria americana, in particolare attraverso blog come Mr. Money Mustache, che nel 2011 ha dimostrato come sia possibile andare in pensione a 30 anni con un reddito normale.</p>

<p>In Italia il movimento è cresciuto significativamente dal 2018, con comunità su Reddit (r/ItaliaPersonalFinance), blog dedicati e una crescente consapevolezza finanziaria tra i millennial italiani.</p>

<h3>Le Varianti del FIRE</h3>
<p>Non esiste un solo modo di essere FIRE. Ecco le principali varianti:</p>

<ul>
<li><strong>LeanFIRE</strong> — Vivere con un budget molto contenuto, tipicamente sotto i 20.000€ annui per persona in Italia. Richiede un patrimonio più basso (circa 500.000-600.000€) ma uno stile di vita frugale e spesso la vita in zone a basso costo.</li>
<li><strong>FatFIRE</strong> — Mantenere uno stile di vita confortevole o lussuoso, con spese annue di 40.000-80.000€ o più. Richiede patrimoni di 1-2 milioni di euro, ma permette viaggi, ristoranti e hobbies senza preoccupazioni.</li>
<li><strong>BaristaFIRE</strong> — Raggiungere un patrimonio che copre gran parte delle spese, integrando con un lavoro part-time o a bassa intensità. In Italia potrebbe significare fare il freelance per 10.000-15.000€ l'anno mentre il portafoglio copre il resto.</li>
<li><strong>CoastFIRE</strong> — Aver accumulato abbastanza da giovani che, grazie all'interesse composto, il patrimonio crescerà da solo fino all'età pensionabile tradizionale. Non servono più risparmi aggiuntivi, solo coprire le spese correnti.</li>
</ul>

<p><strong>Ora le puoi quantificare:</strong> nel <em>Calcolatore FIRE</em> la sezione <strong>Varianti FIRE</strong> calcola Lean / FIRE / Barista / Chubby / Fat sui tuoi numeri (stesso tasso di prelievo; le soglie sono ipotesi modificabili), così vedi a colpo d'occhio quanto capitale serve per ciascuna.</p>

<div class="example">
<strong>Esempio pratico:</strong> Marco, 35 anni, sviluppatore software a Milano, guadagna 45.000€ netti l'anno. Spende 24.000€ l'anno (2.000€/mese). Il suo FIRE number con la regola del 4% è 600.000€. Con un tasso di risparmio del 47% e rendimenti del 7% annuo lordo, potrebbe raggiungere il FIRE in circa 14 anni, a 49 anni. Se optasse per un LeanFIRE a 18.000€/anno, il target scende a 450.000€ e il tempo a circa 11 anni.
</div>

<h3>La Filosofia Dietro il FIRE</h3>
<p>Il FIRE non è solo matematica. È un cambio di mentalità profondo:</p>
<ul>
<li><strong>Tempo vs Denaro</strong> — Ogni acquisto ha un costo in ore di vita lavorativa. Quel cappuccino da 1,50€ al bar ogni mattina sono 547€ l'anno, che investiti per 20 anni al 7% diventano oltre 22.000€.</li>
<li><strong>Consumismo consapevole</strong> — Non si tratta di privazione, ma di spendere in modo intenzionale su ciò che davvero ti rende felice.</li>
<li><strong>Sicurezza vs libertà</strong> — Un fondo di emergenza e un patrimonio crescente riducono l'ansia e aumentano il potere negoziale con il datore di lavoro.</li>
<li><strong>Il lavoro come scelta</strong> — Molti che raggiungono il FIRE continuano a lavorare, ma su progetti che amano, senza la pressione dello stipendio.</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Non ossessionarti con la data esatta del FIRE. Il percorso stesso migliora la tua vita: meno debiti, più risparmi, più consapevolezza. Anche raggiungere il 50% del tuo FIRE number ti cambia la vita, perché saprai di avere anni di autonomia finanziaria.
</div>

<h3>Il FIRE in Italia: Sfide e Opportunità</h3>
<p>L'Italia presenta sfide specifiche per chi aspira al FIRE:</p>
<ul>
<li><strong>Stipendi più bassi</strong> della media europea (RAL media ~30.000€)</li>
<li><strong>Pressione fiscale elevata</strong> (aliquote marginali IRPEF fino al 43%)</li>
<li><strong>Tassazione sugli investimenti</strong> al 26% (ma solo 12,5% sui titoli di Stato)</li>
<li><strong>Sistema pensionistico generoso</strong> ma con età pensionabile crescente</li>
</ul>
<p>Ma ci sono anche vantaggi:</p>
<ul>
<li><strong>Costo della vita</strong> più basso rispetto a Nord Europa e USA, specialmente fuori dalle grandi città</li>
<li><strong>Sanità pubblica</strong> che riduce enormemente i costi sanitari rispetto agli USA</li>
<li><strong>Fondi pensione</strong> con vantaggi fiscali eccezionali (deducibilità fino a 5.300€)</li>
<li><strong>Qualità della vita</strong> — clima, cibo, cultura — che rende il LeanFIRE molto più piacevole</li>
</ul>

<div class="warning">
<strong>Attenzione:</strong> Il FIRE non è per tutti. Richiede disciplina, pazienza e la capacità di andare controcorrente rispetto alla cultura del consumo. Prima di iniziare, assicurati di avere un fondo di emergenza di almeno 3-6 mesi di spese e nessun debito ad alto interesse (carte di credito revolving, prestiti al consumo).
</div>
`
	},

	{
		id: 'profilo-finanziario',
		number: 2,
		title: 'Il Tuo Profilo Finanziario',
		category: 'Fondamenti',
		icon: '👤',
		summary:
			'Come valutare la tua situazione finanziaria attuale: redditi, spese, patrimonio netto e obiettivi.',
		appLink: '/profilo/',
		appLinkLabel: 'Vai al Profilo Finanziario',
		content: `
<h3>Fotografa la Tua Situazione Attuale</h3>
<p>Prima di pianificare il percorso verso il FIRE, devi sapere esattamente dove ti trovi. Questo significa costruire una fotografia completa e onesta della tua situazione finanziaria. Non barare con te stesso: sottostimare le spese o sovrastimare i risparmi è il modo più sicuro per fallire.</p>

<h3>Calcola il Tuo Reddito Netto</h3>
<p>Il primo passo è conoscere il tuo <strong>reddito netto mensile e annuo</strong>. In Italia, con il sistema di buste paga complesso, molti non sanno esattamente quanto guadagnano.</p>

<ul>
<li><strong>Stipendio netto mensile</strong> — Quello che arriva sul conto, inclusa la media delle mensilità aggiuntive (13ª e 14ª se prevista dal CCNL)</li>
<li><strong>Reddito annuo netto</strong> = stipendio netto × 12 + tredicesima netta + eventuale quattordicesima + bonus variabili medi</li>
<li><strong>Altri redditi</strong> — Affitti, freelancing, dividendi, interessi</li>
</ul>

<div class="example">
<strong>Esempio:</strong> RAL 35.000€ → stipendio netto circa 1.850€/mese × 12 = 22.200€, più tredicesima netta ~1.700€ = circa <strong>23.900€ netti annui</strong>. Se hai anche un affitto da 400€/mese netti (cedolare secca 21%), aggiungi 4.800€ per un totale di 28.700€.
</div>

<h3>Traccia le Tue Spese Reali</h3>
<p>La maggior parte delle persone sottostima le proprie spese del 20-30%. Per avere dati reali:</p>

<ul>
<li><strong>Analizza gli estratti conto</strong> degli ultimi 12 mesi (non solo gli ultimi 3, per catturare spese annuali come assicurazioni, vacanze, regali di Natale)</li>
<li><strong>Categorizza tutto</strong>: abitazione, alimentari, trasporti, salute, svago, abbigliamento, altro</li>
<li><strong>Separa spese fisse e variabili</strong></li>
</ul>

<p>Le categorie tipiche per un italiano:</p>
<ul>
<li><strong>Abitazione</strong> (affitto/mutuo, condominio, utenze, IMU): 600-1.500€/mese</li>
<li><strong>Alimentari e casa</strong>: 300-500€/mese per persona</li>
<li><strong>Trasporti</strong> (auto, benzina, assicurazione, bollo, manutenzione, o abbonamento TPL): 200-400€/mese</li>
<li><strong>Salute</strong> (visite private, farmaci, dentista): 50-150€/mese</li>
<li><strong>Svago e viaggi</strong>: 100-400€/mese</li>
<li><strong>Abbigliamento</strong>: 50-100€/mese</li>
<li><strong>Abbonamenti</strong> (telefono, internet, streaming, palestra): 80-150€/mese</li>
<li><strong>Altro</strong> (regali, imprevisti, varie): 100-200€/mese</li>
</ul>

<h3>Calcola il Tuo Patrimonio Netto</h3>
<p>Il patrimonio netto è la differenza tra ciò che possiedi e ciò che devi:</p>

<p><strong>Patrimonio Netto = Attività - Passività</strong></p>

<p><strong>Attività:</strong></p>
<ul>
<li>Conti correnti e depositi</li>
<li>Investimenti (ETF, azioni, obbligazioni, fondi)</li>
<li>Fondo pensione complementare</li>
<li>TFR maturato</li>
<li>Immobili (valore di mercato realistico)</li>
<li>Buoni postali, BTP, certificati di deposito</li>
<li>Crypto (se presenti)</li>
</ul>

<p><strong>Passività:</strong></p>
<ul>
<li>Mutuo residuo</li>
<li>Prestiti personali</li>
<li>Finanziamenti auto</li>
<li>Debiti con carte di credito</li>
</ul>

<div class="example">
<strong>Esempio:</strong> Laura, 32 anni, impiegata a Roma.<br>
Attività: Conto corrente 8.000€ + ETF 45.000€ + Fondo pensione 12.000€ + TFR 18.000€ = <strong>83.000€</strong><br>
Passività: Nessun debito.<br>
Patrimonio netto: <strong>83.000€</strong><br>
Con spese annue di 22.000€ e FIRE number di 550.000€, è al <strong>15%</strong> del percorso.
</div>

<h3>Definisci i Tuoi Obiettivi FIRE</h3>
<p>Rispondi a queste domande fondamentali:</p>
<ul>
<li>Quali spese avrai in pensione? (Probabilmente meno: niente pendolarismo, meno pranzi fuori, ma forse più viaggi e hobbies)</li>
<li>Dove vivrai? (Il costo della vita varia enormemente: Milano vs un paese della Calabria)</li>
<li>Avrai figli? Quanti? (Un figlio costa 100.000-170.000€ dalla nascita ai 18 anni in Italia)</li>
<li>Vuoi lasciare un'eredità o spendere tutto? (Cambia radicalmente i calcoli)</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Compila il profilo finanziario nell'app con dati reali, non arrotondati. La differenza tra spendere 1.800€ e 2.200€ al mese sembra piccola, ma sul FIRE number è la differenza tra 540.000€ e 660.000€ — servono anni di risparmio in più. Aggiorna il profilo almeno una volta all'anno.
</div>

<div class="warning">
<strong>Attenzione:</strong> Non includere la prima casa nel calcolo del patrimonio investibile per il FIRE, a meno che tu non abbia intenzione di venderla. La casa in cui vivi non genera reddito e non puoi "mangiare i muri".
</div>

<h3>Eventi di vita parametrici</h3>
<p>La tab <strong>Eventi di vita</strong> nel profilo ti permette di aggiungere eventi discreti che alterano il piano FIRE in specifici anni:</p>
<ul>
<li><strong>Bonus:</strong> entrata una-tantum (es. premio aziendale, TFR liquidato al cambio lavoro, vendita auto usata)</li>
<li><strong>Spesa una-tantum:</strong> matrimonio, acquisto auto nuova, ristrutturazione, viaggio importante</li>
<li><strong>Disoccupazione:</strong> reddito a zero per N anni consecutivi</li>
<li><strong>Part-time:</strong> riduzione del reddito del X% per un periodo (tipico post-nascita figli)</li>
<li><strong>Variazione permanente stipendio:</strong> aumento/taglio che si applica dall'anno X in poi</li>
<li><strong>Eredità:</strong> entrata una-tantum con <strong>imposta di successione</strong> applicata in base al grado di parentela (coniuge/figli: franchigia 1M€, 4%; fratelli: 100k€, 6%; altri parenti 6%; estranei 8%). Puoi indicare se è <strong>liquidità</strong> o un <strong>immobile</strong> ereditato (illiquido: non sommato al portafoglio investito). Per l'eredità liquida scegli la <strong>destinazione</strong>: <em>reinvesti nel portafoglio</em> (ETF, esposta alla volatilità) oppure <strong>bucket obiettivo</strong> — un pool separato a <strong>basso rischio</strong> (rendimento configurabile, default 2%) tenuto fuori dal portafoglio FIRE. Se scegli l'obiettivo <em>"università figli"</em>, il bucket <strong>copre automaticamente i costi universitari</strong> dei figli anno per anno, prima che pesino sui risparmi/prelievi dal portafoglio; con obiettivo <em>"riserva generica"</em> resta un accantonamento senza prelievo automatico. Il patrimonio netto include il saldo del bucket.</li>
<li><strong>Vendita immobile (liquidazione):</strong> monetizzi un immobile (illiquido) trasformandolo in liquidità per finanziare il piano. Indichi <strong>valore di vendita</strong>, <strong>prezzo di acquisto</strong> e <strong>anno di acquisto</strong>: il motore applica la <strong>regola dei 5 anni</strong> sulla plusvalenza (art. 67 TUIR — tassata al 26% solo se ceduto entro 5 anni dall'acquisto, altrimenti esente), con esenzione a prescindere se spunti <strong>"abitazione principale / prima casa"</strong>. Puoi scegliere <strong>incasso unico</strong> (il netto entra nell'anno di vendita) o <strong>rateale</strong> su N anni a un tasso (vendita con riserva di proprietà / seller financing): in quel caso vedi l'annualità e il <strong>TIR implicito</strong>, che conviene rispetto all'incasso unico solo se supera il rendimento atteso dei tuoi investimenti.</li>
</ul>
<p>Ogni evento ha un toggle di attivazione (what-if rapido senza eliminarli) e appare nel cash flow dettagliato nell'anno corrispondente. Engine: <code>life-events.ts</code> con <code>computeYearlyImpact</code> che consolida tutti gli eventi di un anno.</p>

<h3>Confronto tra profili</h3>
<p>Se crei piu' profili (es. "solo tu oggi" vs "famiglia in 3 anni", oppure "single" vs "coppia"), puoi metterli a confronto diretto nella pagina <strong>Confronto profili</strong>. Il capitolo dedicato di questa guida (sezione <em>Calcoli e Simulazioni</em>) spiega le metriche confrontate, il grafico overlay e le differenze chiave.</p>

<h3>Planner familiare: figli e mutuo</h3>
<p>La tab <strong>Famiglia</strong> nel profilo modella due voci tipicamente italiane con forte impatto sul FIRE Number:</p>
<ul>
<li><strong>Figli a carico:</strong> per ogni figlio inserisci anno di nascita, spesa mensile (default 500€), eta' di indipendenza (default 25) e, opzionalmente, il costo universitario (default 8.000€/anno × 5 anni dai 19). Le spese sono inflazionate anno per anno e cessano automaticamente al raggiungimento dell'eta' di indipendenza.</li>
<li><strong>Mutuo prima casa:</strong> capitale residuo, tasso, rata mensile e mesi residui. Il pulsante "Calcola dalla formula" deriva la rata con ammortamento francese. Il mutuo rientra nel FIRE Number solo per le rate che cadono dopo il pensionamento; se si estingue prima, non pesa.</li>
</ul>

<div class="tip">
<strong>Come entra nei calcoli:</strong> il FIRE Number include ora il valore attuale (PV) delle spese figli e delle rate mutuo che cadono post-FIRE, scontato al rendimento reale. Nella tabella di proiezione anno-per-anno (in "Vista dettagliata") vedi righe separate "Spese figli" e "Rata mutuo" e puoi verificare quanto del prelievo dal portafoglio va a coprirle.
</div>

<h3>Pianificazione di coppia (nucleo a due redditi)</h3>
<p>Nel tab "Coniuge" del profilo puoi attivare il <strong>partner</strong>: nome, anno di nascita, reddito lordo, tipo contratto (dipendente/autonomo/parasubordinato), pensione INPS attesa, contributo annuo al fondo pensione e il suo <strong>patrimonio investito attuale</strong> (che si somma al patrimonio del nucleo nel calcolo FIRE). Il calcolatore modella il nucleo a <strong>due redditi distinti</strong>: la fiscalita' italiana e' individuale (no joint filing americano), quindi due IRPEF separate, due INPS, eventualmente due fondi pensione. Le spese restano di nucleo (definite in <code>annualExpenses</code>).</p>
<p>Cosa cambia per il FIRE: il netto del coniuge si somma ai contributi pre-FIRE, e alla pensione del coniuge si somma alle entrate post-FIRE riducendo il prelievo necessario. In molti casi reali questo cambia drasticamente il piano: una coppia con entrambi al lavoro raggiunge il FIRE molto prima di quanto suggerirebbe un calcolo single-user.</p>
<p>Nel cash flow tabellare trovi la colonna "Netto coniuge" anno per anno. La pensione del partner e' tassata come reddito da pensione (con la relativa detrazione, senza contributi INPS), indicizzata all'inflazione e attivata alla sua <code>pensionAge</code> personale (puo' essere diversa dalla tua: gestione separata).</p>
`
	},

	{
		id: 'fire-number',
		number: 3,
		title: 'Il FIRE Number',
		category: 'Fondamenti',
		icon: '🎯',
		summary:
			"Come calcolare il numero magico che ti serve per raggiungere l'indipendenza finanziaria.",
		appLink: '/calcolatore/',
		appLinkLabel: 'Calcola il tuo FIRE Number',
		content: `
<h3>Il Numero Più Importante della Tua Vita</h3>
<p>Il <strong>FIRE Number</strong> è il patrimonio investito necessario per vivere dei rendimenti senza intaccare il capitale (o intaccandolo in modo sostenibile). È il traguardo numerico del tuo percorso verso l'indipendenza finanziaria.</p>

<p>La formula base è semplicissima:</p>
<p><strong>FIRE Number = Spese Annuali × 25</strong></p>
<p>(che è l'inverso della regola del 4%: 1 / 0,04 = 25)</p>

<h3>Come Calcolarlo per l'Italia</h3>
<p>In Italia dobbiamo considerare la tassazione sui rendimenti. Se il portafoglio genera rendimenti e questi vengono tassati al 26%, il rendimento netto è inferiore. Questo può aumentare leggermente il moltiplicatore necessario.</p>

<div class="example">
<strong>Calcolo base:</strong><br>
Spese mensili: 2.000€ → Spese annuali: 24.000€<br>
FIRE Number = 24.000€ × 25 = <strong>600.000€</strong><br><br>
<strong>Con aggiustamento fiscale italiano (26% capital gain):</strong><br>
Per prelevare 24.000€ netti, considerando che parte del prelievo è rendimento tassato al 26% e parte è restituzione di capitale (non tassata), il FIRE Number effettivo si alza leggermente. Un moltiplicatore di 28-30 è più conservativo per l'Italia:<br>
FIRE Number prudente = 24.000€ × 28 = <strong>672.000€</strong>
</div>

<h3>Tabella di Riferimento</h3>
<p>Ecco una tabella con diversi livelli di spesa e i relativi FIRE Number:</p>

<ul>
<li><strong>1.200€/mese</strong> (14.400€/anno) → FIRE Number: 360.000€ (base) / 403.000€ (prudente)</li>
<li><strong>1.500€/mese</strong> (18.000€/anno) → FIRE Number: 450.000€ / 504.000€</li>
<li><strong>2.000€/mese</strong> (24.000€/anno) → FIRE Number: 600.000€ / 672.000€</li>
<li><strong>2.500€/mese</strong> (30.000€/anno) → FIRE Number: 750.000€ / 840.000€</li>
<li><strong>3.000€/mese</strong> (36.000€/anno) → FIRE Number: 900.000€ / 1.008.000€</li>
<li><strong>4.000€/mese</strong> (48.000€/anno) → FIRE Number: 1.200.000€ / 1.344.000€</li>
</ul>

<h3>Perché il FIRE Number È Così Importante</h3>
<p>Il FIRE Number ti dà un obiettivo concreto e misurabile. Senza un numero, "diventare indipendenti finanziariamente" è un sogno vago. Con un numero, è un progetto con tappe intermedie:</p>

<ul>
<li><strong>25%</strong> del FIRE Number — Hai un "cuscinetto di sicurezza" di anni. Puoi permetterti rischi di carriera maggiori.</li>
<li><strong>50%</strong> (Half-FI) — L'interesse composto inizia a fare il lavoro pesante. I tuoi investimenti contribuiscono significativamente alla crescita.</li>
<li><strong>75%</strong> — Sei quasi arrivato. I rendimenti annui del portafoglio potrebbero già coprire gran parte delle spese.</li>
<li><strong>100%</strong> — FIRE raggiunto! Il lavoro è ora opzionale.</li>
</ul>

<h3>Fattori che Influenzano il FIRE Number</h3>
<p>Il FIRE Number non è fisso. Dipende da variabili che puoi in parte controllare:</p>

<ul>
<li><strong>Le tue spese</strong> — Il fattore più importante. Ridurre le spese di 500€/mese abbassa il FIRE Number di 150.000€ e contemporaneamente aumenta il risparmio mensile.</li>
<li><strong>Il tasso di prelievo</strong> — Con il 3,5% anziché il 4%, il moltiplicatore sale da 25 a 28,6. Più sicuro ma richiede più tempo.</li>
<li><strong>L'orizzonte temporale</strong> — Se hai 35 anni e il FIRE a 50, devi finanziare potenzialmente 45-50 anni di spese. Se hai 50 anni con pensione INPS a 67, sono "solo" 17 anni.</li>
<li><strong>La pensione INPS</strong> — Dal momento in cui la riceverai, le tue spese da coprire con il portafoglio diminuiscono drasticamente. Questo riduce il patrimonio necessario.</li>
</ul>

<div class="example">
<strong>Esempio con pensione INPS:</strong><br>
Spese annuali: 24.000€. FIRE Number base: 600.000€.<br>
Ma a 67 anni riceverai 1.200€/mese di pensione INPS (14.400€/anno).<br>
Spese da coprire dopo i 67: solo 9.600€/anno → servono solo 240.000€ per quella fase.<br>
Questo significa che prima dei 67 devi finanziare un "gap" con il portafoglio, e dopo i 67 serve molto meno. Il calcolatore dell'app tiene conto di questo.
</div>

<div class="tip">
<strong>Come il calcolatore gestisce il FIRE Number con pensione INPS e rendite passive:</strong> la pensione INPS arriva a 67 anni, ma spesso il FIRE avviene prima. Inoltre molti italiani hanno <em>altri redditi</em> (affitti, dividendi) che continuano in FIRE. Il calcolatore distingue tre casi e sottrae sempre il valore attuale (PV) degli altri redditi:
<ul>
<li><strong>FIRE dopo l'età pensionabile (retirementAge ≥ pensionAge):</strong> la pensione è già attiva. FIRE Number = (Spese − Pensione annua) / SWR − PV(altri redditi)</li>
<li><strong>Nessuna pensione INPS indicata:</strong> FIRE Number classico = Spese / SWR − PV(altri redditi)</li>
<li><strong>FIRE prima della pensione INPS (caso più comune):</strong> il portafoglio deve coprire due fasi distinte — "bridge years" con spese piene (dal FIRE ai 67) + fase post-pensione con solo il gap residuo (67 → aspettativa di vita) − PV(altri redditi attivi nel periodo). Il calcolatore usa il <strong>valore attuale</strong> delle rendite scontate al rendimento reale.</li>
</ul>
<strong>Esempio realistico:</strong> utente 45 anni, FIRE a 55, pensione INPS 866€/mese a 67, spese 15.000€/anno, affitto netto 15.000€/anno (perpetuo), rendimento reale 5%.
<ul>
<li>Ponte 12 anni (55 → 67) a spese piene 15.000 € → PV ≈ 133.000 €</li>
<li>Post-pensione 18 anni (67 → 85) a spese ridotte 3.742 € → PV ≈ 24.400 € al FIRE</li>
<li>Meno PV affitti 30 anni (55 → 85) a 15.000 € → PV ≈ 230.600 €</li>
<li><strong>FIRE Number totale ≈ 0 €</strong>: l'affitto copre da solo tutte le spese. In pratica sei già in FIRE con quel flusso passivo.</li>
</ul>
Se il numero ti sembra troppo basso o troppo alto, verifica <em>Profilo → Pensione</em> (stima e età pensionabile), <em>Profilo → Reddito</em> (altri redditi e loro durata), e l'età di FIRE nel pannello "Esplora Scenari" del calcolatore.
</div>

<div class="tip">
<strong>Patrimonio liquido vs illiquido:</strong> nel tab <em>Profilo → Patrimonio</em> gli asset sono divisi in due gruppi. Solo i <strong>liquidi</strong> (ETF, azioni, obbligazioni, BFP, conti deposito, cash, oro, cripto) entrano nel patrimonio di partenza perché sono prelevabili al 4%. Il <strong>fondo pensione</strong> ha un gruppo a parte: è un asset <em>differito</em> (vedi il box qui sotto). Gli <strong>illiquidi</strong> (immobili, TFR) non vengono inclusi: producono reddito (che va in "Altri redditi") o hanno vincoli di prelievo. Questo evita il doppio conteggio classico: se conti il valore di un immobile come "patrimonio da prelevare" E il suo affitto come reddito, stai sommando due benefici dello stesso asset.
</div>

<div class="tip">
<strong>Fondo pensione come asset differito (RITA a tre fasi).</strong> Il montante del fondo pensione <em>non</em> si può prelevare al 4% da subito, quindi non è nel patrimonio di partenza. Il calcolatore lo fa crescere a parte: i versamenti mensili al fondo indicati nel profilo lo alimentano finché lavori e non finiscono nel portafoglio. Il fondo rende quanto il portafoglio, con i rendimenti tassati al 20%. Poi lo trasforma in reddito:
<ul>
<li><strong>RITA Caso 1</strong>: lasci il lavoro e hai almeno 20 anni di contributi. Puoi incassare il fondo in rate fino a <strong>5 anni</strong> prima della pensione di vecchiaia.</li>
<li><strong>RITA Caso 2</strong>: sei inoccupato da <strong>oltre 24 mesi</strong>. Puoi anticipare fino a <strong>10 anni</strong> prima, senza il requisito dei 20 anni: è il caso tipico di chi fa FIRE presto.</li>
<li>Se nessuno dei due casi si applica prima della pensione (per esempio FIRE a ridosso dei 67 anni), il fondo diventa <strong>prestazione</strong> all'età di pensione: 50% in capitale e 50% in rendita.</li>
</ul>
Il calcolatore sceglie il caso che parte prima. Gli incassi netti abbassano il FIRE Number come la pensione INPS: il ponte diventa a <strong>tre fasi</strong>, FIRE &rarr; RITA &rarr; INPS. Nella tabella anno per anno trovi la colonna <em>Fondo pens. (RITA)</em>. Nella vista dettagliata trovi anche il montante residuo. Ipotesi prudenziali: ritenuta del 15% su tutta la rata (per legge scende fino al 9% con gli anni di adesione e non colpisce i rendimenti già tassati nel fondo), nessun risparmio IRPEF dai contributi dedotti, requisito dei 5 anni di adesione considerato soddisfatto. Con l'interruttore nel riquadro viola puoi escludere del tutto il fondo. Gli stessi incassi entrano nella <strong>Simulazione Monte Carlo</strong>, negli <strong>Scenari</strong>, negli <strong>Stress test</strong>, nel <strong>Confronto profili</strong> e nella dashboard.
</div>

<div class="warning">
<strong>Avviso "FIRE molto vicino: controlla le ipotesi":</strong> quando il calcolatore stima che manca <strong>1 anno o meno</strong> al FIRE, mostra un riquadro giallo che invita a verificare le ipotesi più ottimistiche. Un FIRE "troppo presto" spesso dipende da: gli incassi futuri del <strong>fondo pensione</strong> (RITA o prestazione, vedi sopra), di cui conviene verificare requisiti e date; il <strong>valore attuale della pensione INPS</strong> e di <strong>altri redditi</strong> (affitti, dividendi) che abbassano il FIRE Number. Il riquadro confronta anche il FIRE Number "classico" (spese / SWR, senza questi aiuti) con quello ridotto effettivamente usato, così vedi di quanto le rendite future stanno abbassando il target. Se l'avviso compare, apri la <strong>Simulazione Monte Carlo</strong> per testare la robustezza del piano contro i ribassi di mercato.
</div>

<div class="tip">
<strong>Personalizzare il calcolo (solo patrimonio / rendimento da allocazione):</strong> il calcolatore ha due interruttori per adattare il calcolo alle tue preferenze:
<ul>
<li><strong>"Considera pensione INPS e altri redditi nel FIRE Number"</strong> (tab Panoramica): se lo disattivi, il FIRE Number e la proiezione si basano <strong>solo sul patrimonio</strong>, ignorando pensione INPS e altri redditi futuri. Utile per un calcolo conservativo "assets-only" che non conta rendite ancora incerte.</li>
<li><strong>"Stima il rendimento atteso dall'allocazione"</strong> (tab Simulazione): invece di un rendimento unico, ricava il rendimento atteso combinando rendimento di azioni e obbligazioni con la quota di ciascuna (es. 70% azioni all'8% + 30% obbligazioni al 3,5% = 6,65%). Cambiando allocazione o rendimenti per asset class, il rendimento usato nella proiezione si aggiorna di conseguenza.</li>
</ul>
</div>

<div class="tip">
<strong>Consiglio:</strong> Calcola il FIRE Number con diversi scenari: ottimistico (spese basse, rendimenti buoni), realistico (spese medie, rendimenti storici), pessimistico (spese alte, rendimenti bassi). Il tuo piano dovrebbe funzionare anche nello scenario pessimistico.
</div>

<div class="warning">
<strong>Attenzione:</strong> Il FIRE Number calcolato oggi dovrà essere aggiustato per l'inflazione. Se oggi servono 600.000€ e prevedi di raggiungerli tra 15 anni con un'inflazione media del 2%, il numero target in euro futuri sarà circa 807.000€. Il calcolatore dell'app gestisce questo automaticamente.
</div>

<h3>Cash flow annuale dettagliato</h3>
<p>La tabella di proiezione del Calcolatore ha un toggle <strong>"Vista dettagliata"</strong> che apre per ogni anno un breakdown completo:</p>
<ul>
<li><strong>Entrate:</strong> stipendio lordo → contributi INPS (9,19% dipendente) → IRPEF + addizionali regionali/comunali → stipendio netto, + eventuale pensione INPS e altri redditi perpetui (affitti, dividendi).</li>
<li><strong>Uscite:</strong> spese base (da profilo) + spese figli + rata mutuo = spese totali dell'anno.</li>
<li><strong>Portafoglio:</strong> rendimenti lordi → tasse sui rendimenti → rendimenti netti → nuovi contributi → prelievi → valore fine anno.</li>
</ul>
<p>Accanto al toggle c'e' anche il pulsante <strong>"Esporta CSV"</strong> che scarica il cash flow completo in formato Excel italiano (separatore <code>;</code>, codifica UTF-8, decimali con virgola).</p>

<div class="tip">
<strong>Perche' serve:</strong> il FIRE Number e' solo un numero finale. Se vuoi capire <em>come</em> ci si arriva, il cash flow anno-per-anno ti mostra se in un certo anno servono piu' prelievi del previsto (es. perche' cadono 2 anni di universita' + mutuo), oppure se lo stipendio netto stimato corrisponde al netto reale che hai in busta paga. E' il modo per verificare che le ipotesi del modello siano coerenti con la tua realta'.
</div>
`
	},

	{
		id: 'tasso-risparmio',
		number: 4,
		title: 'Il Tasso di Risparmio',
		category: 'Fondamenti',
		icon: '💰',
		summary:
			'La leva più potente per il FIRE: come il tasso di risparmio determina il tempo necessario per raggiungerlo.',
		content: `
<h3>La Variabile Che Conta Più di Tutte</h3>
<p>Il <strong>tasso di risparmio</strong> è la percentuale del tuo reddito netto che investi ogni mese. È la singola variabile più importante nel percorso FIRE, molto più dei rendimenti di mercato o della scelta degli strumenti finanziari.</p>

<p><strong>Tasso di Risparmio = (Reddito Netto - Spese) / Reddito Netto × 100</strong></p>

<p>Perché è così cruciale? Perché agisce in <strong>due direzioni contemporaneamente</strong>: un tasso di risparmio più alto significa che risparmi di più (raggiungi il FIRE Number prima) E che spendi di meno (il FIRE Number stesso è più basso).</p>

<h3>Tasso di Risparmio vs Anni al FIRE</h3>
<p>Ecco la relazione approssimativa (assumendo rendimenti reali del 5% e partenza da zero):</p>

<ul>
<li><strong>10%</strong> di risparmio → circa <strong>51 anni</strong> al FIRE</li>
<li><strong>20%</strong> di risparmio → circa <strong>37 anni</strong></li>
<li><strong>30%</strong> di risparmio → circa <strong>28 anni</strong></li>
<li><strong>40%</strong> di risparmio → circa <strong>22 anni</strong></li>
<li><strong>50%</strong> di risparmio → circa <strong>17 anni</strong></li>
<li><strong>60%</strong> di risparmio → circa <strong>12,5 anni</strong></li>
<li><strong>70%</strong> di risparmio → circa <strong>8,5 anni</strong></li>
<li><strong>80%</strong> di risparmio → circa <strong>5,5 anni</strong></li>
</ul>

<p>Nota come la relazione è <strong>non lineare</strong>: passare dal 10% al 20% fa guadagnare 14 anni, mentre passare dal 70% all'80% ne fa guadagnare solo 3. I primi incrementi contano enormemente.</p>

<h3>Tasso di Risparmio degli Italiani</h3>
<p>La media italiana del tasso di risparmio è circa il <strong>8-12%</strong> del reddito disponibile (dato Istat/Eurostat). Per aspirare al FIRE serve almeno il 30-50%, che richiede scelte consapevoli e spesso controcorrente.</p>

<div class="example">
<strong>Esempio concreto:</strong><br>
Giovanni e Maria, coppia a Torino. Redditi netti combinati: 3.800€/mese.<br><br>
<strong>Scenario A (risparmio 20% = 760€/mese):</strong><br>
Spese: 3.040€/mese = 36.480€/anno. FIRE Number: 912.000€.<br>
Tempo al FIRE: ~37 anni (troppo!)<br><br>
<strong>Scenario B (risparmio 50% = 1.900€/mese):</strong><br>
Spese: 1.900€/mese = 22.800€/anno. FIRE Number: 570.000€.<br>
Tempo al FIRE: ~17 anni (molto meglio!)<br><br>
La differenza? Il FIRE Number è sceso di 342.000€ E il risparmio mensile è più che raddoppiato. L'effetto combinato è devastante (in senso positivo).
</div>

<h3>Come Aumentare il Tasso di Risparmio</h3>
<p>Ci sono due strade, e idealmente le percorri entrambe:</p>

<h3>1. Ridurre le Spese (Più Veloce)</h3>
<ul>
<li><strong>Abitazione</strong> — La voce più grande. Considera coinquilini, zone meno costose, negoziare l'affitto, o mutuo con rata più bassa (durata più lunga ma rata investibile).</li>
<li><strong>Auto</strong> — In molte città italiane un'auto costa 300-500€/mese tra rata, assicurazione, bollo, benzina, manutenzione, parcheggio. Valuta trasporto pubblico, bici, car sharing.</li>
<li><strong>Alimentari</strong> — Cucinare in casa, pianificare i pasti, discount (Lidl, Eurospin), offerte. Una famiglia può risparmiare 200-300€/mese.</li>
<li><strong>Abbonamenti</strong> — Rivedi tutti gli abbonamenti: servono davvero 3 piattaforme di streaming? La palestra la usi? Il piano telefonico è competitivo?</li>
<li><strong>Spese sociali</strong> — Non devi rinunciare alla vita sociale, ma un aperitivo a casa costa 5€ invece di 15€ al bar. Una cena cucinata insieme è più divertente del ristorante.</li>
</ul>

<h3>2. Aumentare il Reddito (Più Impattante)</h3>
<ul>
<li><strong>Negoziare lo stipendio</strong> — In Italia si negozia poco, ma un aumento del 10% va direttamente al risparmio se non alzi il tenore di vita.</li>
<li><strong>Cambiare lavoro</strong> — Spesso il modo più rapido per un aumento significativo (20-30%).</li>
<li><strong>Freelancing / side hustle</strong> — Lezioni private, consulenze, progetti freelance. Attenzione alla gestione fiscale (partita IVA o prestazione occasionale sotto 5.000€).</li>
<li><strong>Investire in competenze</strong> — Certificazioni, corsi, master che portano a promozioni o cambio settore.</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Il modo migliore per aumentare il risparmio è automatizzarlo. Imposta un bonifico automatico il giorno dopo lo stipendio verso il conto di investimento. Quello che non vedi, non lo spendi. Si chiama "pay yourself first" (paga te stesso per primo).
</div>

<div class="warning">
<strong>Attenzione:</strong> Non sacrificare la qualità della vita al punto da essere infelice. Un tasso di risparmio del 70% che ti rende miserable non è sostenibile. Trova il tuo equilibrio. Meglio un 40% mantenuto per 20 anni che un 70% abbandonato dopo 2 anni.
</div>
`
	},

	// ============================================================
	// CATEGORY: Calcoli e Simulazioni (Steps 5-13)
	// ============================================================
	{
		id: 'asset-allocation',
		number: 5,
		title: 'Asset Allocation',
		category: 'Calcoli e Simulazioni',
		icon: '📊',
		summary:
			'Come distribuire il patrimonio tra azioni, obbligazioni e altri asset. Prospettiva italiana con ETF, BTP e fondi.',
		content: `
<h3>La Distribuzione del Patrimonio</h3>
<p>L'<strong>asset allocation</strong> è la suddivisione del tuo patrimonio tra diverse classi di investimento. È responsabile di oltre il 90% della variabilità dei rendimenti a lungo termine, secondo lo studio classico di Brinson, Hood e Beebower. In altre parole, conta molto di più come dividi il portafoglio che quali singoli titoli scegli.</p>

<h3>Le Classi di Investimento Principali</h3>

<ul>
<li><strong>Azioni (Equity)</strong> — Rendimento storico reale (al netto dell'inflazione) circa 5-7% annuo. Alta volatilità (possono perdere 40-50% in un anno). Essenziali per la crescita a lungo termine. Tassazione in Italia: 26% su capital gain e dividendi.</li>
<li><strong>Obbligazioni (Bond)</strong> — Rendimento storico reale 1-3%. Bassa volatilità. Fungono da stabilizzatore del portafoglio. BTP e titoli di Stato italiani/europei tassati al 12,5%. Obbligazioni corporate al 26%.</li>
<li><strong>Liquidità</strong> — Conti deposito, BOT. Rendimento basso ma rischio minimo. Essenziale per il fondo di emergenza.</li>
<li><strong>Immobili</strong> — Rendimento variabile. Poca liquidità. Trattati nel capitolo dedicato.</li>
<li><strong>Materie prime / Oro</strong> — Protezione dall'inflazione, decorrelazione. Tipicamente 5-10% del portafoglio.</li>
</ul>

<h3>BFP e Conti Deposito: il reddito fisso garantito italiano</h3>
<p>Nel tab <strong>Patrimonio</strong> trovi due classi dedicate, molto diffuse tra i risparmiatori italiani, che è bene <strong>non confondere</strong> con obbligazioni o liquidità generica perché hanno rischio e fiscalità propri:</p>
<ul>
<li><strong>Buoni Fruttiferi Postali (BFP)</strong> — Capitale <strong>garantito dallo Stato</strong> (Cassa Depositi e Prestiti), volatilità praticamente nulla. Interessi tassati al <strong>12,5%</strong> (equiparati ai titoli di Stato) ed <strong>esenti dall'imposta di bollo</strong>. Rimborsabili in qualsiasi momento al valore maturato.</li>
<li><strong>Conti deposito (CD)</strong> — Capitale garantito (fondo interbancario FITD fino a 100.000€), volatilità nulla. Interessi tassati al <strong>26%</strong> e soggetti a <strong>imposta di bollo 0,2%</strong> annua.</li>
</ul>
<p>Perché tenerli distinti: metterli tra le "obbligazioni" attribuirebbe loro la <strong>volatilità di mercato</strong> dei fondi obbligazionari (facendo sembrare il portafoglio più rischioso del reale); metterli in "liquidità" ne azzererebbe il rendimento. Entrambi sono <strong>asset liquidi</strong> e rientrano nel FIRE Number. Per la proiezione, il rendimento atteso resta quello complessivo che imposti nel Calcolatore: ricordati che BFP e CD sono strumenti a <strong>basso rendimento garantito</strong>, quindi una quota elevata in questi asset giustifica un rendimento atteso medio più prudente.</p>

<h3>Regole Pratiche per l'Asset Allocation</h3>
<p>La regola tradizionale suggerisce:</p>
<p><strong>% in obbligazioni = Età</strong> (quindi a 30 anni: 30% obbligazioni, 70% azioni)</p>
<p>Ma per chi punta al FIRE, questa regola è troppo conservativa. Con un orizzonte di 30-50 anni, servono più azioni:</p>

<ul>
<li><strong>Fase di accumulo (lontani dal FIRE)</strong>: 80-100% azioni, 0-20% obbligazioni</li>
<li><strong>Vicino al FIRE (5-10 anni)</strong>: 70-80% azioni, 20-30% obbligazioni</li>
<li><strong>In FIRE (primi 5 anni)</strong>: 60-70% azioni, 25-35% obbligazioni, 5% liquidità</li>
<li><strong>FIRE consolidato</strong>: 60% azioni, 35% obbligazioni, 5% liquidità</li>
</ul>

<h3>Gli ETF per l'Investitore FIRE Italiano</h3>
<p>Gli ETF (Exchange Traded Fund) sono lo strumento ideale per il FIRE: bassi costi, diversificazione immediata, facili da comprare.</p>

<p><strong>ETF Azionari principali:</strong></p>
<ul>
<li><strong>VWCE</strong> (Vanguard FTSE All-World) — Il mondo intero in un ETF. TER 0,22%. La scelta più semplice e popolare.</li>
<li><strong>SWDA</strong> (iShares MSCI World) — Paesi sviluppati. TER 0,20%. Da abbinare a un emergenti.</li>
<li><strong>EIMI</strong> (iShares MSCI EM) — Mercati emergenti. TER 0,18%.</li>
</ul>

<p><strong>ETF Obbligazionari:</strong></p>
<ul>
<li><strong>AGGH</strong> (iShares Global Aggregate Bond) — Obbligazioni globali. TER 0,10%.</li>
<li><strong>XGLE</strong> (Xtrackers Eurozone Gov Bond) — Titoli di Stato area euro. Vantaggio fiscale (12,5% sulla quota di titoli di Stato).</li>
</ul>

<div class="example">
<strong>Portafoglio tipo "Lazy" per FIRE italiano in accumulo:</strong><br>
— 80% VWCE (azionario globale)<br>
— 20% AGGH o XGLE (obbligazionario)<br><br>
<strong>Costo totale</strong>: circa 0,20% annuo (TER).<br>
<strong>PAC mensile</strong> su Directa o Fineco: commissioni 0€ su ETF selezionati.
</div>

<h3>Accumulazione vs Distribuzione</h3>
<p>Per la fase di accumulo, preferisci ETF ad <strong>accumulazione</strong> (che reinvestono i dividendi automaticamente). Vantaggi:</p>
<ul>
<li>Non paghi il 26% sui dividendi ogni anno</li>
<li>Effetto compounding più efficiente</li>
<li>Meno operazioni e dichiarazioni fiscali</li>
</ul>
<p>In fase di FIRE, gli ETF a <strong>distribuzione</strong> possono essere utili per avere un flusso di cassa regolare senza vendere quote.</p>

<div class="tip">
<strong>Consiglio:</strong> La semplicità è la chiave. Un portafoglio con 1-3 ETF è sufficiente. Ogni ETF aggiuntivo aggiunge complessità senza migliorare significativamente il risultato. Il "portafoglio perfetto" è quello che riesci a mantenere per 20 anni senza farti prendere dal panico.
</div>

<div class="warning">
<strong>Attenzione:</strong> Il "home bias" è un errore comune: investire troppo in azioni italiane perché le conosci. L'Italia rappresenta meno del 1% del mercato azionario globale. Un portafoglio concentrato sull'Italia è un rischio non ricompensato. Diversifica globalmente.
</div>

<h3>Glide path: ridurre l'equity man mano che invecchi</h3>
<p>Il <strong>glide path</strong> e' una strategia di asset allocation dinamica: invece di tenere fisso 70/30 azioni/bond per tutta la vita, la quota equity decresce linearmente avvicinandoti al pensionamento. Tipicamente: 70% equity oggi → 30-40% equity a fine vita. La logica e' duplice:</p>
<ul>
<li><strong>Capacita' di assorbire shock</strong>: a 30 anni hai 35+ anni davanti per recuperare un -50% di mercato; a 75 anni no.</li>
<li><strong>Mitigazione del Sequence of Returns Risk</strong>: il rischio numero 1 nei primi 5-10 anni di pensione e' un crash che ti obbliga a vendere equity in ribasso. Con un equity al 30-40% l'impatto e' molto attenuato.</li>
</ul>
<p>Nel calcolatore puoi attivare il glide path nel profilo (campi <code>glidePathEnabled</code>, <code>glidePathStartEquity</code>, <code>glidePathEndEquity</code>). Il motore deterministico modula il rendimento atteso anno per anno in funzione dell'allocazione dinamica; il Monte Carlo lo applica al ribilanciamento. <strong>Attenzione</strong>: alcuni studi recenti (McClung, Pfau) suggeriscono che un glide path "rising" (parti basso e cresci di nuovo) post-pensione e' superiore al "decreasing" classico. Sperimenta entrambe le configurazioni nel tornado chart.</p>

<h3>Importare il patrimonio (broker e GestPTF)</h3>
<p>Per non inserire tutto a mano, nel tab <strong>Patrimonio</strong> trovi due importatori, entrambi <strong>100% locali</strong> (nessun dato lascia il dispositivo):</p>
<ul>
<li><strong>Da broker</strong> — carichi un CSV/XLS esportato dal tuo broker (es. Fineco): le posizioni vengono classificate in azioni/obbligazioni/liquidità/oro/altro.</li>
<li><strong>Da GestPTF</strong> — se usi <strong>GestPTF</strong> (l'app di gestione patrimoniale), esporti da lì un file JSON (<em>Import/Export → Esporta per FIRE Planner</em>) e lo carichi qui. Il patrimonio per categoria viene riportato 1:1, inclusi <strong>BFP</strong> e <strong>conti deposito</strong> come classi dedicate. Puoi scegliere <strong>Sostituisci</strong> (rimpiazza i valori con lo snapshot — consigliato perché lo snapshot è completo) o <strong>Somma</strong> (aggiunge agli importi esistenti). Debiti e affitti sono mostrati come promemoria ma <strong>non</strong> importati automaticamente: li inserisci dove pertinente (Debiti/Mutuo e Reddito → Altri redditi). Il dettaglio per singolo titolo/ISIN resta in GestPTF: FIRE Planner ragiona per classi di asset.</li>
</ul>
`
	},

	{
		id: 'regola-del-4-percento',
		number: 6,
		title: 'La Regola del 4%',
		category: 'Calcoli e Simulazioni',
		icon: '📐',
		summary:
			'Il Trinity Study spiegato: origini, funzionamento, limiti e adattamento al contesto fiscale italiano.',
		appLink: '/calcolatore/',
		appLinkLabel: 'Usa il Calcolatore FIRE',
		content: `
<h3>L'Origine: Il Trinity Study</h3>
<p>La <strong>regola del 4%</strong> nasce dal celebre "Trinity Study" del 1998, condotto dai professori Cooley, Hubbard e Walz della Trinity University. Lo studio analizzò i rendimenti storici del mercato americano dal 1926 al 1995 per rispondere a una domanda cruciale: <strong>quanto puoi prelevare ogni anno dal tuo portafoglio senza esaurirlo in 30 anni?</strong></p>

<p>La risposta: con un portafoglio 50% azioni / 50% obbligazioni, un tasso di prelievo del 4% (aggiustato annualmente per l'inflazione) aveva una probabilità di successo di circa il <strong>95%</strong> su 30 anni.</p>

<h3>Come Funziona in Pratica</h3>
<p>Il meccanismo è semplice:</p>
<ol>
<li>Il primo anno prelevi il 4% del patrimonio iniziale</li>
<li>Gli anni successivi, adegui l'importo all'inflazione (non ricalcoli il 4% del patrimonio corrente)</li>
</ol>

<div class="example">
<strong>Esempio:</strong><br>
Patrimonio al momento del FIRE: 600.000€<br>
Anno 1: prelevi 4% × 600.000€ = 24.000€ (2.000€/mese)<br>
Anno 2 (inflazione 2%): prelevi 24.000€ × 1,02 = 24.480€<br>
Anno 3 (inflazione 3%): prelevi 24.480€ × 1,03 = 25.214€<br>
E così via, indipendentemente dall'andamento del mercato.
</div>

<h3>Perché Funziona (e Quando Non Funziona)</h3>
<p>Funziona perché storicamente i mercati azionari hanno reso molto più del 4% reale. Il margine extra copre gli anni negativi. Ma ci sono limitazioni importanti:</p>

<ul>
<li><strong>Basata su dati USA</strong> — Il mercato americano è stato il più performante del XX secolo. Altri mercati (Italia inclusa!) hanno avuto rendimenti inferiori.</li>
<li><strong>30 anni, non 50</strong> — Lo studio originale copre 30 anni. Se vai in pensione a 40, ti servono 50+ anni di prelievi. Con orizzonti più lunghi, il 3,5% è più sicuro.</li>
<li><strong>95%, non 100%</strong> — C'è un 5% di scenari storici in cui il 4% fallisce, tipicamente quando i primi anni di pensionamento coincidono con un mercato orso prolungato.</li>
<li><strong>Non considera le tasse</strong> — Il 4% è lordo. In Italia, con il 26% sui capital gain, il prelievo netto effettivo potrebbe essere inferiore.</li>
</ul>

<h3>Il 4% nel Contesto Italiano</h3>
<p>Per un investitore italiano, il 4% richiede degli aggiustamenti:</p>

<ul>
<li><strong>Tassazione al 26%</strong> sui rendimenti da ETF azionari e obbligazioni corporate. Se prelevi 24.000€ e una parte è capital gain, paghi il 26% su quella parte. Il vantaggio è che la parte di prelievo che è "restituzione di capitale" non è tassata.</li>
<li><strong>BTP al 12,5%</strong> — Una quota in BTP riduce il carico fiscale complessivo.</li>
<li><strong>Fondi pensione</strong> — Tassazione agevolata dal 9% al 15%. Usarli in modo strategico riduce l'impatto fiscale.</li>
</ul>

<div class="example">
<strong>Esempio fiscale:</strong><br>
Patrimonio: 600.000€ investiti al 100% in ETF azionari.<br>
Prelievo annuo lordo al 4%: 24.000€.<br>
Se il costo medio delle quote è 400.000€ e il valore attuale è 600.000€, il rapporto capital gain/prelievo è circa il 33%.<br>
Tasse: 24.000€ × 33% × 26% = 2.059€<br>
Prelievo netto: 24.000€ - 2.059€ = <strong>21.941€</strong><br><br>
Per avere 24.000€ netti, serve prelevare circa 26.400€ lordi → tasso effettivo ~4,4%.
</div>

<h3>Alternative al 4%</h3>
<p>Molti esperti suggeriscono variazioni più sicure:</p>
<ul>
<li><strong>3,5%</strong> — Più sicuro per orizzonti lunghi (40-50 anni). Moltiplicatore: 28,6</li>
<li><strong>3,25%</strong> — Suggerito da Wade Pfau per gli scenari internazionali. Moltiplicatore: 30,8</li>
<li><strong>VPW (Variable Percentage Withdrawal)</strong> — Tasso variabile basato sull'età e il patrimonio residuo</li>
<li><strong>Guardrails di Guyton-Klinger</strong> — Regole di aggiustamento dinamico basate sull'andamento del mercato</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Usa il 4% come punto di partenza per i calcoli, ma pianifica con il 3,5% se vuoi dormire tranquillo. La differenza sul FIRE Number è significativa (600.000€ vs 685.000€ con spese di 24.000€/anno) ma il margine di sicurezza addizionale vale l'attesa extra.
</div>

<div class="warning">
<strong>Attenzione:</strong> Non trattare la regola del 4% come un dogma. È una stima basata su dati storici, non una garanzia. Il futuro potrebbe avere rendimenti inferiori alla media storica. Per questo è fondamentale avere un piano di backup: riduzione delle spese, reddito part-time, flessibilità.
</div>

<h3>Modalita' preset: Conservativa / Base / Aggressiva</h3>
<p>Nel tab <strong>Simulazione</strong> del Calcolatore FIRE c'e' un selettore a 3 modalita' che applica in blocco ipotesi coerenti su SWR, rendimento atteso e inflazione:</p>
<ul>
<li><strong>Conservativa:</strong> SWR 3%, rendimento 5%, inflazione 3% — per orizzonti lunghi (40+ anni FIRE) e chi dorme male nei crash</li>
<li><strong>Base:</strong> SWR 4%, rendimento 7%, inflazione 2% — regola del 4% classica, storicamente documentata per 30 anni</li>
<li><strong>Aggressiva:</strong> SWR 4.5%, rendimento 8.5%, inflazione 1.5% — ipotesi ottimistiche, adatta a coppie con doppio reddito part-time come backup</li>
</ul>
<p>Spostando i singoli slider fine-grained, il selettore passa automaticamente a "Custom" per segnalare che le ipotesi non coincidono con nessun preset. Utile per fare confronti rapidi tra scenari senza dover rimettere i parametri ogni volta.</p>
`
	},

	{
		id: 'strategie-prelievo',
		number: 7,
		title: 'Strategie di Prelievo Avanzate',
		category: 'Calcoli e Simulazioni',
		icon: '🔄',
		summary:
			'Oltre la regola del 4%: VPW, Guyton-Klinger, CAPE-based. Pro e contro di ogni strategia.',
		appLink: '/calcolatore/',
		appLinkLabel: 'Confronta le Strategie',
		content: `
<h3>Perché Andare Oltre il 4% Fisso</h3>
<p>La regola del 4% è rigida: prelevi lo stesso importo (aggiustato per inflazione) indipendentemente dall'andamento del mercato. Questo significa che dopo un crollo del 40% prelevi comunque la stessa cifra, accelerando l'esaurimento del portafoglio. Le strategie avanzate introducono <strong>flessibilità</strong> per aumentare la probabilità di successo.</p>

<h3>1. VPW — Variable Percentage Withdrawal</h3>
<p>Il VPW adatta il tasso di prelievo in base all'età e al patrimonio residuo. Ogni anno ricalcoli l'importo usando una tabella attuariale.</p>

<ul>
<li><strong>Come funziona:</strong> Ogni anno prelevi una percentuale del patrimonio corrente, calcolata in base alla tua aspettativa di vita rimanente e all'asset allocation.</li>
<li><strong>Pro:</strong> Non esaurisci mai il portafoglio (matematicamente impossibile). Si adatta automaticamente ai mercati.</li>
<li><strong>Contro:</strong> Il reddito varia ogni anno, anche significativamente. Dopo un crollo di mercato il prelievo si riduce del 30-40%.</li>
</ul>

<div class="example">
<strong>Esempio VPW:</strong><br>
Età 55, patrimonio 600.000€, allocation 60/40.<br>
Percentuale VPW per età 55: circa 4,4%.<br>
Prelievo anno 1: 600.000€ × 4,4% = 26.400€<br><br>
Anno 2: mercato scende, patrimonio 510.000€. Età 56, percentuale 4,5%.<br>
Prelievo anno 2: 510.000€ × 4,5% = 22.950€ (calo del 13%)<br><br>
Anno 3: mercato risale, patrimonio 620.000€. Età 57, percentuale 4,6%.<br>
Prelievo anno 3: 620.000€ × 4,6% = 28.520€
</div>

<h3>2. Guardrails di Guyton-Klinger</h3>
<p>Questa strategia parte dal 4% fisso ma aggiunge "guardrails" (barriere di protezione):</p>

<ul>
<li><strong>Regola del Prosperità:</strong> Se il tasso di prelievo attuale scende sotto il 20% del tasso iniziale (cioè il portafoglio è cresciuto molto), aumenti il prelievo del 10%.</li>
<li><strong>Regola del Capitale:</strong> Se il tasso di prelievo attuale sale oltre il 20% del tasso iniziale (il portafoglio è sceso), riduci il prelievo del 10%.</li>
<li><strong>Regola dell'Inflazione:</strong> Non adegui per l'inflazione negli anni in cui il portafoglio ha reso negativamente.</li>
</ul>

<div class="example">
<strong>Esempio Guyton-Klinger:</strong><br>
Patrimonio iniziale: 600.000€. Tasso iniziale: 4% = 24.000€/anno.<br>
"Guardrail superiore": se il tasso corrente scende sotto 3,2% (portafoglio > 750.000€), aumenti a 26.400€.<br>
"Guardrail inferiore": se il tasso corrente sale sopra 4,8% (portafoglio < 500.000€), riduci a 21.600€.<br><br>
Dopo un anno negativo con inflazione al 3%: NON adegui per l'inflazione. Resti a 24.000€ anziché salire a 24.720€.
</div>

<h3>3. Strategia CAPE-Based</h3>
<p>Il tasso di prelievo si adatta al <strong>CAPE Ratio</strong> (Cyclically Adjusted Price-to-Earnings) del mercato:</p>
<ul>
<li>CAPE alto (mercato caro, >25) → tasso di prelievo più basso (3,0-3,5%)</li>
<li>CAPE medio (15-25) → tasso standard (3,5-4,0%)</li>
<li>CAPE basso (mercato a sconto, <15) → tasso più alto (4,0-5,0%)</li>
</ul>

<p>Il razionale è che i rendimenti futuri tendono a essere inversamente correlati al CAPE: comprare caro porta rendimenti bassi, comprare a sconto porta rendimenti alti.</p>

<h3>4. Floor-and-Ceiling (Pavimento e Soffitto)</h3>
<p>Combina la flessibilità del VPW con la prevedibilità del 4% fisso:</p>
<ul>
<li>Calcola il prelievo come % del patrimonio corrente</li>
<li>Ma imponi un <strong>minimo</strong> (es. 80% del prelievo iniziale) e un <strong>massimo</strong> (es. 120%)</li>
<li>Il reddito varia ma entro limiti gestibili</li>
</ul>

<h3>5. Die-with-X (ammortamento con lascito target)</h3>
<p>Strategia di <strong>consumo del capitale</strong>: invece di preservare il patrimonio (come il 4% "perpetuo"), lo si <strong>ammortizza</strong> per arrivare, all'aspettativa di vita, a un <strong>valore terminale target X</strong> da lasciare agli eredi — anche 0 ("die with zero"). Ogni anno il prelievo si ricalcola sul portafoglio corrente come rata di una rendita certa:</p>
<ul>
<li>imposti il valore da lasciare (in euro di oggi); 0 = consumi tutto il capitale</li>
<li>il prelievo è più alto delle strategie "perpetue" (stai spendendo anche il capitale, non solo i rendimenti)</li>
<li>è auto-correttivo come il VPW, ma con orizzonte e lascito espliciti</li>
</ul>
<p>Disponibile nel Calcolatore (tab Simulazione → Strategia di Prelievo → "Die-with-X"), con il campo per il valore da lasciare.</p>

<h3>Quale Strategia Scegliere?</h3>
<ul>
<li><strong>4% fisso</strong> — Se vuoi semplicità e hai altre entrate di backup</li>
<li><strong>Guyton-Klinger</strong> — Se vuoi un buon compromesso tra semplicità e adattabilità</li>
<li><strong>VPW</strong> — Se accetti la variabilità e vuoi la massima efficienza matematica</li>
<li><strong>CAPE-based</strong> — Se vuoi adattarti alle condizioni di mercato</li>
<li><strong>Die-with-X (ammortamento)</strong> — Se vuoi consumare il capitale lasciando un importo preciso (anche 0) agli eredi</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Qualsiasi strategia tu scelga, la chiave è la <strong>flessibilità delle spese</strong>. Se riesci a ridurre le spese del 15-20% negli anni di mercato negativo, la probabilità di successo del tuo piano sale enormemente, indipendentemente dalla strategia di prelievo.
</div>

<div class="tip">
<strong>Prova la modalita "Esplora Scenari":</strong> Nel calcolatore FIRE trovi il pannello What If con slider su tutti i parametri (spese, portafoglio, eta FIRE target, pensione INPS, aspettativa di vita). Cambiando i valori il grafico si aggiorna in tempo reale, permettendoti di confrontare rapidamente l'impatto di ogni strategia e parametro.
</div>

<div class="warning">
<strong>Attenzione:</strong> Le strategie dinamiche funzionano meglio sulla carta che nella vita reale. Ridurre le spese del 10-15% durante un crollo di mercato richiede disciplina emotiva e spese effettivamente comprimibili. Pianifica in anticipo quali spese puoi tagliare nei periodi difficili.
</div>

<h3>Spending smile: le spese non sono costanti per 40 anni</h3>
<p>L'assunzione di spese reali costanti per tutta la pensione è la più prudente (sovrastima il capitale necessario del 10-20%). La ricerca (Blanchett) mostra invece un <strong>"sorriso"</strong>: fase attiva "go-go" a spesa piena, fase "slow-go" a spesa ridotta (meno viaggi/consumi), fase tarda "no-go" in cui la spesa può risalire per la sanità. Puoi attivare uno spending smile configurabile (età di fine fase attiva, fattore slow-go, età e fattore della fase tarda): in Italia il <strong>SSN</strong> attenua la risalita finale — tranne la <strong>non-autosufficienza</strong>, che va modellata a parte. Default: spese costanti (retrocompatibile).</p>

<h3>Funded ratio: quanto sei già finanziato</h3>
<p>Oltre al success rate (probabilistico) trovi il <strong>funded ratio</strong>: il rapporto tra il tuo capitale liquido e il capitale necessario (FIRE Number, già al netto di pensione e altri redditi). È una metrica più intuitiva: <strong>100% = già finanziato</strong>, 80% = coperto all'80%. Utile per capire "quanto manca" senza ragionare in probabilità.</p>

<div class="tip">
<strong>Backup sicuro dei tuoi dati:</strong> in <em>Impostazioni</em>, l'import di un backup ora è <strong>non distruttivo</strong> di default ("Unisci": aggiunge i profili senza cancellare nulla). La vecchia "Sostituisci" (che cancella tutto) resta disponibile ma è una scelta esplicita e segnalata. I file malformati vengono rifiutati senza toccare i dati.
</div>
`
	},

	{
		id: 'simulazioni-monte-carlo',
		number: 8,
		title: 'Simulazioni Monte Carlo',
		category: 'Calcoli e Simulazioni',
		icon: '🎲',
		summary:
			'Come funzionano le simulazioni Monte Carlo, come leggerle e quale tasso di successo puntare.',
		appLink: '/simulazione/',
		appLinkLabel: 'Esegui una Simulazione',
		content: `
<h3>Cosa Sono le Simulazioni Monte Carlo</h3>
<p>Le simulazioni Monte Carlo sono uno strumento statistico che genera <strong>migliaia di scenari futuri possibili</strong> per il tuo portafoglio, basandosi sulla distribuzione storica dei rendimenti. Anziché darti un singolo risultato ("il tuo portafoglio crescerà del 7% l'anno"), ti mostrano l'intera gamma di possibilità, dalla migliore alla peggiore.</p>

<p>Il nome viene dal casinò di Monte Carlo: come alla roulette, ogni "lancio" è casuale ma segue regole statistiche note. Dopo migliaia di lanci, emerge un quadro completo delle probabilità.</p>

<h3>Come Funzionano</h3>
<p>La simulazione segue questi passaggi:</p>
<ol>
<li><strong>Definisci i parametri:</strong> patrimonio iniziale, contributi annuali, spese in FIRE, asset allocation, orizzonte temporale</li>
<li><strong>Per ogni simulazione (es. 10.000):</strong> il computer estrae rendimenti casuali dalla distribuzione storica per ogni anno</li>
<li><strong>Simula il portafoglio:</strong> applicando rendimenti, contributi, prelievi e tasse anno per anno</li>
<li><strong>Conta i successi:</strong> in quante simulazioni il portafoglio non si esaurisce?</li>
</ol>

<h3>Come Leggere i Risultati</h3>
<p>I risultati tipici di una simulazione Monte Carlo includono:</p>

<ul>
<li><strong>Tasso di successo</strong> — Percentuale di simulazioni in cui il portafoglio sopravvive per tutto l'orizzonte temporale. Es: "93% di successo su 40 anni".</li>
<li><strong>Distribuzione dei risultati</strong> — Grafico a ventaglio che mostra il patrimonio nel tempo per diversi percentili (10°, 25°, 50°, 75°, 90°).</li>
<li><strong>Worst case</strong> — Lo scenario peggiore: quanto è sceso il portafoglio nel caso più sfortunato?</li>
<li><strong>Patrimonio mediano finale</strong> — Nel 50% dei casi, quanto resta alla fine?</li>
</ul>

<div class="example">
<strong>Come interpretare:</strong><br>
Simulazione con 600.000€, prelievo 24.000€/anno, 60/40, 40 anni:<br>
— Tasso di successo: <strong>91%</strong><br>
— Patrimonio mediano a 40 anni: <strong>820.000€</strong> (nel caso tipico, il portafoglio cresce!)<br>
— 10° percentile a 40 anni: <strong>-42.000€</strong> (in 1 caso su 10, il portafoglio si esaurisce prima)<br>
— 90° percentile a 40 anni: <strong>2.400.000€</strong> (nel 10% migliore, diventi ricco)<br><br>
Questo significa che nella maggior parte dei casi il piano funziona, ma c'è un rischio non trascurabile di fallimento.
</div>

<h3>Bande di percentile, non singole traiettorie</h3>
<p>Il pannello <strong>"Dettaglio bande di percentile"</strong> mostra, per ogni anno, il valore di un percentile (P5 pessimistica, P50 mediana, P95 ottimistica) calcolato <strong>su tutte le simulazioni</strong>: è un <strong>inviluppo statistico</strong>, non l'andamento di un singolo portafoglio. Il valore di un anno e quello dell'anno successivo possono appartenere a simulazioni diverse, perciò la loro <strong>differenza percentuale non è un rendimento</strong>. Quando in un certo anno abbastanza simulazioni si azzerano, la banda P5 (o P50) scende di colpo a 0: non vuol dire che un portafoglio ha perso il 100% in un anno, ma solo che da quell'anno almeno il 5% (o il 50%) degli scenari risulta esaurito.</p>

<h3>Il prelievo segue le tue spese reali</h3>
<p>La simulazione preleva ogni anno le <strong>spese annue che hai indicato</strong> (indicizzate all'inflazione realizzata), non una percentuale del capitale. La conseguenza, corretta, è che <strong>il tasso di successo dipende dalla cifra investita</strong>: a parità di spese, un capitale maggiore dura di più, mentre un capitale troppo basso rispetto alle spese porta al fallimento già nei primi anni qualunque strategia tu scelga. Se vedi un tasso di successo basso, confronta le spese annue con il patrimonio: stai probabilmente prelevando una percentuale troppo alta.</p>

<p>Nel pannello di configurazione la sezione <strong>"Redditi in pensione (opzionale)"</strong> ti permette di indicare la <strong>pensione INPS</strong> (con l'età di decorrenza) e gli <strong>altri redditi</strong> (affitti, dividendi, con l'età fino a cui durano): questi flussi <strong>riducono il prelievo netto</strong> dal portafoglio e l'eventuale surplus viene reinvestito, esattamente come fa il calcolatore deterministico. Per un risparmiatore italiano che prenderà la pensione INPS, lasciare questi campi a 0 rende la simulazione troppo pessimista, perché obbliga il portafoglio a coprire da solo tutte le spese a vita.</p>

<h3>La simulazione parte dai dati del tuo profilo</h3>
<p>Quando apri la simulazione, i campi (patrimonio iniziale, contributi, spese, età, anni all'accumulo/decumulo, pensione INPS e altri redditi) vengono <strong>pre-compilati dal tuo profilo</strong>, esattamente come nel calcolatore: i due strumenti partono così dalle stesse ipotesi e i risultati sono confrontabili. Puoi comunque modificare ogni valore prima di avviare, per esplorare scenari diversi.</p>

<h3>Quale Tasso di Successo Puntare?</h3>
<p>La risposta dipende dalla tua flessibilità:</p>

<ul>
<li><strong>80-85%</strong> — Accettabile se hai flessibilità di spesa (puoi tagliare 20%+), una pensione INPS in arrivo, o disponibilità a lavorare part-time</li>
<li><strong>90-95%</strong> — Obiettivo ragionevole per la maggior parte delle persone FIRE</li>
<li><strong>95-99%</strong> — Molto sicuro, ma richiede un patrimonio significativamente maggiore. Il costo opportunità è lavorare anni in più.</li>
<li><strong>100%</strong> — Impossibile da garantire. Non inseguire la certezza assoluta.</li>
</ul>

<h3>Modalita Multi-Asset</h3>
<p>L'app supporta simulazioni con <strong>3 o piu classi di asset</strong> (azioni, obbligazioni, oro, cash, immobiliare) con una <strong>matrice di correlazione completa</strong>. Attiva la "Modalita avanzata" nella pagina simulazione per configurare piu classi, impostare le allocazioni e visualizzare la matrice di correlazione storica.</p>

<p>Questa funzionalita usa la <strong>decomposizione di Cholesky</strong> per generare rendimenti correlati tra tutte le classi di asset, producendo risultati piu realistici rispetto alla semplice media ponderata.</p>

<h3>Limiti delle Simulazioni Monte Carlo</h3>
<p>Le simulazioni non sono perfette:</p>
<ul>
<li><strong>Basate sul passato</strong> — Assumono che il futuro assomigli al passato. I "cigni neri" (eventi mai visti) non sono catturati.</li>
<li><strong>Distribuzione dei rendimenti</strong> — Usano tipicamente una distribuzione normale, ma i rendimenti reali hanno "code grasse" (eventi estremi più frequenti del previsto).</li>
<li><strong>Correlazione temporale</strong> — I rendimenti non sono completamente indipendenti anno per anno. I mercati hanno "regimi" di crescita e contrazione.</li>
<li><strong>Parametri fissi</strong> — Assumono che spese, tasse e contributi restino costanti, ma nella vita reale cambiano.</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Usa le simulazioni Monte Carlo come uno strumento, non come un oracolo. Esegui la simulazione con diversi scenari: cambia le spese, il tasso di prelievo, l'asset allocation. Guarda come cambia il tasso di successo. Il vero valore è capire la <strong>sensibilità</strong> del tuo piano ai diversi parametri.
</div>

<div class="warning">
<strong>Attenzione:</strong> Un tasso di successo del 95% NON significa che hai il 95% di probabilità di successo nel mondo reale. Significa che il 95% degli scenari storici simulati ha funzionato. Il futuro potrebbe essere diverso dal passato. Mantieni sempre un margine di sicurezza e un piano B.
</div>

<h3>Strategie di prelievo variabili nel Monte Carlo</h3>
<p>Nel pannello di configurazione puoi scegliere <strong>come prelevi</strong> in pensione, non solo quanto:</p>
<ul>
<li><strong>Spesa reale fissa (senza guardrail)</strong>: prelevi ogni anno l'importo delle <em>spese annue in pensione</em> (per esempio 24.000 &euro;), rivalutato con l'inflazione simulata: il potere d'acquisto resta costante e non ci sono tagli. Il tasso di prelievo non conta: conta l'importo. E' la regola del 4% "classica" quando le spese sono il 4% del portafoglio iniziale. Spesa stabile, ma il portafoglio puo' esaurirsi.</li>
<li><strong>Guyton-Klinger (guardrail)</strong>: parti da portafoglio al FIRE x tasso di prelievo e lo rivaluti con l'inflazione. Se il tasso corrente supera il 120% di quello iniziale tagli del 10%; se scende sotto l'80% aumenti del 10%.</li>
<li><strong>VPW</strong>: prelevi una percentuale del portafoglio <em>corrente</em> che cresce con l'eta'. Non si esaurisce mai, ma la spesa segue i mercati.</li>
<li><strong>CAPE-based</strong>: portafoglio corrente x (2% + 0,5 / CAPE). Nel Monte Carlo il CAPE resta fisso al valore che indichi, quindi equivale a una percentuale costante del portafoglio.</li>
<li><strong>Die-with-X (ammortamento)</strong>: ogni anno ricalcola la rata che consuma il portafoglio fino a lasciare l'importo scelto (in euro di oggi) alla fine dell'orizzonte simulato, con un rendimento reale di pianificazione che imposti tu. Se i mercati vanno come il piano, la spesa reale resta costante; se vanno peggio, scende.</li>
</ul>
<p><strong>Perche' il tasso di successo non basta.</strong> Con una strategia variabile il portafoglio quasi non si azzera mai: il rischio vero e' che la <em>spesa</em> scenda. Per questo, sotto il grafico del patrimonio, trovi il riquadro <strong>Spesa reale in pensione</strong>, in euro di oggi:</p>
<ul>
<li>la banda P10-P90 e la mediana della spesa anno per anno;</li>
<li>la spesa nell'<strong>anno peggiore</strong>, nella simulazione mediana e in 1 caso su 10;</li>
<li>la quota di simulazioni con <strong>almeno un anno sotto le spese obiettivo</strong>;</li>
<li>il <strong>successo con spesa minima</strong>: la quota di simulazioni in cui la spesa reale non scende <em>mai</em> sotto una soglia che scegli tu (default 80% delle spese annue).</li>
</ul>
<p><strong>Perche' il CAPE-based (o il VPW) da' 100%.</strong> Queste strategie prelevano ogni anno una <em>percentuale</em> del portafoglio corrente: una percentuale di qualcosa non arriva mai a zero, quindi il portafoglio non si esaurisce e il tasso di successo classico e' 100% per costruzione. Non vuol dire che il piano e' sicuro: vuol dire che il rischio si e' spostato sulla spesa. Confrontare l'80% della spesa fissa con il 100% del CAPE-based e' confrontare due cose diverse: per le strategie variabili guarda il <strong>successo con spesa minima</strong>, impostando come soglia la spesa sotto cui non vuoi scendere (le spese essenziali).</p>
<p>Confronta le strategie su questi numeri, non solo sul tasso di successo. Pensione INPS e altri redditi coprono parte della spesa decisa dalla strategia (riducono il prelievo dal portafoglio), non si aggiungono ad essa.</p>

<h3>Reddito livellato con la pensione (VPW e die-with-X)</h3>
<p>Chi va in FIRE prima della pensione attraversa un "ponte": per alcuni anni vive solo del portafoglio, poi arrivano pensione INPS, RITA o altri redditi. Con la spesa fissa questo e' gia' gestito: il prelievo e' la spesa meno i redditi dell'anno, quindi nel ponte prelevi di piu' e dopo di meno. Con VPW e die-with-X, invece, la rata e' una percentuale del <em>solo</em> portafoglio: nel ponte spendi poco e dopo la pensione il reddito totale sale.</p>
<p>L'opzione <strong>Reddito livellato con la pensione</strong> (attiva di default per queste due strategie) segue l'approccio "ciclo di vita" della letteratura attuariale (per esempio Schreiber e Weber): la rata si calcola sul <strong>patrimonio totale</strong>, cioe' portafoglio piu' <strong>valore attuale</strong> di pensione, fondo pensione e altri redditi futuri fino all'aspettativa di vita, scontati al rendimento reale di pianificazione. Esempio con rendimento reale 0: 300.000 &euro; di portafoglio a 50 anni, pensione di 20.000 &euro; dai 60, orizzonte a 80 anni. Senza livellamento die-with-X spende 10.000 &euro; il primo anno e molto di piu' dopo i 60. Con il livellamento spende (300.000 + 20 &times; 20.000) / 30 = circa 23.300 &euro; ogni anno, prima e dopo la pensione. Attenzione: si spende "in anticipo" una pensione che arrivera' dopo, quindi un taglio futuro della pensione colpirebbe il piano.</p>

<h3>Capital gain alla vendita o ogni anno</h3>
<p>Nel pannello della simulazione puoi scegliere come applicare il capital gain (26% su azioni ed ETF, 12,5% sui titoli di Stato, con l'aliquota media calcolata dalla tua composizione):</p>
<ul>
<li><strong>Alla vendita, sulla plusvalenza</strong> (default): e' il funzionamento reale di un ETF ad accumulazione nel regime amministrato. Il motore tiene il <strong>costo di carico</strong>: i versamenti lo aumentano, le vendite lo riducono pro quota. Per coprire le spese vende quanto serve <em>al netto</em> delle imposte, pagando l'aliquota solo sulla parte di guadagno di cio' che vende. Esempio: portafoglio da 100.000 &euro; con costo 50.000 &euro;: meta' del valore e' plusvalenza, l'aliquota effettiva e' 13%, e per avere 10.000 &euro; netti vendi circa 11.494 &euro;. Finche' non vendi, il guadagno continua a rendere (differimento d'imposta). Se il valore e' sotto il costo non paghi nulla, ma non maturi crediti: le minusvalenze non compensano i guadagni degli ETF. Indica la <strong>plusvalenza latente</strong> che hai gia' oggi, altrimenti il simulatore suppone che tutto il portafoglio sia appena investito.</li>
<li><strong>Ogni anno sui rendimenti</strong>: tassa i rendimenti positivi di ogni anno come se fossero sempre realizzati. E' piu' prudente, coincide con la proiezione deterministica del calcolatore e approssima strumenti a distribuzione, ma sottostima il risultato di chi detiene ETF ad accumulazione.</li>
</ul>

<h3>Periodo storico, bootstrap ricentrato e verifica per sottoperiodi</h3>
<p>Tre strumenti per non prendere lo storico come una previsione:</p>
<ul>
<li><strong>Periodo storico</strong>: puoi limitare il campionamento agli anni dal 1991 o dal 1999 (solo era dell'euro). Meno anni significa meno scenari diversi: il risultato e' meno affidabile, ma ti dice quanto pesano gli anni '70-'80 della lira.</li>
<li><strong>Ricentra sui rendimenti reali attesi</strong>: e' un ibrido tra modello storico e parametrico. Tieni la <em>forma</em> della storia (code grasse, crolli, sequenze di anni negativi, legame con l'inflazione dello stesso anno) ma sposti il <em>livello medio</em> sul rendimento reale che dichiari tu (default 5% azioni, 1,5% obbligazioni). Ogni rendimento lordo storico viene moltiplicato per lo stesso fattore, scelto in modo che la media aritmetica del rendimento reale coincida con la tua ipotesi. Dopo ogni simulazione vedi anche la media reale storica della finestra usata, per capire di quanto la stai spostando.</li>
<li><strong>Verifica per sottoperiodi</strong>: sotto i risultati, un pulsante rilancia lo stesso piano su tutto lo storico, dal 1991 e dal 1999 (massimo 5.000 iterazioni ciascuno). Se il successo cambia molto da una riga all'altra, il risultato dipende dal periodo scelto e va letto con prudenza.</li>
</ul>

<h3>Serie storiche italiane vs USA</h3>
<p>In modalita' storica il simulatore offre quattro <strong>preset</strong>, ciascuno tutto nella <strong>stessa valuta</strong>. Non e' un dettaglio: un rendimento in dollari "deflazionato" con l'inflazione italiana da' un rendimento reale sbagliato. E' il caso degli anni '70-'90, quando la lira si svalutava e l'inflazione italiana era molto piu' alta di quella americana. Tutte le serie arrivano al <strong>2025</strong>; il 2026 non e' incluso perche' l'anno non e' finito (un dato parziale, per esempio l'inflazione fino a ottobre, falserebbe il campionamento per anni interi).</p>
<ul>
<li><strong>MSCI World in EUR, pesi storici</strong> (default): l'indice <strong>MSCI World</strong> vero (rendimento lordo, dividendi reinvestiti), convertito in lire/euro coi cambi storici. E' pesato per capitalizzazione, quindi ogni anno usa il <strong>peso USA di quell'anno</strong>: circa due terzi nei primi anni '70, circa un terzo a fine anni '80, quando il Giappone superava il 40% dell'indice, e circa il 72% oggi. Nessun peso viene scelto col senno di poi. Limiti: l'indice e' nato il 31/03/1986 e gli anni precedenti sono un <em>back-test</em> MSCI; il rendimento e' lordo, mentre un ETF perde circa 0,3-0,6 punti l'anno tra ritenute sui dividendi e TER. Su 1970-2025, con inflazione ISTAT, il rendimento reale azionario e' circa il 5,9% annuo.</li>
<li><strong>Mix USA/resto del mondo a peso fisso</strong>: S&P 500 e MSCI World ex-USA con un <strong>peso USA</strong> che scegli tu (default 70%), ribilanciati ogni anno. Serve come analisi di sensibilita': con il 70% applicato a tutto il passato il risultato e' <strong>ottimista</strong> (6,3% reale su 1970-2025), con il 50% e' simile all'MSCI World vero.</li>
<li><strong>Italiano in EUR (ex-USA)</strong>: azioni <strong>MSCI World ex-USA</strong> (rendimento netto) e oro convertiti in lire/euro coi cambi storici di fine anno (Federal Reserve; lire convertite in euro al tasso fisso 1936,27). Escludendo gli USA e' lo scenario <strong>pessimista</strong> (4,6% reale su 1970-2025).</li>
<li><strong>Bogleheads classico in USD</strong>: S&P 500, Treasury 10y e CPI USA (1928-2025), oro dal 1971. E' la prospettiva di un americano: utile per confrontarsi con gli studi USA (Trinity), ma non contiene il rischio cambio di chi spende in euro.</li>
</ul>
<p><strong>Titoli di Stato italiani (BTP ~10 anni).</strong> Dal <strong>1970 al 2020</strong> sono rendimenti totali <strong>misurati</strong> (cedole piu' variazione di prezzo), presi dal <em>Jorda-Schularick-Taylor Macrohistory Database</em>, la base dati accademica sui rendimenti di lungo periodo (Jorda et al., "The Rate of Return on Everything", 2019). Negli anni '80 la serie usa titoli a 3-5 anni, perche' quelli piu' lunghi non erano quotati. Il 2021 e' una stima (rendimento e duration); il 2022-2025 usa come proxy un ETF BTP a 10 anni, con il TER aggiunto. Prima i BTP partivano dal 1991 ed erano stimati, e sottostimavano molto gli anni '90 (1993: 18% stimato contro 40% misurato). Ora il preset italiano copre il <strong>1970-2025</strong> anche con le obbligazioni, stagflazione degli anni '70 inclusa. Questi dati sono distribuiti con licenza CC BY-NC-SA 4.0 (uso non commerciale).</p>
<p><strong>Inflazione italiana.</strong> Media annua dei prezzi al consumo (World Bank, coerente con ISTAT NIC): 2024 +0,98% e 2025 +1,53%. Il valore 2024 prima era errato (2,4%) ed e' stato corretto.</p>
<p><strong>Anni abbinati, non mescolati.</strong> Ogni anno simulato pesca <em>un</em> anno storico e usa azioni, obbligazioni, oro e inflazione di <em>quell'</em>anno (in modalita' block bootstrap, blocchi di 5 anni consecutivi). Cosi' restano le correlazioni reali: il 2022 con azioni e bond in calo insieme, o gli anni di inflazione alta e rendimenti reali negativi. Le serie vengono ritagliate sulla <strong>finestra comune</strong> alle asset class che hai in portafoglio: con azioni e BTP i preset italiani usano il 1970-2025, con l'oro il 1971-2025. Il periodo usato e' indicato sotto al selettore dopo ogni simulazione.</p>
<p>Limiti da conoscere: 56 anni sono comunque pochi per rappresentare tutti i regimi di mercato, e una sola storia (quella effettivamente accaduta) non e' una previsione. Per questo ci sono il bootstrap ricentrato e la verifica per sottoperiodi descritti sopra. Il preset USA mostra storicamente tassi di successo piu' alti, ma risente del bias del "vincitore del 20° secolo": per uno stress test confronta sempre piu' preset.</p>
<p>Nella pagina <strong>Dati Storici</strong> trovi sia le serie originali in USD sia quelle convertite in lire/EUR, per vedere l'effetto del cambio anno per anno.</p>

<h3>Sensitivity analysis (tornado chart)</h3>
<p>Nella tab "Simulazione" del calcolatore trovi un <strong>tornado chart</strong> che risponde alla domanda: "quale leva del mio piano sposta di piu' l'ago?". Per ogni variabile chiave (rendimento atteso, inflazione, spese annue, contributo, eta' di pensione, withdrawal rate, aliquota fiscale) il sistema applica uno shock di ±10% e misura l'impatto sul portafoglio finale. Le barre sono ordinate per ampiezza decrescente: la prima e' la variabile piu' influente.</p>
<p>Filosofia: meglio capire <strong>quali ipotesi contano</strong> piuttosto che fidarsi di una probabilita' di successo a scatola chiusa. Se scopri che +1% di rendimento atteso aggiunge 8 anni di sostenibilita', sai dove concentrare il tuo controllo (asset allocation, costi gestione, fiscalita') invece di stressarti su variabili poco influenti.</p>
`
	},

	{
		id: 'dati-storici',
		number: 9,
		title: 'Dati Storici di Mercato',
		category: 'Calcoli e Simulazioni',
		icon: '📈',
		summary:
			"I dataset che alimentano le simulazioni: S&P 500 dal 1928, obbligazioni, oro, inflazione IT/US, CAPE e correlazioni. Perche' i dati storici contano.",
		appLink: '/dati-storici/',
		appLinkLabel: 'Esplora i dati storici',
		content: `
<h3>Perche' i dati storici contano</h3>
<p>Le proiezioni FIRE non nascono dal nulla: si appoggiano a <strong>quasi un secolo di dati di mercato</strong>. Sapere quanto hanno reso davvero azioni, obbligazioni e oro — e quanto sono stati volatili — ti aiuta a scegliere ipotesi di rendimento realistiche, senza illusioni ne' paure eccessive. Questa pagina raccoglie i dataset che alimentano la <strong>Simulazione Monte Carlo</strong> in modalita' storica (bootstrap) e ti lascia esplorarli liberamente.</p>

<h3>I dataset disponibili</h3>
<ul>
<li><strong>S&P 500</strong> — rendimenti totali annuali dal <strong>1928 al 2024</strong> (dividendi inclusi). E' la serie azionaria piu' lunga e affidabile: copre la Grande Depressione, la guerra, gli anni '70, le bolle e le crisi del 2008 e 2020.</li>
<li><strong>Obbligazioni USA</strong> — i Treasury, il "mattone" difensivo del portafoglio.</li>
<li><strong>Oro</strong> — bene rifugio, storicamente poco correlato ad azioni e obbligazioni.</li>
<li><strong>Inflazione USA</strong> e <strong>Inflazione Italia</strong> — perche' cio' che conta e' il <strong>rendimento reale</strong> (al netto dell'inflazione), e l'inflazione italiana ha una storia diversa da quella americana.</li>
<li><strong>Azioni Internazionali</strong> — per non ragionare solo sul mercato USA, che e' stato il piu' performante del secolo (attenzione al bias).</li>
<li><strong>CAPE Ratio</strong> (Shiller P/E) — il rapporto prezzo/utili corretto per il ciclo economico: quanto e' caro il mercato oggi rispetto alla sua storia.</li>
</ul>

<h3>Cosa puoi vedere per ogni serie</h3>
<ul>
<li><strong>Statistiche</strong>: media, deviazione standard (la misura della volatilita'), minimo e massimo con l'anno in cui sono avvenuti, numero di osservazioni e un indice di Sharpe approssimato.</li>
<li><strong>Rendimenti annuali</strong>: l'istogramma a barre verdi/rosse anno per anno, con zoom temporale.</li>
<li><strong>Rendimenti rolling</strong> a 1, 5, 10 e 20 anni: la media annualizzata su finestre mobili. E' il grafico piu' istruttivo per il FIRE (vedi sotto).</li>
<li><strong>Distribuzione</strong>: quanto spesso i rendimenti cadono in ciascuna fascia.</li>
<li><strong>Matrice di correlazione</strong> tra azioni USA, azioni internazionali, obbligazioni, oro, immobili e liquidita' (correlazioni di Pearson sui rendimenti reali 1970-2024).</li>
</ul>

<div class="example">
<strong>Cosa raccontano i numeri dell'S&P 500:</strong> nel lungo periodo l'azionario USA ha reso in media circa il <strong>10% nominale</strong> annuo, ma con una deviazione standard intorno al <strong>19-20%</strong>: un singolo anno puo' facilmente stare tra -10% e +30%. Il peggior anno della serie e' il <strong>1931 (-43,8%)</strong>, il migliore il <strong>1933 (+50%)</strong>. Ecco perche' un piano FIRE non puo' basarsi sul solo "rendimento medio": deve reggere anche le sequenze peggiori.
</div>

<h3>Rolling returns: il grafico che sfata i miti</h3>
<p>I rendimenti rolling mostrano una verita' fondamentale: <strong>piu' lungo e' l'orizzonte, piu' i rendimenti si stabilizzano</strong>. Su 1 anno l'azionario e' una montagna russa; su 20 anni le finestre storiche sono quasi tutte positive in termini reali. Questo giustifica un'allocazione azionaria alta in fase di accumulo e spiega perche' il <strong>rischio sequenza</strong> (capitolo successivo) si concentra nei primi anni di prelievo.</p>

<h3>A cosa servono nel resto dell'app</h3>
<p>Questi stessi dati alimentano il <strong>bootstrap</strong> della Simulazione Monte Carlo: invece di generare rendimenti da una distribuzione teorica, il motore "pesca" anni reali dalla storia, preservandone code e comportamenti estremi. Le correlazioni tra asset class, inoltre, sono la ragione per cui diversificare (azioni + obbligazioni + oro) riduce la volatilita' complessiva senza sacrificare troppo il rendimento.</p>

<div class="tip">
<strong>Consiglio:</strong> confronta l'inflazione italiana con quella USA prima di fissare l'ipotesi di inflazione nel Calcolatore. E guarda il CAPE: quando e' molto sopra la sua media storica, e' prudente usare un tasso di prelievo (SWR) piu' conservativo, perche' valutazioni alte hanno storicamente preceduto rendimenti decennali piu' bassi.
</div>

<div class="warning">
<strong>Attenzione:</strong> "i rendimenti passati non sono garanzia di rendimenti futuri" non e' solo una formula di rito. I dati USA sopravvalutano probabilmente il futuro (survivorship bias: gli USA sono stati il mercato vincente del '900). Usa i dati storici come <strong>range di plausibilita'</strong>, non come promessa.
</div>
`
	},

	{
		id: 'rischio-sequenza-rendimenti',
		number: 10,
		title: 'Rischio Sequenza dei Rendimenti',
		category: 'Calcoli e Simulazioni',
		icon: '📉',
		summary:
			'Il rischio numero uno per chi va in FIRE: come i rendimenti dei primi anni possono fare o rompere il tuo piano.',
		content: `
<h3>Il Rischio Più Insidioso</h3>
<p>Il <strong>rischio sequenza dei rendimenti</strong> (Sequence of Returns Risk) è il fatto che l'<strong>ordine</strong> in cui si verificano i rendimenti conta enormemente quando stai prelevando dal portafoglio. Due persone con lo stesso rendimento medio su 30 anni possono avere risultati radicalmente diversi se una ha rendimenti negativi all'inizio e l'altra alla fine.</p>

<p>In fase di accumulo questo rischio non esiste: se il mercato crolla mentre stai investendo, stai comprando a sconto. Ma in fase di decumulo (prelievo), un crollo nei primi 3-5 anni è devastante perché stai vendendo a prezzi bassi per finanziare le spese, riducendo il capitale che dovrebbe generare la ripresa successiva.</p>

<div class="example">
<strong>Esempio drammatico:</strong><br><br>
<strong>Scenario A</strong> — Rendimenti: +20%, +15%, +10%, -30%, -20% (media: -1%/anno)<br>
Portafoglio 600.000€, prelievo 24.000€/anno:<br>
Anno 1: 600K × 1,20 - 24K = 696K<br>
Anno 2: 696K × 1,15 - 24K = 776K<br>
Anno 3: 776K × 1,10 - 24K = 830K<br>
Anno 4: 830K × 0,70 - 24K = 557K<br>
Anno 5: 557K × 0,80 - 24K = <strong>422K</strong><br><br>

<strong>Scenario B</strong> — Stessi rendimenti in ordine inverso: -20%, -30%, +10%, +15%, +20%<br>
Anno 1: 600K × 0,80 - 24K = 456K<br>
Anno 2: 456K × 0,70 - 24K = 295K<br>
Anno 3: 295K × 1,10 - 24K = 301K<br>
Anno 4: 301K × 1,15 - 24K = 322K<br>
Anno 5: 322K × 1,20 - 24K = <strong>362K</strong><br><br>
Stessa media, <strong>60.000€ di differenza</strong>! E nello scenario B il portafoglio è entrato in una spirale pericolosa.
</div>

<h3>I Primi 5 Anni Sono Critici</h3>
<p>Gli studi dimostrano che i rendimenti dei <strong>primi 5-10 anni</strong> di pensionamento determinano in larga misura il successo o il fallimento del piano. Se il mercato è favorevole all'inizio, il portafoglio acquista un "cuscinetto" che lo rende resiliente anche a crolli successivi. Se il mercato crolla all'inizio, il portafoglio potrebbe non riprendersi mai.</p>

<h3>Strategie di Protezione</h3>

<h3>1. Il Bond Tent (Tenda Obbligazionaria)</h3>
<p>Aumenta la quota obbligazionaria nei 5 anni prima e dopo il FIRE, poi riducila gradualmente:</p>
<ul>
<li>5 anni prima del FIRE: passa da 80/20 a 60/40</li>
<li>Al momento del FIRE: 50/50 o 40/60</li>
<li>Nei 10 anni successivi: torna gradualmente a 60/40 o 70/30</li>
</ul>
<p>Questo riduce la volatilità nel periodo più critico.</p>

<h3>2. Cash Buffer (Cuscinetto di Liquidità)</h3>
<p>Mantieni 2-3 anni di spese in liquidità (conti deposito, BOT). Quando il mercato crolla, prelevi dalla liquidità anziché vendere investimenti in perdita. Quando il mercato sale, ripristini la liquidità.</p>

<div class="example">
<strong>Cash Buffer in pratica:</strong><br>
Spese annue: 24.000€. Cash buffer: 48.000€ (2 anni).<br>
Il mercato perde il 35% nel primo anno di FIRE.<br>
Invece di vendere ETF a -35%, usi il cash buffer per 1-2 anni.<br>
Quando il mercato si riprende (mediamente entro 2-3 anni), torni a prelevare dal portafoglio e ripristini il buffer.
</div>

<h3>3. Spesa Flessibile</h3>
<p>La strategia più potente: riduci le spese del 10-20% quando il mercato scende significativamente (>20%). In Italia questo potrebbe significare:</p>
<ul>
<li>Rinunciare alle vacanze costose per un anno</li>
<li>Ridurre le cene fuori</li>
<li>Rimandare acquisti non essenziali</li>
<li>Sfruttare di più la sanità pubblica anziché quella privata</li>
</ul>

<h3>4. Reddito Part-Time (BaristaFIRE)</h3>
<p>Avere la possibilità di guadagnare anche solo 500-1.000€/mese nei primi anni riduce enormemente il rischio sequenza. Non devi lavorare a tempo pieno: lezioni private, consulenze, hobby monetizzabili.</p>

<div class="tip">
<strong>Consiglio:</strong> La combinazione migliore è bond tent + cash buffer + flessibilità di spesa. Insieme, queste tre strategie possono aumentare il tasso di successo dal 90% al 98%+ anche con un tasso di prelievo del 4%.
</div>

<div class="warning">
<strong>Attenzione:</strong> Non fare FIRE in un anno di massimi storici di mercato senza protezioni. Se il CAPE ratio è sopra 30 e non hai un cash buffer, valuta di lavorare 1-2 anni in più o di iniziare con un tasso di prelievo più basso (3-3,5%).
</div>
`
	},

	{
		id: 'inflazione-potere-acquisto',
		number: 11,
		title: "Inflazione e Potere d'Acquisto",
		category: 'Calcoli e Simulazioni',
		icon: '📈',
		summary:
			"Come l'inflazione erode il patrimonio nel tempo. Lezioni dalla storia italiana e strategie di protezione.",
		content: `
<h3>Il Nemico Silenzioso</h3>
<p>L'inflazione è l'aumento generalizzato dei prezzi nel tempo. Con un'inflazione del 2% annuo, il potere d'acquisto di 1.000€ si dimezza in 35 anni. Con il 3%, in soli 23 anni. Per chi pianifica un pensionamento di 40-50 anni, l'inflazione è un rischio esistenziale.</p>

<p>24.000€ annui oggi, con un'inflazione media del 2%, equivarranno al potere d'acquisto di soli <strong>14.600€</strong> tra 25 anni e <strong>10.900€</strong> tra 40 anni.</p>

<h3>L'Inflazione in Italia: Una Storia Turbolenta</h3>
<p>L'Italia ha avuto periodi di inflazione estrema che gli italiani più giovani non ricordano:</p>

<ul>
<li><strong>Anni '70</strong> — Inflazione a due cifre: 12-21% annuo. Chi aveva risparmi in liquidità fu devastato.</li>
<li><strong>1980</strong> — Picco del 21,2%. I BOT rendevano il 16% ma il rendimento reale era negativo!</li>
<li><strong>Anni '90</strong> — Graduale discesa dal 6% al 2% con l'avvicinamento all'euro.</li>
<li><strong>2000-2020</strong> — Inflazione bassissima, spesso sotto l'1%. Ha creato una falsa sensazione di sicurezza.</li>
<li><strong>2022-2023</strong> — Ritorno brusco al 6-8%, shock per molti investitori e pensionati.</li>
</ul>

<div class="example">
<strong>L'impatto reale:</strong><br>
Una famiglia italiana che nel 1975 aveva 100 milioni di lire in un conto corrente, nel 1985 si ritrovava con un potere d'acquisto equivalente a circa 25 milioni. Il 75% del patrimonio era evaporato, pur avendo nominalmente lo stesso importo.
</div>

<h3>Come l'Inflazione Impatta il Piano FIRE</h3>
<p>L'inflazione agisce su tre livelli:</p>
<ol>
<li><strong>Aumenta le spese future</strong> — Le tue spese crescono ogni anno. 24.000€ oggi diventano 29.000€ tra 10 anni con inflazione al 2%.</li>
<li><strong>Riduce i rendimenti reali</strong> — Se il portafoglio rende il 7% nominale e l'inflazione è al 3%, il rendimento reale è solo il 4%.</li>
<li><strong>Alza il FIRE Number nel tempo</strong> — Se calcoli il FIRE Number oggi ma lo raggiungi tra 15 anni, l'inflazione lo avrà gonfiato significativamente.</li>
</ol>

<h3>Strategie di Protezione</h3>

<h3>1. Azioni come Protezione Naturale</h3>
<p>Le azioni sono la migliore protezione dall'inflazione a lungo termine. Le aziende aumentano i prezzi con l'inflazione, quindi i profitti (e i corsi azionari) tendono a salire. Rendimento storico reale delle azioni globali: circa 5-7% annuo, già al netto dell'inflazione.</p>

<h3>2. Obbligazioni Indicizzate all'Inflazione</h3>
<p>In Italia abbiamo strumenti specifici:</p>
<ul>
<li><strong>BTP Italia</strong> — Indicizzati all'inflazione italiana (FOI). Cedola reale + adeguamento del capitale. Tassazione agevolata al 12,5%.</li>
<li><strong>BTP€i</strong> — Indicizzati all'inflazione europea (HICP). Stessa tassazione agevolata.</li>
<li><strong>ETF su TIPS</strong> — Obbligazioni USA indicizzate all'inflazione. Tassazione al 26%.</li>
</ul>

<h3>3. Rendimenti Reali, Non Nominali</h3>
<p>Ragiona sempre in termini <strong>reali</strong> (al netto dell'inflazione). Se il tuo portafoglio rende il 7% nominale:</p>
<ul>
<li>Con inflazione 2%: rendimento reale ~5%</li>
<li>Con inflazione 4%: rendimento reale ~3%</li>
<li>Con inflazione 6%: rendimento reale ~1% (quasi nulla!)</li>
</ul>

<h3>4. Diversificazione Internazionale</h3>
<p>L'inflazione italiana potrebbe divergere da quella globale. Investire globalmente protegge da scenari di inflazione specificamente italiana (come negli anni '70).</p>

<div class="tip">
<strong>Come il calcolatore dell'app gestisce l'inflazione:</strong> il <strong>Calcolatore FIRE</strong> lavora in <em>termini nominali</em>. Inserisci il rendimento e l'inflazione separatamente come parametri. L'app:
<ul>
<li>Inflaziona automaticamente contributi, spese e pensione INPS anno per anno</li>
<li>Mostra una <strong>linea rossa "Target FIRE" crescente</strong> nel grafico: se l'inflazione è alta, il target "scappa" visibilmente verso l'alto</li>
<li>Calcola gli "Anni al FIRE" confrontando il portafoglio nominale con il target inflazionato dell'anno</li>
<li>Nel tooltip del grafico, quando l'inflazione è &gt; 0, trovi anche il valore del portafoglio convertito in <em>euro di oggi</em></li>
</ul>
Sposta lo slider <strong>Inflazione</strong> da 2% a 6% per vedere chiaramente l'impatto sulla sostenibilità del piano.
</div>

<div class="warning">
<strong>Attenzione al rendimento reale negativo:</strong> se il rendimento nominale è inferiore all'inflazione (es. 7% vs 10%), il potere d'acquisto del portafoglio <strong>diminuisce</strong> nel tempo anche se il valore nominale cresce. Il Coast FIRE in questi scenari diventa irraggiungibile senza nuovi contributi. Non sottovalutare l'inflazione settoriale: i costi sanitari tendono a crescere più dell'inflazione media, e l'energia può avere picchi improvvisi come nel 2022.
</div>
`
	},

	{
		id: 'scenari',
		number: 12,
		title: 'Scenari Salvati e Confronto',
		category: 'Calcoli e Simulazioni',
		icon: '🗂️',
		summary:
			"Salva, duplica e confronta fino a 4 scenari FIRE. Ideale per rispondere alle domande 'e se...?': FIRE a 45 vs 50, con o senza vendita immobile.",
		appLink: '/scenari/',
		appLinkLabel: 'Gestisci gli scenari',
		content: `
<h3>A cosa servono gli scenari salvati</h3>
<p>Il Calcolatore ti da' una fotografia con i parametri attuali. Ma la vera domanda del FIRE e' "<strong>e se...?</strong>": e se andassi in pensione a 50 invece che a 45? E se vendessi la seconda casa? E se il mercato rendesse il 5% invece del 7%? La pagina <strong>Scenari Salvati</strong> ti permette di congelare queste varianti, dare loro un nome e <strong>confrontarle fianco a fianco</strong> senza perdere i dati.</p>

<h3>Come funziona</h3>
<p>Ogni scenario parte da un <strong>profilo</strong> esistente e vi applica degli <strong>scostamenti</strong> (override): ad esempio spese in FIRE diverse, eta' di pensionamento diversa, o parametri di simulazione (tasso di prelievo, allocazione azionaria, rendimento atteso, inflazione) modificati. Il profilo originale resta intatto: lo scenario e' una "variazione sul tema".</p>
<ul>
<li><strong>Tipo</strong>: puoi etichettare ogni scenario come <em>Ottimistico</em>, <em>Pessimistico</em>, <em>Personalizzato</em> o <em>Storico</em>, cosi' lo distingui a colpo d'occhio.</li>
<li><strong>Duplica</strong>: crei una copia di uno scenario per modificarne un solo parametro e isolarne l'effetto.</li>
<li><strong>Esegui simulazione</strong>: ogni scenario puo' lanciare una <strong>Monte Carlo in modalita' storica</strong> (nel Web Worker, senza bloccare la UI). Il risultato — tasso di successo, valore mediano finale, numero di iterazioni — viene <strong>salvato</strong> e mostrato sulla card.</li>
<li><strong>Confronta</strong>: seleziona da 2 a <strong>4 scenari</strong> e apri il confronto affiancato.</li>
</ul>

<div class="example">
<strong>Esempio "FIRE a 45 vs 50":</strong> duplichi lo scenario base e nella copia porti l'eta' di pensionamento da 45 a 50. Esegui entrambe le simulazioni: magari scopri che a 45 il tasso di successo e' 78%, mentre a 50 sale al 94%. Quei 5 anni di lavoro in piu' comprano un margine di sicurezza enorme — ora e' un dato, non una sensazione.
</div>

<div class="example">
<strong>Esempio "con/senza vendita immobile":</strong> uno scenario tiene la seconda casa (illiquida, ma con affitto), l'altro la vende trasformandola in portafoglio investito. Confrontando tasso di successo e patrimonio mediano finale vedi quale strada regge meglio ai ribassi di mercato.
</div>

<h3>Scenari vs Confronto profili</h3>
<p>Sono strumenti complementari: gli <strong>scenari</strong> confrontano varianti di uno stesso piano (stesso profilo, parametri diversi) e ne misurano la robustezza con la Monte Carlo; il <strong>Confronto profili</strong> (capitolo successivo) confronta due <strong>profili diversi</strong> su un pannello di metriche. Usa gli scenari per lo stress test, il confronto profili per il "chi e' messo meglio".</p>

<div class="tip">
<strong>Consiglio:</strong> tieni sempre almeno tre scenari — uno "Base" (ipotesi realistiche), uno "Pessimistico" (SWR 3%, rendimento 5%, inflazione 3%) e uno "Ottimistico". Se il piano regge anche nel pessimistico, puoi dormire tranquillo.
</div>

<div class="warning">
<strong>Attenzione:</strong> eliminando uno scenario si cancellano anche i risultati delle simulazioni associate. Gli scenari (come tutto il resto) vivono solo sul tuo dispositivo (IndexedDB): fai un backup dalle Impostazioni se non vuoi perderli cambiando browser.
</div>
`
	},

	{
		id: 'confronto-profili',
		number: 13,
		title: 'Confronto tra Profili',
		category: 'Calcoli e Simulazioni',
		icon: '⚖️',
		summary:
			"Metti due profili fianco a fianco su ~16 metriche, con grafico overlay e differenze chiave automatiche. Utile per 'io vs coniuge' o 'oggi vs piano alternativo'.",
		appLink: '/confronto-profili/',
		appLinkLabel: 'Confronta due profili',
		content: `
<h3>Due profili, fianco a fianco</h3>
<p>Se hai creato piu' di un profilo finanziario, la pagina <strong>Confronto profili</strong> li mette a confronto diretto. E' pensata per rispondere a domande come "<strong>io o il mio coniuge siamo messi meglio?</strong>", "<strong>quanto cambia il mio FIRE se aspetto 5 anni?</strong>" oppure "<strong>single o coppia con figli?</strong>".</p>

<h3>Cosa confronta</h3>
<p>Scegli un <strong>Profilo A</strong> (blu) e un <strong>Profilo B</strong> (rosso). L'app calcola per entrambi e mostra una tabella con circa <strong>16 metriche</strong>, tra cui:</p>
<ul>
<li><strong>FIRE Number</strong> (quello ridotto da pensione e altri redditi) e <strong>FIRE Number classico</strong> (spese / 4%)</li>
<li><strong>Patrimonio</strong> netto totale, liquido e illiquido</li>
<li><strong>Anni al FIRE</strong> e <strong>tasso di risparmio</strong></li>
<li><strong>Eta' FIRE target</strong>, <strong>eta' pensione INPS</strong> e <strong>pensione mensile stimata</strong></li>
<li><strong>Numero di figli</strong> e <strong>costo totale</strong> residuo per i figli</li>
<li><strong>Mutuo</strong> (presenza e capitale residuo)</li>
<li><strong>Spese annuali</strong> e <strong>spese in FIRE</strong></li>
</ul>
<p>Ogni riga ha una colonna <strong>&Delta;</strong> (delta) colorata <strong>dal punto di vista del Profilo A</strong>: verde se A e' messo meglio su quella metrica, rosso se e' meglio B, grigio per le metriche neutre (es. eta' pensione, numero figli).</p>

<h3>Grafico e differenze chiave</h3>
<p>Sotto la tabella trovi un <strong>grafico overlay</strong> che sovrappone la proiezione del portafoglio dei due profili anno per anno (con i rispettivi contributi, rendimento, inflazione, pensione, figli e mutuo). Infine un riquadro <strong>"Differenze chiave"</strong> estrae automaticamente le <strong>3 metriche</strong> in cui i due profili divergono di piu' in termini relativi, spiegandole a parole.</p>

<div class="example">
<strong>Esempio "oggi vs piano alternativo":</strong> il Profilo A sei tu oggi (FIRE a 50, spese 24.000€); il Profilo B e' una versione con spese tagliate a 20.000€ e 300€/mese di risparmio in piu'. Il confronto mostra che B abbassa il FIRE Number di circa 100.000€ e anticipa il FIRE di alcuni anni: le differenze chiave lo evidenziano subito.
</div>

<div class="tip">
<strong>Consiglio:</strong> per confrontare "te oggi vs te tra qualche anno" non serve invecchiare il profilo a mano: crea un secondo profilo con i parametri futuri attesi (stipendio piu' alto, patrimonio cresciuto) e mettili a confronto. Per lo stress test dello <em>stesso</em> piano contro i crash, usa invece gli <strong>Scenari</strong> e la Monte Carlo.
</div>

<div class="warning">
<strong>Attenzione:</strong> servono <strong>almeno due profili</strong> salvati. Se ne hai uno solo, crea il secondo dalla pagina Profilo (anche duplicando il primo e cambiando pochi campi).
</div>
`
	},

	// ============================================================
	// CATEGORY: Fiscalità Italiana (Steps 14-18)
	// ============================================================
	{
		id: 'fiscalita-italiana',
		number: 14,
		title: 'Fiscalità Italiana per Investitori',
		category: 'Fiscalità Italiana',
		icon: '🏛️',
		summary:
			'Tutto sulla tassazione degli investimenti in Italia: regime amministrato vs dichiarativo, ETF, BTP, minus e plusvalenze.',
		appLink: '/calcolatore/',
		appLinkLabel: 'Calcola con le Tasse Italiane',
		content: `
<h3>Il Sistema Fiscale Italiano sugli Investimenti</h3>
<p>La fiscalità italiana sugli investimenti è complessa ma offre anche alcune opportunità. Capirla è fondamentale per ottimizzare il percorso FIRE. L'aliquota base è del <strong>26%</strong> su capital gain e dividendi, ma ci sono importanti eccezioni.</p>

<h3>Regime Amministrato vs Dichiarativo</h3>
<p><strong>Regime Amministrato</strong> (il più comune in Italia):</p>
<ul>
<li>Il broker/banca calcola e paga le tasse per te</li>
<li>Tassazione alla fonte su ogni operazione</li>
<li>Nessun obbligo dichiarativo aggiuntivo per i redditi da capitale</li>
<li>Gestione automatica delle minusvalenze (compensazione)</li>
<li>Broker italiani: Directa, Fineco, Banca Sella</li>
</ul>

<p><strong>Regime Dichiarativo</strong>:</p>
<ul>
<li>Tu calcoli e dichiari le tasse nel modello 730/Redditi PF</li>
<li>Tassazione posticipata al momento della dichiarazione</li>
<li>Necessario con broker esteri (Interactive Brokers, DEGIRO, Trade Republic)</li>
<li>Compilazione del quadro RW (monitoraggio fiscale), RT, RM, RL</li>
<li>Vantaggio: posticipo del pagamento. Svantaggio: complessità, rischio errori, costo commercialista (200-500€/anno)</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Per la maggior parte delle persone, il regime amministrato con un broker italiano come Directa è la scelta migliore. Commissioni competitive (0€ su molti ETF in PAC), nessuna complessità fiscale, compensazione automatica delle minusvalenze. Il risparmio di tempo e stress vale più di eventuali piccoli vantaggi del dichiarativo.
</div>

<h3>Tassazione per Tipo di Strumento</h3>

<p><strong>ETF e Fondi:</strong></p>
<ul>
<li>Capital gain: <strong>26%</strong></li>
<li>Dividendi: <strong>26%</strong></li>
<li><strong>IMPORTANTE:</strong> I capital gain degli ETF sono classificati come "redditi di capitale", NON come "redditi diversi". Questo significa che <strong>non possono compensare le minusvalenze</strong> generate da altri strumenti. È una delle peculiarità più penalizzanti della fiscalità italiana.</li>
<li>ETF con sottostante in titoli di Stato: parte del gain è tassata al 12,5% (il broker calcola la quota esatta)</li>
</ul>

<p><strong>Titoli di Stato (BTP, BOT, CTZ, CCT):</strong></p>
<ul>
<li>Cedole e capital gain: <strong>12,5%</strong></li>
<li>Questo vale per titoli di Stato italiani ed europei (white list)</li>
<li>Vantaggio enorme rispetto al 26%: su 10.000€ di gain, risparmi 1.350€</li>
</ul>

<p><strong>Azioni singole e obbligazioni corporate:</strong></p>
<ul>
<li>Capital gain: <strong>26%</strong> (classificato come "redditi diversi", può compensare minusvalenze)</li>
<li>Dividendi: <strong>26%</strong></li>
</ul>

<h3>Minusvalenze e Compensazione</h3>
<p>Le minusvalenze (perdite realizzate) possono essere usate per compensare le plusvalenze future, riducendo le tasse. Ma attenzione:</p>
<ul>
<li>Le minusvalenze scadono dopo <strong>4 anni</strong></li>
<li>Possono compensare solo "redditi diversi" (azioni, obbligazioni singole, certificati, ETC), <strong>NON redditi di capitale</strong> (ETF, fondi)</li>
<li>Questo è il motivo per cui vendere un ETF in perdita non genera minusvalenze utili per compensare futuri gain sugli ETF</li>
</ul>

<div class="example">
<strong>Esempio di inefficienza fiscale:</strong><br>
Hai una minusvalenza di 5.000€ da un'azione venduta in perdita.<br>
Vendi un ETF con 5.000€ di plusvalenza.<br>
Risultato: paghi comunque 1.300€ di tasse sull'ETF (26% di 5.000€). La minusvalenza dell'azione NON compensa il gain dell'ETF!<br><br>
Per compensare, dovresti vendere un'azione o un'obbligazione singola con 5.000€ di plusvalenza.
</div>

<div class="warning">
<strong>Attenzione:</strong> Se hai un broker estero (DEGIRO, Interactive Brokers, Trade Republic), sei obbligato al regime dichiarativo. Devi compilare il quadro RW per il monitoraggio fiscale anche se non hai fatto operazioni. La multa per omessa dichiarazione va dal 3% al 15% del valore degli investimenti. Non sottovalutare questo obbligo!
</div>

<h3>Confronto contenitori fiscali (pagina /contenitori)</h3>
<p>Nella voce navbar <strong>Contenitori fiscali</strong> trovi uno strumento "what-if" che confronta a parita' di contributo mensile e orizzonte temporale i 4 principali contenitori italiani: <strong>ETF/azioni, fondo pensione, TFR, BTP</strong>. Per ognuno vedi:</p>
<ul>
<li>Contributi totali versati nel periodo</li>
<li>Rendimenti lordi accumulati</li>
<li>Tasse pagate (durante l'accumulo e all'uscita)</li>
<li>Beneficio fiscale da deduzione (solo fondo pensione)</li>
<li><strong>Netto finale</strong> dopo tutte le imposte</li>
</ul>
<p>Il "vincitore" non e' sempre lo stesso: dipende dall'aliquota IRPEF marginale (piu' alta = piu' conviene il FP per la deduzione), dalla durata (oltre 20 anni il FP tende a prevalere grazie alla riduzione della tassazione sulla prestazione fino al 9%), e dal profilo di rischio.</p>

<h3>Compensazione minusvalenze (funzioni disponibili)</h3>
<p>L'engine include le funzioni <code>applyCapitalLossOffset</code> e <code>addCapitalLoss</code> in <code>tax-italy.ts</code>, che rispettano la regola dei 4 anni di scadenza, l'ordine FIFO e la peculiarità italiana per cui le plusvalenze su ETF (redditi di capitale) <strong>non</strong> compensano le minusvalenze (redditi diversi). Sono testate e usabili per analisi what-if puntuali. <strong>Nota di trasparenza:</strong> non sono ancora applicate automaticamente nella proiezione anno-per-anno, che usa un rendimento medio sempre positivo e quindi non realizza minusvalenze; il loro collegamento al decumulo per-container è in roadmap.</p>

<h3>Aliquota capital gain "blended" e novità fiscali 2026</h3>
<p>Il calcolatore non usa più un'unica aliquota fissa sui rendimenti: la calcola come <strong>media ponderata sulla composizione</strong> del portafoglio (<code>blendedCapitalGainsRate</code>). Così un 60/40 azioni/BTP, o un mix con BFP, paga l'aliquota reale e non un valore di comodo. Le aliquote per classe:</p>
<ul>
<li><strong>Azioni/ETF/obbligazioni/CD/oro</strong>: 26%</li>
<li><strong>BFP e titoli di stato</strong>: 12,5% — e i <strong>BFP sono esenti dall'imposta di bollo</strong> 0,2% (esclusi dalla base nel calcolo patrimoniale)</li>
<li><strong>Cripto-attività</strong>: <strong>33% dal 1/1/2026</strong> (Legge di Bilancio 2025/2026; le e-money/stablecoin in euro restano al 26%, franchigia 2.000€ abolita dal 2025)</li>
</ul>
<p>La stessa aliquota blended alimenta dashboard, confronto profili, scenari di rischio e il report PDF (prima usavano un 26% fisso, incoerente con le tue ipotesi).</p>

<h3>Monte Carlo coerente col deterministico</h3>
<p>Il Monte Carlo ora <strong>tassa il capital gain sui rendimenti positivi</strong> con la stessa aliquota della proiezione deterministica (prima applicava solo bollo/IVAFE, lasciando i rendimenti lordi): il "ventaglio" di esiti non è più sistematicamente più ottimista della proiezione. Anche l'esenzione bollo dei BFP è applicata in entrambi i motori.</p>

<h3>Pensione INPS: adeguamento alla speranza di vita 2027-2028</h3>
<p>Dopo il blocco fino al 2026, i requisiti tornano ad adeguarsi (decreto direttoriale 19/12/2025): <strong>+1 mese dal 2027</strong> e <strong>+3 mesi dal 2028</strong>. La vecchiaia passa da 67 a 67 anni e 1 mese (2027) e 67 e 3 mesi (2028); l'anticipata da 42a10m/41a10m a 43a1m/42a1m. La stima dell'età di pensione tiene conto dell'anno di decorrenza, così il "ponte" FIRE→pensione non è più sottostimato per chi va in pensione dopo il 2026. L'adeguamento vale anche per la pensione anticipata contributiva: 64 anni e 1 mese nel 2027, 64 e 3 mesi dal 2028 (circolare INPS 28/2026). L'app arrotonda all'anno intero successivo, quindi mostra 65 anni.</p>
<p><strong>Quota 64 non è inclusa:</strong> la misura sperimentale della Legge di Bilancio 2027 riguarda solo chi ha maturato 64 anni e 39 anni di contributi (38 per le donne) entro il 31/12/2026, con domanda entro il 30/4/2027.</p>

<h3>Stop dei contributi INPS all'età FIRE</h3>
<p>Chi punta al FIRE smette di lavorare (e di versare all'INPS) <strong>molto prima</strong> della pensione. Il simulatore INPS (in <em>Profilo → Pensione</em>) ha ora un toggle <strong>"Interrompi i contributi INPS all'età FIRE"</strong>: quando attivo, i versamenti si fermano alla fine del lavoro e nel <strong>gap</strong> fino alla pensione il montante <strong>si rivaluta soltanto</strong>, senza nuovi contributi. È <strong>attivo di default</strong> quando l'età FIRE precede quella pensionabile. Disattivandolo torni all'ipotesi (ottimistica) di lavoro continuato fino a 67. La differenza è tutt'altro che trascurabile: per un FIRE anticipato di 10-15 anni può valere <strong>centinaia di euro/mese</strong> di pensione lorda in meno. Il calcolatore mostra il confronto esplicito tra le due ipotesi.</p>

<h3>Pannello "Ipotesi attive": basta black box</h3>
<p>Sopra al calcolatore trovi adesso un pannello "Ipotesi attive" che mostra <strong>tutti</strong> i parametri normativi/fiscali che il calcolatore sta applicando in questo momento: scaglioni IRPEF, capital gain, bollo titoli, IVAFE, cedolare secca, INPS, fondo pensione, addizionali. Ogni numero del calcolatore puo' essere ricondotto a una delle aliquote del pannello.</p>
<p>Puoi scegliere tra preset:</p>
<ul>
<li><strong>Normativa 2027 (default)</strong>: IRPEF a 3 scaglioni, fondo pensione con deduzione 5.300€, massimale INPS 2027. L'aliquota del 33% arriva a 55.000€ <strong>solo nel 2027</strong> (L. 242/2026): il calcolatore applica il risparmio, al massimo 500€, a quell'anno e torna a 50.000€ dal 2028</li>
<li><strong>Normativa 2026</strong>: le regole dell'anno precedente, per confronto</li>
<li><strong>Pre-riforma 2023</strong>: 4 scaglioni storici (utile per riconciliare CUD vecchi)</li>
<li><strong>Ipotesi flat 23/33</strong>: scenario speculativo per stress test fiscale</li>
</ul>
<p>Cliccando "Modifica" puoi creare un set <em>Personalizzato</em> alterando le aliquote che ti interessano. Cosi' puoi rispondere a domande tipo: "se l'IRPEF salisse al 28% sul primo scaglione, il mio FIRE Number cambia di quanto?".</p>
<p>In modalità <em>Modifica</em>, nella sezione <strong>Addizionali</strong>, trovi un <strong>selettore della regione</strong> che precompila l'<strong>addizionale regionale</strong> con un valore indicativo per la tua regione, invece della media nazionale. Sono valori <strong>indicativi</strong>: le regioni applicano scaglioni propri e soglie di esenzione, e i valori cambiano per anno e reddito, quindi verifica sempre la delibera della tua regione; restano comunque sovrascrivibili a mano. L'<strong>addizionale comunale</strong> (che varia per singolo comune) va impostata a parte.</p>

<h3>Bollo titoli e IVAFE: l'erosione silenziosa</h3>
<p>Su ogni euro investito in deposito titoli paghi annualmente lo <strong>0,2% di bollo titoli</strong> (su broker italiani) o l'equivalente <strong>IVAFE 0,2%</strong> (su broker esteri tipo Interactive Brokers, Trade Republic, Degiro). Su un patrimonio FIRE da 500.000€ sono <strong>1.000€/anno</strong>; su 1M€ sono <strong>2.000€/anno</strong>: niente affatto un dettaglio. Il calcolatore ora applica queste imposte patrimoniali ogni anno della proiezione, e la quota "estera" e' configurabile via il campo <code>foreignBrokerShare</code> del profilo (per chi tiene il portafoglio su IBKR / TR / Degiro).</p>

<h3>Cedolare secca vs IRPEF sugli affitti</h3>
<p>Il modulo <code>compareRentalTax</code> in <code>tax-italy.ts</code> confronta per ogni canone di locazione due regimi:</p>
<ul>
<li><strong>Cedolare secca 21%</strong> (canone libero): aliquota piatta sostitutiva di IRPEF + addizionali + bollo registro. Niente deduzioni.</li>
<li><strong>IRPEF ordinaria</strong>: il 95% del canone si somma agli altri redditi, segue lo scaglione marginale, paga regionale e comunale.</li>
</ul>
<p>Il "vincitore" dipende dal tuo reddito complessivo: con basso reddito (scaglione al 23%) la cedolare conviene quasi sempre; con redditi alti (43%) la convenienza e' netta. Il modulo restituisce anche il risparmio annuo della scelta migliore.</p>
`
	},

	{
		id: 'fondi-pensione-tfr',
		number: 15,
		title: 'Fondi Pensione e TFR',
		category: 'Fiscalità Italiana',
		icon: '🏦',
		summary:
			'I vantaggi fiscali dei fondi pensione, le 5 nuove strategie di erogazione 2026 (rendita vitalizia, durata definita, prelievi liberi, frazionata, capitale fino al 50%), TFR, RITA e extradeducibilità.',
		appLink: '/fondo-pensione/',
		appLinkLabel: 'Vai al Simulatore Fondo Pensione',
		content: `
<h3>Il Pilastro Nascosto del FIRE Italiano</h3>
<p>I <strong>fondi pensione complementari</strong> sono probabilmente lo strumento più sottovalutato dagli aspiranti FIRE italiani. Offrono vantaggi fiscali che nessun altro investimento può eguagliare, e possono essere una componente strategica fondamentale del piano di pensionamento anticipato.</p>

<h3>I Tre Vantaggi Fiscali</h3>

<h3>1. Deducibilità dei Contributi</h3>
<p>I contributi al fondo pensione (fino a <strong>5.300€ annui</strong>) sono deducibili dal reddito imponibile IRPEF. Il risparmio fiscale dipende dalla tua aliquota marginale:</p>
<ul>
<li>Aliquota marginale <strong>23%</strong> (redditi fino a 28.000€): risparmi <strong>1.219€/anno</strong></li>
<li>Aliquota marginale <strong>33%</strong> (redditi 28.000-50.000€): risparmi <strong>1.749€/anno</strong></li>
<li>Aliquota marginale <strong>43%</strong> (redditi oltre 50.000€): risparmi <strong>2.279€/anno</strong></li>
</ul>
<p>Questo è un rendimento immediato e garantito! Chi ha un'aliquota del 43% ottiene un "rendimento" istantaneo del 43% sul contributo.</p>

<h3>2. Tassazione Agevolata sui Rendimenti</h3>
<p>I rendimenti del fondo pensione sono tassati al <strong>20%</strong>, anziché il 26% standard. E la quota investita in titoli di Stato è tassata al 12,5%. Il risultato netto è una tassazione effettiva sui rendimenti di circa il <strong>15-18%</strong>.</p>

<h3>3. Tassazione Agevolata sulle Prestazioni</h3>
<p>Quando ricevi il capitale dal fondo pensione, la tassazione sulla parte di contributi dedotti è:</p>
<ul>
<li><strong>15%</strong> fino a 15 anni di partecipazione</li>
<li><strong>Riduzione dello 0,30%</strong> per ogni anno oltre il 15°, fino a un minimo del <strong>9%</strong> (dopo 35 anni)</li>
</ul>
<p>Confronta: contribuisci deducendo al 35-43%, e paghi il 9-15% in uscita. Il vantaggio netto è enorme.</p>

<div class="warning">
<strong>Attenzione alla base imponibile:</strong> il 15%-9% si applica <em>solo alla quota di contributi versati (dedotti) e al TFR conferito</em>, NON all'intero montante. I rendimenti maturati dal fondo durante l'accumulo sono gia' stati tassati al 20% annualmente e non subiscono ulteriore tassazione in uscita. Di conseguenza, a parita' di versamenti, <strong>rendita vitalizia, durata definita, prelievi liberi e capitale 60% pagano tutte lo stesso ammontare totale di tasse</strong>. Cambia solo la distribuzione temporale del prelievo, non l'onere fiscale complessivo. Il simulatore FIRE Planner richiede il campo "Contributi versati + TFR" proprio per calcolare correttamente questa frazione.
</div>

<div class="tip">
<strong>Rendita vitalizia: si rivaluta, ma quanto dipende dal prodotto.</strong> In Italia la rendita vitalizia non e' sempre fissa: molti prodotti prevedono una <em>rivalutazione annua</em> basata sulla gestione separata della compagnia assicurativa, al netto di una trattenuta tipica dell'1-1,5%. Pero' e' una giungla: ogni fondo ha convenzioni diverse, ci sono rendite fisse, rendite rivalutabili, rendite indicizzate ISTAT (rare), e coefficienti di conversione che variano. Nel simulatore del FIRE Planner trovi un campo <strong>"Rivalutazione rendita vitalizia (%/anno)"</strong> configurabile: il default 1,5% e' una stima "rivalutabile standard", ma per avere numeri precisi sul tuo caso dovresti chiedere al tuo fondo il <em>prospetto informativo</em> e la <em>nota informativa sulle prestazioni</em>. Range indicativi:
<ul>
<li><strong>0%</strong> — rendita a tasso fisso nominale (alcuni PIP e prodotti legacy)</li>
<li><strong>1-2%</strong> — rendita rivalutabile su gestione separata standard (caso piu' comune)</li>
<li><strong>2%+</strong> — prodotti con rivalutazione aggressiva o minimi garantiti alti (rari)</li>
</ul>
</div>

<div class="example">
<strong>Esempio completo su 20 anni:</strong><br>
Contributo annuo: 5.300€. Aliquota marginale: 35%.<br><br>
<strong>Risparmio fiscale totale</strong>: 5.300€ × 35% × 20 anni = <strong>37.100€</strong><br>
<strong>Capitale versato</strong>: 5.300€ × 20 = 106.000€<br>
<strong>Con rendimento 5% netto di gestione</strong> (tassato al 20%): ~170.000€ circa<br>
<strong>Tassazione in uscita</strong> (dopo 20 anni → aliquota 13,5%): ~13.500€ sui contributi dedotti<br><br>
<strong>Risultato netto</strong>: ~156.500€, da un versamento effettivo (al netto del risparmio fiscale) di ~67.145€.<br>
<strong>Rendimento effettivo</strong>: molto superiore a qualsiasi investimento diretto!
</div>

<h3>Il TFR: Una Scelta Strategica</h3>
<p>Il <strong>TFR</strong> (Trattamento di Fine Rapporto) può restare in azienda o essere conferito al fondo pensione:</p>

<p><strong>TFR in azienda:</strong></p>
<ul>
<li>Rivalutazione: 75% dell'inflazione + 1,5% fisso</li>
<li>Tassazione: aliquota media IRPEF degli ultimi 5 anni (spesso 23-27%)</li>
<li>Disponibile al cambio/cessazione del rapporto di lavoro</li>
</ul>

<p><strong>TFR nel fondo pensione:</strong></p>
<ul>
<li>Rendimento dipendente dalla linea scelta (può essere superiore)</li>
<li>Tassazione sui rendimenti: 20% (vs IRPEF media)</li>
<li>Tassazione in uscita: 9-15% (vs aliquota media IRPEF)</li>
<li>Meno liquido: vincolato fino alla pensione (con eccezioni)</li>
</ul>

<h3>La RITA: Ponte verso la Pensione</h3>
<p>La <strong>RITA</strong> (Rendita Integrativa Temporanea Anticipata) è fondamentale per il FIRE. Permette di riscattare il fondo pensione anticipatamente:</p>
<ul>
<li><strong>Caso 1 - fino a 5 anni prima</strong> della pensione di vecchiaia: basta aver cessato l'attività lavorativa (anche volontariamente) e avere almeno 20 anni di contributi nei regimi obbligatori</li>
<li><strong>Caso 2 - fino a 10 anni prima</strong> della pensione: serve un'inoccupazione superiore a 24 mesi, non servono i 20 anni di contributi</li>
<li>In entrambi i casi servono almeno 5 anni di partecipazione alla previdenza complementare (D.Lgs. 252/2005, art. 11, c. 4)</li>
<li>Tassazione: stessa aliquota agevolata del 9-15%</li>
</ul>

<h3>Extradeducibilità per Nuovi Lavoratori (Post-2007)</h3>
<p>Se il tuo <strong>primo impiego</strong> è iniziato dopo il 1° gennaio 2007, hai diritto a un'agevolazione aggiuntiva introdotta dalla Legge di Bilancio 2026:</p>
<ul>
<li><strong>Deduzione ordinaria</strong>: 5.300€/anno (per tutti)</li>
<li><strong>Extradeducibilità</strong>: fino a <strong>2.650€/anno</strong> in aggiunta (solo per lavoratori post-2007)</li>
<li><strong>Tetto massimo totale</strong>: <strong>7.950€/anno</strong></li>
</ul>

<p><strong>Come funziona:</strong></p>
<ul>
<li>Nei <strong>primi 5 anni</strong> di partecipazione al fondo pensione, se non hai utilizzato tutto il plafond di 5.300€/anno, la differenza si accumula come "credito"</li>
<li>Questo credito può essere <strong>recuperato nei 20 anni successivi</strong>, con un massimo aggiuntivo di 2.650€/anno</li>
<li>Il quinquennio utile decorre dalla data di <strong>primo impiego</strong>, non dall'iscrizione al fondo</li>
</ul>

<div class="example">
<strong>Esempio pratico:</strong><br>
Mario, primo impiego nel 2015 (post-2007), iscritto al fondo nel 2020.<br>
Nei primi 5 anni (2020-2024) ha versato in media 3.000€/anno.<br>
Plafond 5 anni: 5.164,57€ × 4 + 5.300€ × 1 = 25.958,28€<br>
Versato: 3.000€ × 5 = 15.000€<br>
<strong>Plafond inutilizzato</strong>: 10.958,28€<br><br>
Dal 2025 in poi, per i successivi 20 anni, Mario può dedurre fino a <strong>5.300€ + 548€ = 5.848€/anno</strong> (il plafond residuo spalmato su 20 anni), con un massimo extra di 2.650€/anno.<br>
</div>

<h3>Ottimizzatore Contributi: quanto versare</h3>
<p>Il tab <strong>Ottimizzatore Contributi</strong> della pagina Fondo Pensione calcola il versamento che sfrutta tutta la deduzione disponibile:</p>
<ul>
<li>Nel tetto deducibile rientrano i <strong>tuoi versamenti</strong> e il <strong>contributo del datore di lavoro</strong></li>
<li>Il <strong>TFR conferito non rientra nel tetto</strong> e non è deducibile: fa crescere il montante, ma non riduce l'IRPEF di oggi</li>
<li>Il risparmio è calcolato sull'imponibile, cioè sulla RAL al netto dei contributi INPS</li>
</ul>
<div class="example">
<strong>Esempio:</strong> con un contributo del datore di 1.000€ e nessuna extradeducibilità, il versamento che satura il tetto è 5.300€ − 1.000€ = <strong>4.300€/anno</strong>, anche se conferisci il TFR.
</div>

<h3>Riforma 2026: Le 5 Modalità di Erogazione</h3>
<p>La <strong>Legge di Bilancio 2026</strong> (in vigore dal 1° luglio 2026) ha rivoluzionato le opzioni di erogazione del fondo pensione. Prima esistevano solo rendita vitalizia e capitale (max 50%). Ora le opzioni sono 5:</p>

<h3>1. Rendita Vitalizia (classica)</h3>
<p>L'opzione tradizionale: il capitale viene trasferito a una compagnia assicurativa che paga un assegno mensile <strong>a vita</strong>. L'importo dipende dall'età, dal genere e dalle tavole attuariali. La rendita si <strong>rivaluta annualmente</strong> in base al rendimento della gestione separata della compagnia (tipicamente rendimento gestione meno uno spread dell'1-1,5%).</p>
<ul>
<li><strong>Tassazione</strong>: 15% → 9% (scende dello 0,30%/anno dopo il 15° anno) sulla sola quota contributi+TFR; i rendimenti gia' tassati al 20% durante l'accumulo non vengono tassati di nuovo</li>
<li><strong>Pro</strong>: protezione dalla longevità, rivalutazione che compensa parte dell'inflazione</li>
<li><strong>Contro</strong>: il capitale esce dal fondo, nulla agli eredi al decesso (salvo reversibilita' al coniuge), rivalutazione spesso inferiore all'inflazione</li>
</ul>

<h3>2. Rendita a Durata Definita <span style="color: #3b82f6; font-size: 0.8em;">[NUOVA 2026]</span></h3>
<p>Il capitale <strong>resta nel fondo</strong> e continua a generare rendimenti. La rata annuale viene calcolata dividendo il montante per gli anni di vita residua secondo le tabelle ISTAT, e <strong>ricalcolata ogni anno</strong>.</p>
<ul>
<li><strong>Tassazione</strong>: 15% → 9% (identica alla vitalizia)</li>
<li><strong>Pro</strong>: capitale resta investito, rata si adegua, <strong>eredi ricevono il capitale residuo</strong></li>
<li><strong>Contro</strong>: importo variabile (dipende dai rendimenti del fondo)</li>
</ul>

<div class="example">
<strong>Esempio:</strong> Montante 200.000€ a 67 anni. Aspettativa di vita: 17,2 anni.<br>
Rata anno 1: 200.000€ / 17,2 = <strong>11.628€/anno</strong> (~893€/mese lordi).<br>
Se il fondo rende il 3% netto, a fine anno il capitale è ~194.372€. Rata anno 2: 194.372€ / 16,2 = 11.998€/anno.<br>
Se muori dopo 10 anni con 120.000€ residui → <strong>eredi ricevono 120.000€</strong>.
</div>

<h3>3. Prelievi Liberi <span style="color: #22c55e; font-size: 0.8em;">[NUOVA 2026 - IDEALE PER FIRE]</span></h3>
<p>La modalità più flessibile: <strong>prelevi quando vuoi e quanto vuoi</strong>, senza vincoli di rata fissa. Il tetto massimo cumulativo è pari alla somma delle rate virtuali che avresti ricevuto con la rendita a durata definita.</p>
<ul>
<li><strong>Tassazione</strong>: 15% → 9% (identica alla vitalizia)</li>
<li><strong>Pro</strong>: massima flessibilità, prelevi solo quando serve, capitale resta investito</li>
<li><strong>Contro</strong>: richiede disciplina (rischio di prelevare troppo presto)</li>
<li><strong>Perché è ideale per FIRE</strong>: puoi modulare i prelievi in base alle tue spese reali, prelevare meno negli anni buoni (quando il portafoglio rende) e di più quando serve</li>
</ul>

<h3>4. Erogazione Frazionata <span style="color: #ef4444; font-size: 0.8em;">[NUOVA 2026]</span></h3>
<p>Rate fisse su un periodo minimo di 5 anni. Simile a un piano di ammortamento.</p>
<ul>
<li><strong>Tassazione</strong>: <strong>20%</strong> base → 15% (riduzione -0,25%/anno dopo il 15° anno) — <strong>PIÙ ALTA</strong> delle altre opzioni!</li>
<li><strong>Pro</strong>: semplicità, importo prevedibile</li>
<li><strong>Contro</strong>: tassazione significativamente superiore, meno flessibile</li>
</ul>

<div class="warning">
<strong>Attenzione:</strong> L'erogazione frazionata costa mediamente il <strong>40-65% in più di tasse</strong> rispetto alle altre opzioni. Su un montante di 200.000€ con 25 anni di partecipazione, la differenza può essere di <strong>5.000-8.000€ in più di tasse</strong>. Sconsigliata nella maggior parte dei casi.
</div>

<h3>5. Capitale (fino al 50%)</h3>
<p>La quota richiedibile in un'unica soluzione resta il <strong>50%</strong>. La Legge di Bilancio 2026 l'aveva alzata al 60%, ma l'innalzamento è stato soppresso dall'art. 16-ter della L. 112/2026 (conversione del decreto Lavoro 2026). Il restante 50% va in una delle forme di rendita sopra. Se la rendita annua risultante è inferiore al 50% dell'assegno sociale (~282€/mese nel 2027), puoi richiedere il <strong>100% in capitale</strong>.</p>
<ul>
<li><strong>Tassazione</strong>: 15% → 9%</li>
<li><strong>Strategia FIRE</strong>: ritira il 50% come capitale per coprire i primi anni di FIRE, e lascia il resto come rendita a durata definita o prelievi liberi</li>
</ul>

<div class="example">
<strong>Confronto strategico per FIRE:</strong><br><br>
<strong>Montante 200.000€ (150k contributi + 50k rendimenti), 25 anni nel fondo (aliquota 12%), età 62:</strong><br>
- Rendita vitalizia: ~800€/mese netti iniziali, rivalutata ~1,5-2%/anno, a vita, nulla agli eredi<br>
- Rendita durata definita: ~750€/mese iniziali, ricalcolata in base ai rendimenti, <strong>eredi ok</strong><br>
- <strong>Prelievi liberi: prelevi ~9.000-10.000€/anno quando serve, capitale resta investito</strong><br>
- 50% capitale (100.000€, netti ~93.000€) + 50% in rendita rivalutata (~420€/mese iniziali)<br><br>
<strong>Nota:</strong> a parita' di montante e contributi dedotti, le tasse totali pagate sono le stesse per tutte le opzioni tranne la frazionata (piu' cara del 40-65%). Per un FIRE seeker, i <strong>prelievi liberi</strong> o il <strong>mix capitale 50% + rendita durata definita</strong> sono generalmente le opzioni migliori per flessibilita' ed eredita'.
</div>

<div class="tip">
<strong>Consiglio:</strong> Anche se punti al FIRE, versa sempre almeno i 5.300€ annui nel fondo pensione (o fino a 7.950€ se hai diritto all'extradeducibilità). Il risparmio fiscale in entrata (33-43%) supera enormemente la tassazione in uscita (9-15%). Usa la RITA come ponte tra il FIRE e la pensione INPS, poi scegli tra prelievi liberi o rendita a durata definita. Usa la sezione <strong>Fondo Pensione</strong> dell'app per confrontare tutte le opzioni con i tuoi numeri.
</div>

<div class="warning">
<strong>Attenzione:</strong> I fondi pensione hanno costi di gestione che variano molto: dall'0,15% dei fondi pensione negoziali (es. Cometa, Fonchim) al 2%+ di alcuni fondi aperti bancari. La differenza su 30 anni è enorme. Scegli un fondo con costi bassi e una linea adeguata al tuo orizzonte temporale.
</div>

<h3>Anticipazione TFR: regole di liquidabilita'</h3>
<p>Il TFR in azienda non e' cosi' illiquido come sembra. Con l'art. 2120 c.c. puoi chiedere un'<strong>anticipazione fino al 70% del TFR maturato</strong> una volta nel rapporto di lavoro, a determinate condizioni:</p>
<ul>
<li><strong>Anzianita' minima:</strong> 8 anni nello stesso datore di lavoro (alcuni CCNL deroghe per spese mediche)</li>
<li><strong>Motivi ammessi:</strong> spese sanitarie straordinarie, acquisto prima casa (tua o dei figli), ristrutturazione prima casa, congedo parentale, spese formative</li>
<li><strong>Limite aziendale:</strong> le aziende con piu' di 25 dipendenti possono applicare un tetto del 10% degli aventi diritto per anno</li>
<li><strong>Tassazione:</strong> separata con aliquota media IRPEF degli ultimi 5 anni (tipicamente 20-30% per redditi medi)</li>
</ul>
<p>Nel <strong>Fondo Pensione &rarr; tab "Destinazione TFR"</strong> trovi lo strumento dedicato: precompila i dati dal tuo profilo attivo (RAL, orizzonte, inflazione, aliquota marginale, TFR gia' maturato) e ti mostra <strong>due cose</strong>:</p>
<ul>
<li><strong>Confronto della destinazione</strong> — il netto a scadenza del TFR lasciato in azienda contro quello conferito al fondo pensione, con grafico e rendimento netto annualizzato di ciascuna strada, per decidere dove destinarlo all'inizio del rapporto (la scelta e' permanente).</li>
<li><strong>Verifica dell'anticipazione</strong> — se hai diritto a chiederla (8 anni di anzianita', una sola volta, fino al 70%), l'importo massimo, la tassazione stimata e una tabella dei requisiti a fronte della tua situazione.</li>
</ul>
`
	},

	{
		id: 'contenitori',
		number: 16,
		title: 'Contenitori Fiscali a Confronto',
		category: 'Fiscalità Italiana',
		icon: '📦',
		summary:
			"ETF vs Fondo Pensione vs TFR vs BTP a parita' di contributo: quale strumento lascia piu' soldi in tasca dopo le tasse, nel tuo profilo fiscale.",
		appLink: '/contenitori/',
		appLinkLabel: 'Confronta i contenitori',
		content: `
<h3>Lo stesso euro, contenitori diversi</h3>
<p>In Italia il <strong>contenitore</strong> in cui metti i risparmi incide sul risultato quasi quanto la cifra che versi, perche' ognuno ha una fiscalita' propria. La pagina <strong>Contenitori fiscali</strong> confronta i quattro strumenti piu' usati — <strong>ETF/azioni, Fondo Pensione, TFR e BTP</strong> — a <strong>parita' di contributo mensile</strong>, e ti dice quale lascia piu' soldi in tasca dopo le tasse.</p>

<h3>I parametri che imposti</h3>
<ul>
<li><strong>Contributo mensile</strong> e <strong>anni di accumulo</strong> (il totale versato e' lo stesso per tutti i contenitori)</li>
<li><strong>Rendimento atteso annuo lordo</strong></li>
<li><strong>Aliquota IRPEF marginale</strong> (serve per la deduzione del Fondo Pensione e per la tassazione separata del TFR)</li>
<li><strong>Eta' al pensionamento</strong> e <strong>inflazione attesa</strong> (quest'ultima rivaluta il TFR)</li>
</ul>

<h3>Come vengono tassati i quattro contenitori</h3>
<ul>
<li><strong>ETF / Azioni</strong> — capital gain tassato al <strong>26%</strong>, ma <strong>solo alla vendita</strong> finale: nessuna tassa durante l'accumulo, nessun beneficio in ingresso.</li>
<li><strong>BTP / Titoli di Stato</strong> — aliquota agevolata <strong>12,5%</strong> su cedole e plusvalenze. In cambio il rendimento atteso e' tipicamente piu' basso di un azionario.</li>
<li><strong>Fondo Pensione</strong> — il piu' articolato: <strong>deduzione IRPEF</strong> sui contributi fino a <strong>5.300€/anno</strong>, rendimenti tassati al <strong>20%</strong> anno per anno, e prestazione finale tassata dal <strong>15% che scende fino al 9%</strong> (−0,3% per ogni anno di partecipazione oltre il 15°). In cambio: vincolo fino alla pensione (salvo RITA e anticipazioni).</li>
<li><strong>TFR in azienda</strong> — rivalutazione <strong>1,5% + 75% dell'inflazione</strong>, poi tassazione separata all'uscita (stimata sulla media IRPEF degli ultimi anni). Da confrontare con la scelta di destinarlo al fondo pensione.</li>
</ul>

<h3>Cosa leggi nei risultati</h3>
<p>Per ogni contenitore la tabella mostra contributi versati, rendimenti lordi, tasse totali, <strong>beneficio della deduzione</strong> e <strong>netto finale</strong>, con l'evidenza del <strong>contenitore vincente</strong> e un grafico a barre. Un pannello espandibile spiega le ipotesi di ciascuno.</p>

<div class="example">
<strong>Esempio:</strong> 400€/mese per 20 anni = <strong>96.000€ versati</strong>, rendimento 5% lordo, aliquota marginale 35%. Il Fondo Pensione gode di un <strong>beneficio da deduzione</strong> di circa 4.800€ × 35% = <strong>1.680€ l'anno</strong> (finche' resti sotto i 5.300€), oltre alla prestazione tassata al 15%→9%: e' spesso il piu' efficiente per il puro accumulo previdenziale. L'ETF resta imbattibile per <strong>flessibilita'</strong> (nessun vincolo) pagando il 26% solo alla fine; il BTP vince in sicurezza ma parte da un rendimento atteso piu' basso.
</div>

<div class="tip">
<strong>Nota metodologica:</strong> il beneficio della deduzione del Fondo Pensione <strong>non</strong> e' sommato al netto finale, perche' arriva in busta paga anno per anno e puoi reinvestirlo separatamente. Inoltre il confronto assume lo <strong>stesso rendimento lordo</strong> per ETF, Fondo Pensione e BTP: nella realta' i BTP rendono meno di un azionario, quindi leggi i numeri come un confronto <em>fiscale</em>, non come una previsione di rendimento.
</div>

<div class="warning">
<strong>Attenzione:</strong> non esiste un vincitore assoluto. Il contenitore giusto dipende dall'<strong>orizzonte</strong> (il vincolo del fondo pensione pesa meno se sei lontano dalla pensione), dall'<strong>aliquota marginale</strong> (piu' e' alta, piu' vale la deduzione) e dal <strong>bisogno di liquidita'</strong>. Molti piani FIRE combinano ETF (flessibilita') + Fondo Pensione (per la fascia dedotta) + una quota di BTP.
</div>
`
	},

	{
		id: 'pensione-inps',
		number: 17,
		title: 'Pensione INPS',
		category: 'Fiscalità Italiana',
		icon: '🏛️',
		summary:
			'Come funziona il sistema contributivo italiano, coefficienti di trasformazione e come pianificare il gap pensionistico.',
		appLink: '/profilo/',
		appLinkLabel: 'Inserisci i Dati Pensionistici',
		content: `
<h3>Il Sistema Pensionistico Italiano</h3>
<p>La pensione pubblica INPS è un elemento cruciale del piano FIRE italiano. A differenza degli americani che non possono contare su una pensione pubblica significativa, gli italiani hanno un sistema contributivo che, pur con i suoi limiti, fornisce un reddito importante dopo i 67 anni. Questo cambia radicalmente i calcoli.</p>

<h3>Il Sistema Contributivo</h3>
<p>Dal 1996 (Riforma Dini), l'Italia è passata al <strong>sistema contributivo</strong>: la pensione dipende da quanto hai versato, non dall'ultimo stipendio.</p>

<p>Come funziona:</p>
<ol>
<li>Ogni anno, il <strong>33% della RAL</strong> (per dipendenti) viene versato all'INPS come contributi (di cui ~9,19% a carico del lavoratore, il resto del datore)</li>
<li>I contributi si accumulano nel "montante contributivo", rivalutato ogni anno in base alla media quinquennale del PIL nominale</li>
<li>Al momento della pensione, il montante viene convertito in rendita annua usando i <strong>coefficienti di trasformazione</strong></li>
</ol>

<h3>I Coefficienti di Trasformazione (2027-2028, decreto del 16/10/2026)</h3>
<p>Questi coefficienti determinano quanto ricevi per ogni euro di montante accumulato:</p>
<ul>
<li><strong>57 anni</strong>: 4,153% → Per 100.000€ di montante: 4.153€/anno di pensione</li>
<li><strong>60 anni</strong>: 4,475%</li>
<li><strong>62 anni</strong>: 4,725%</li>
<li><strong>65 anni</strong>: 5,166%</li>
<li><strong>67 anni</strong>: 5,514% → Per 100.000€ di montante: 5.514€/anno</li>
<li><strong>70 anni</strong>: 6,139%</li>
<li><strong>71 anni</strong>: 6,382%</li>
</ul>
<p>Valgono per le pensioni con decorrenza dal 1° gennaio 2027 e sono più bassi del biennio precedente (a 67 anni era 5,608%, −1,7%). L'app sceglie la tabella in base all'anno di decorrenza; oltre il 2028 usa questa, perché le revisioni future non sono note.</p>

<p>Più aspetti, più alto è il coefficiente (ma meno anni di pensione ricevi).</p>

<div class="example">
<strong>Calcolo pensione per un dipendente medio:</strong><br>
RAL media carriera (35 anni di contributi): 32.000€<br>
Contributi annui: 32.000€ × 33% = 10.560€<br>
Montante dopo 35 anni (con rivalutazione media 2% annuo): circa <strong>520.000€</strong><br>
Pensione lorda a 67 anni: 520.000€ × 5,514% = <strong>28.670€/anno</strong> (~2.205€/mese lordi su 13 mensilità)<br>
Pensione netta (dopo IRPEF): circa <strong>1.700-1.800€/mese</strong><br><br>
Per una RAL più alta (45.000€ media), la pensione netta sale a circa <strong>2.250-2.300€/mese</strong>.
</div>

<h3>Requisiti per la Pensione</h3>
<p>I requisiti attuali (soggetti a revisione):</p>
<ul>
<li><strong>Pensione di vecchiaia</strong>: 67 anni e 1 mese di età nel 2027 (67 e 3 mesi dal 2028) + 20 anni di contributi</li>
<li><strong>Pensione anticipata</strong>: 42 anni e 11 mesi di contributi (uomini) / 41 anni e 11 mesi (donne) nel 2027, 43 e 1 mese / 42 e 1 mese dal 2028, indipendentemente dall'età</li>
<li><strong>Opzione contributiva anticipata</strong>: 64 anni e 1 mese con 20 anni e 1 mese di contributi nel 2027 (64 e 3 mesi con 20 e 3 mesi dal 2028), se la pensione è almeno 3 volte l'assegno sociale (circa 1.690€/mese nel 2027)</li>
</ul>

<h3>L'Impatto della Pensione INPS sul Piano FIRE</h3>
<p>La pensione INPS riduce enormemente il patrimonio necessario per il FIRE. Il piano si divide in due fasi:</p>

<ul>
<li><strong>Fase 1: Gap anni</strong> — Dal FIRE fino alla pensione INPS (es. dai 50 ai 67 anni = 17 anni). Devi coprire tutte le spese con il portafoglio.</li>
<li><strong>Fase 2: Con pensione</strong> — Dai 67 anni in poi. La pensione INPS copre gran parte delle spese, il portafoglio integra solo la differenza.</li>
</ul>

<div class="example">
<strong>Esempio di impatto:</strong><br>
Spese annuali: 24.000€. FIRE a 50 anni. Pensione INPS a 67 anni: 18.000€ netti/anno.<br><br>
<strong>Senza considerare INPS:</strong> FIRE Number = 24.000€ × 25 = 600.000€<br>
<strong>Con INPS:</strong> Devi finanziare 17 anni a 24.000€/anno dal portafoglio, poi solo 6.000€/anno (24.000-18.000) dal portafoglio per sempre.<br>
FIRE Number effettivo: circa <strong>450.000-480.000€</strong> (il calcolatore dell'app fa questo calcolo preciso).<br><br>
La pensione INPS "vale" circa 120.000-150.000€ di patrimonio in meno da accumulare!
</div>

<div class="tip">
<strong>Consiglio:</strong> Richiedi il tuo Estratto Conto Contributivo dall'INPS (accessibile con SPID su inps.it). Verifica i contributi versati e fai una simulazione della pensione futura con il servizio "La mia pensione futura". Questi dati sono essenziali per il profilo nell'app.
</div>

<h3>Importare l'Estratto Conto INPS nell'App</h3>
<p>Nella sezione <strong>Profilo → Pensione</strong> trovi il componente <em>Import Estratto Conto INPS</em> che automatizza l'inserimento dei dati. Procedura:</p>
<ol>
<li>Accedi a <strong>inps.it</strong> con SPID/CIE e vai su "Estratto conto contributivo"</li>
<li>Scarica il file nel formato disponibile: <strong>XML</strong> (preferito, più ricco di informazioni), <strong>CSV</strong> o <strong>TXT</strong></li>
<li>Nel pannello Import dell'app, trascina o seleziona il file</li>
<li>Il parser riconosce automaticamente regime generale, parasubordinati e montante precalcolato INPS</li>
<li>Vedrai la stima del montante contributivo, gli anni di contributi validi e la pensione prevista</li>
<li>Conferma per salvare i dati nel profilo: verranno usati per i calcoli di gap FIRE-pensione</li>
</ol>
<p>Il formato <strong>XML</strong> contiene anche il montante rivalutato ufficiale INPS per i parasubordinati, che l'app integra con il calcolo del regime generale per una stima più accurata.</p>

<div class="warning">
<strong>Attenzione:</strong> I coefficienti di trasformazione vengono rivisti periodicamente e tendono a scendere (per adeguarsi all'aumento dell'aspettativa di vita). Non contare sulla pensione INPS attuale: potrebbe essere il 10-15% inferiore quando la raggiungerai tra 20-30 anni. Pianifica con un margine conservativo.
</div>

<h3>Quando si può davvero andare in pensione</h3>
<p>Per ogni età l'app verifica <strong>tutti</strong> i requisiti: età, anni di contributi maturati e importo minimo. Se hai iniziato a versare dal 1996 in poi (contributivo puro):</p>
<ul>
<li><strong>Anticipata a 64 anni</strong> (più l'adeguamento): 20 anni di contributi e pensione di almeno <strong>3 volte l'assegno sociale</strong>, 3,2 volte dal 2030</li>
<li><strong>Vecchiaia a 67 anni</strong> (più l'adeguamento): 20 anni di contributi e pensione di almeno <strong>1 volta l'assegno sociale</strong></li>
<li><strong>Vecchiaia contributiva a 71 anni</strong> (più l'adeguamento): bastano 5 anni di contributi, senza importo minimo</li>
</ul>
<div class="warning">
<strong>Attenzione se punti al FIRE:</strong> quando smetti di lavorare gli anni di contributi si fermano. Con meno di 20 anni versati la pensione slitta a 71 anni e oltre; con 20 anni ma un importo basso, i 64 anni non sono raggiungibili. In questi casi compare un avviso giallo con l'importo stimato e la soglia. Il ponte che il portafoglio deve coprire si allunga: tienine conto nell'età di pensione del profilo.
</div>
<p>Le soglie future sono proiettate con l'inflazione. Non sono considerate la soglia ridotta per le madri, le finestre di tre mesi e il tetto all'importo prima dei 67 anni.</p>
<p><strong>Redditi alti:</strong> per chi si è iscritto dal 1996 i contributi si versano solo fino al <strong>massimale</strong> (126.209€ nel 2027, indicizzato all'inflazione). Lo stipendio oltre quella cifra non aumenta la pensione.</p>

<h3>Riscatto della laurea</h3>
<p>Il tab <strong>Riscatto Laurea</strong> della pagina Fondo Pensione confronta le due forme di riscatto:</p>
<ul>
<li><strong>Agevolato</strong>: costo fisso di <strong>6.206,64€ per anno di studi</strong> (domande 2026), uguale per tutti. Vale per i periodi nel sistema contributivo</li>
<li><strong>Ordinario</strong>: 33% della retribuzione degli ultimi 12 mesi per ogni anno riscattato</li>
<li><strong>Fisco</strong>: il costo è <strong>deducibile</strong> dal reddito, quindi recuperi il 23%, 33% o 43% secondo il tuo scaglione (la detrazione del 50% riguardava la "pace contributiva", non la laurea)</li>
<li><strong>Beneficio</strong>: il montante cresce di quanto versi. L'agevolato costa meno, ma aumenta meno la pensione: il suo punto di forza sono gli <strong>anni di contributi</strong>, che possono anticipare l'uscita</li>
</ul>
<p>La <strong>pensione netta</strong> mostrata dall'app considera scaglioni IRPEF, addizionali e <strong>detrazione per redditi da pensione</strong> (fino a 1.955€, decrescente fino a zero a 50.000€), ipotizzando che la pensione sia l'unico reddito.</p>

<h3>La pagina dedicata /pensione</h3>
<p>Oltre al simulatore inline nel profilo, c'e' una sezione dedicata <strong>Pensione INPS</strong> (voce navbar) che visualizza in tre blocchi:</p>
<ul>
<li><strong>Pensione mensile per eta di uscita</strong> — grafico a barre che confronta la pensione netta stimata a 57, 60, 62, 65, 67 e 70 anni. Una linea rossa orizzontale mostra le spese FIRE mensili del profilo, cosi' vedi subito a quale eta' la pensione da sola ti copre.</li>
<li><strong>Confronto scenari pensionistici</strong> — tabella con 4 varianti: baseline, + riscatto laurea 3 anni, + 5 anni di lavoro aggiuntivi, + crescita salariale al 4%. Ogni scenario mostra pensione netta mensile, tasso di sostituzione e delta vs baseline, cosi' capisci quale leva ha l'impatto maggiore.</li>
<li><strong>Analisi gap FIRE vs INPS</strong> — barra di copertura (quanto dell'INPS basta), gap annuo/mensile, capitale extra necessario al pensionamento per coprirlo e contributo mensile consigliato da oggi per arrivarci.</li>
</ul>

<div class="tip">
<strong>Quando usarla:</strong> il simulatore nel profilo serve a salvare i dati; la pagina dedicata serve a <em>decidere</em>. Se il gap e' grande, usa la sezione "Scenari" per capire se conviene riscattare la laurea o posticipare l'uscita; se e' piccolo, la "Analisi gap" ti dice quanto extra mettere nel fondo pensione o nel portafoglio privato ogni mese.
</div>
`
	},

	{
		id: 'gap-pensionistico',
		number: 18,
		title: 'Il Gap Pensionistico',
		category: 'Fiscalità Italiana',
		icon: '🌉',
		summary:
			'Gli anni tra il pensionamento anticipato e la pensione INPS: strategie per coprire il gap.',
		content: `
<h3>Il Problema del Gap</h3>
<p>Il <strong>gap pensionistico</strong> è il periodo tra il momento in cui smetti di lavorare (FIRE) e il momento in cui inizi a ricevere la pensione INPS. Se vai in FIRE a 50 anni e la pensione INPS arriva a 67, hai <strong>17 anni di gap</strong> da finanziare interamente con il tuo patrimonio.</p>

<p>Questo è il periodo più critico e costoso del piano FIRE italiano. Durante il gap:</p>
<ul>
<li>Non ricevi la pensione INPS</li>
<li>Non versi più contributi (la pensione futura sarà più bassa)</li>
<li>Devi prelevare dal portafoglio senza il "cuscinetto" della pensione</li>
<li>Devi pagare contributi sanitari autonomamente (o usare il SSN che resta accessibile)</li>
</ul>

<h3>Quantificare il Gap</h3>

<div class="example">
<strong>Esempio di gap per una coppia:</strong><br>
FIRE a 50 anni. Pensione INPS stimata a 67 anni: 1.800€/mese netti a testa.<br>
Spese mensili della coppia: 3.000€ (36.000€/anno).<br><br>
<strong>Fase gap (50-67 anni = 17 anni):</strong><br>
Spese totali da coprire: 36.000€ × 17 = 612.000€ (senza considerare rendimenti e inflazione)<br><br>
<strong>Fase con pensione (da 67 anni):</strong><br>
Pensioni combinate: 3.600€/mese (43.200€/anno) > spese di 3.000€/mese<br>
Il portafoglio non deve più coprire nulla! Anzi, le pensioni superano le spese.<br><br>
Questo scenario mostra come il vero costo del FIRE in Italia è finanziare il gap, non l'intero pensionamento.
</div>

<h3>Strategie per Coprire il Gap</h3>

<h3>1. Portafoglio Investito (Strategia Base)</h3>
<p>La strategia più semplice: accumuli un patrimonio sufficiente a coprire sia il gap che un margine di sicurezza per il periodo successivo. Il calcolatore dell'app fa esattamente questo calcolo.</p>

<h3>2. RITA (Rendita Integrativa Temporanea Anticipata)</h3>
<p>Come descritto nel capitolo sui fondi pensione, la RITA permette di riscattare anticipatamente il fondo pensione:</p>
<ul>
<li>Puoi richiedere la RITA 5 anni prima della pensione di vecchiaia (a 62 anni se la pensione è a 67)</li>
<li>Se sei disoccupato da 24+ mesi, puoi richiederla 10 anni prima (a 57 anni)</li>
<li>Tassazione agevolata: 9-15%</li>
<li>Viene erogata come rendita mensile dal fondo pensione</li>
</ul>

<div class="example">
<strong>RITA come ponte:</strong><br>
Fondo pensione a 57 anni: 180.000€<br>
RITA per 10 anni (57-67): 180.000€ / 10 = 18.000€/anno lordi<br>
Tassazione (dopo 30 anni di fondo, aliquota 10,5%): ~16.110€/anno netti = 1.342€/mese<br><br>
Se le tue spese sono 2.000€/mese, la RITA copre il 67%! Il portafoglio deve coprire solo 658€/mese.
</div>

<h3>3. Versamenti Volontari INPS</h3>
<p>Puoi continuare a versare contributi volontari all'INPS anche dopo aver lasciato il lavoro. Questo:</p>
<ul>
<li>Mantiene/aumenta il montante contributivo</li>
<li>Aumenta la pensione futura</li>
<li>I contributi sono deducibili al 100% dal reddito imponibile</li>
<li>Costa circa il 33% della retribuzione convenzionale</li>
</ul>
<p>Valuta attentamente: il costo potrebbe non essere giustificato se la pensione INPS prevista è già sufficiente.</p>

<h3>4. BaristaFIRE / Lavoro Part-Time</h3>
<p>Lavorare part-time durante il gap riduce il prelievo dal portafoglio e mantiene i contributi INPS:</p>
<ul>
<li>10.000€/anno di reddito part-time riducono il prelievo dal portafoglio di 10.000€</li>
<li>Su 17 anni di gap, sono 170.000€ in meno da accumulare</li>
<li>Mantieni contributi INPS, aumentando la pensione futura</li>
<li>Vantaggi psicologici: struttura, socialità, scopo</li>
</ul>

<h3>5. Strategia Combinata (Ottimale)</h3>
<p>La strategia migliore combina tutto:</p>
<ul>
<li><strong>50-57 anni:</strong> Prelievo dal portafoglio + eventuale reddito part-time</li>
<li><strong>57-67 anni:</strong> RITA dal fondo pensione + portafoglio ridotto</li>
<li><strong>67+ anni:</strong> Pensione INPS + eventuale rendita residua del portafoglio</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Pianifica il gap anni in anticipo. Massimizza i versamenti al fondo pensione durante la fase lavorativa (5.300€/anno) per avere una RITA robusta. E considera che durante il gap avrai comunque accesso alla sanità pubblica (SSN) — non serve un'assicurazione sanitaria privata come negli USA.
</div>

<div class="warning">
<strong>Attenzione:</strong> Se lasci il lavoro prima di aver maturato 20 anni di contributi INPS, potresti non aver diritto alla pensione di vecchiaia a 67 anni. Verifica sempre i tuoi anni di contribuzione prima di pianificare il FIRE. In alternativa, valuta i versamenti volontari per raggiungere il requisito minimo.
</div>
`
	},

	// ============================================================
	// CATEGORY: Strategie Avanzate (Steps 19-24)
	// ============================================================
	{
		id: 'scenari-rischio',
		number: 19,
		title: 'Scenari di Rischio',
		category: 'Strategie Avanzate',
		icon: '⚠️',
		summary:
			'Salute, crolli di mercato, inflazione, rischi geopolitici: come testare la solidità del tuo piano FIRE.',
		appLink: '/rischi/',
		appLinkLabel: 'Analizza i Rischi',
		content: `
<h3>Prepararsi al Peggio, Sperare nel Meglio</h3>
<p>Un piano FIRE che funziona solo in condizioni ideali non è un piano: è una scommessa. La vera pianificazione finanziaria consiste nel prepararsi agli scenari avversi. Se il tuo piano sopravvive al peggio, prospererà nel caso medio.</p>

<h3>1. Crollo di Mercato Prolungato</h3>
<p>La storia ci insegna che i mercati possono scendere molto e restare bassi a lungo:</p>
<ul>
<li><strong>2000-2003:</strong> il Nasdaq perse il 78%. L'S&P 500 perse il 49%. Servivano 13 anni per tornare ai massimi in termini reali.</li>
<li><strong>2007-2009:</strong> crisi finanziaria globale, -57% sull'S&P 500. Recupero in circa 5,5 anni.</li>
<li><strong>Giappone 1989-oggi:</strong> il Nikkei ha impiegato 34 anni per tornare ai massimi nominali. In termini reali, è ancora sotto.</li>
<li><strong>Italia:</strong> il FTSE MIB è ancora lontano dai massimi del 2000 e del 2007.</li>
</ul>

<p><strong>Protezione:</strong> Diversificazione globale (non solo Italia o Europa), bond tent, cash buffer, flessibilità di spesa.</p>

<h3>2. Inflazione Elevata e Persistente</h3>
<p>Come visto nel capitolo dedicato, l'inflazione può devastare un piano FIRE. Scenari da testare:</p>
<ul>
<li>Inflazione al 5% per 5 anni consecutivi</li>
<li>Inflazione al 3% per 10 anni</li>
<li>Inflazione al 10% per 2-3 anni (come nel 2022-2023 in Italia)</li>
</ul>
<p><strong>Protezione:</strong> Azioni (protezione naturale), BTP Italia, diversificazione internazionale in valute forti.</p>

<h3>3. Problemi di Salute</h3>
<p>In Italia la sanità pubblica copre la maggior parte dei costi, ma:</p>
<ul>
<li>Le liste d'attesa possono essere lunghe (mesi per visite specialistiche)</li>
<li>Il dentista è quasi interamente privato (un impianto costa 1.500-3.000€)</li>
<li>Le RSA (Residenze Sanitarie Assistenziali) costano 1.500-3.000€/mese</li>
<li>Una malattia cronica può richiedere integrazioni private</li>
</ul>
<p><strong>Protezione:</strong> Assicurazione sanitaria integrativa (200-500€/anno), fondo per spese mediche impreviste, stile di vita sano.</p>

<h3>4. Rischio Geopolitico e Regolamentare</h3>
<ul>
<li>Cambiamenti nella tassazione degli investimenti (l'Italia potrebbe alzare il 26%)</li>
<li>Riforma pensionistica che alza l'età pensionabile</li>
<li>Crisi dell'euro o ristrutturazione del debito pubblico (i BTP non sono risk-free al 100%)</li>
<li>Patrimoniale straordinaria (improbabile ma non impossibile in caso di crisi del debito)</li>
</ul>
<p><strong>Protezione:</strong> Diversificazione geografica degli investimenti, non concentrare tutto in titoli di Stato italiani, mantenere flessibilità.</p>

<h3>5. Rischio Longevità</h3>
<p>L'aspettativa di vita in Italia è circa 83 anni, ma il 25% delle persone supera i 90 e il 10% i 95. Se vai in FIRE a 50 e vivi fino a 95, sono 45 anni di prelievi!</p>
<p><strong>Protezione:</strong> Usare un orizzonte temporale di almeno 50 anni nelle simulazioni, considerare la pensione INPS come "assicurazione sulla longevità" (è una rendita vitalizia).</p>

<h3>Come Stress-Testare il Tuo Piano</h3>
<p>Usa il calcolatore dell'app per verificare la tenuta del piano in questi scenari:</p>
<ol>
<li>Riduci il rendimento atteso di 1-2 punti percentuali</li>
<li>Aumenta le spese del 20%</li>
<li>Simula un crollo del 40% nel primo anno di FIRE</li>
<li>Aumenta l'inflazione al 4-5%</li>
<li>Aggiungi una spesa imprevista di 30.000€ al 5° anno</li>
</ol>
<p>Se il piano sopravvive alla maggior parte di questi stress test, è robusto.</p>

<div class="tip">
<strong>Consiglio:</strong> Non cercare di eliminare tutti i rischi — è impossibile e il costo (lavorare molti anni in più) è troppo alto. Concentrati sui rischi più probabili e impattanti, e abbi un piano di contingenza per ciascuno. La flessibilità è la tua migliore protezione.
</div>

<div class="warning">
<strong>Attenzione:</strong> Il rischio più grande non è finanziario ma psicologico: il panico durante un crollo di mercato. La storia mostra che chi vende nel panico trasforma una perdita temporanea in una perdita permanente. Se non riesci a dormire con un -30% in portafoglio, la tua asset allocation è troppo aggressiva.
</div>

<h3>Nuovi scenari predefiniti</h3>
<p>Alla libreria di 8 scenari preesistenti sono stati aggiunti due scenari che coprivano un gap:</p>
<ul>
<li><strong>Mercato Piatto (Decennio Perduto):</strong> per 10 anni i rendimenti reali sono quasi zero, stile Giappone post-1990 o S&P 500 2000-2010. Non c'e' crollo drammatico ma il mancato rendimento composto e' devastante per un FIRE appena iniziato.</li>
<li><strong>Spese Sanitarie Ricorrenti Prolungate:</strong> 10 anni di spese mediche incrementali del 25% (malattia cronica, assistenza per un familiare, cure di lunga durata). Si attiva al 5° anno di FIRE, simula un drenaggio costante piuttosto che uno shock una-tantum.</li>
</ul>

<h3>Stress test combinabili</h3>
<p>La pagina <strong>Scenari di Rischio</strong> permette di applicare piu' eventi contemporaneamente. Passi:</p>
<ol>
<li>Seleziona due o piu' scenari con il checkbox sulle card (es. Crash di Mercato + Crisi Sanitaria Grave + Inflazione Elevata).</li>
<li>Appare una barra rossa "Hai selezionato N scenari": clicca <strong>"Combina selezionati"</strong>.</li>
<li>Si apre il pannello <strong>Scenario Combinato</strong> con il grafico baseline vs combinato, le metriche aggregate (portafoglio finale, riduzione %, anno di esaurimento) e i badge degli eventi applicati.</li>
</ol>
<p>Gli eventi si applicano in sequenza: ogni shock agisce sul portafoglio gia' ridotto dal precedente, quindi gli effetti si accumulano in modo non lineare. Il baseline "side-by-side" (ciascun evento da solo vs piano di base) resta disponibile in fondo alla pagina come confronto.</p>

<div class="tip">
<strong>Come usarlo:</strong> il vero stress test non e' "crash del 40%" isolato, ma combinazioni realistiche. Prova "Crash di mercato + Crisi sanitaria" per il classico scenario "i mercati scendono proprio mentre servono piu' soldi", oppure "Inflazione elevata + Longevita' estrema" per testare la tenuta del piano sul lungo periodo. Se il portafoglio sopravvive alla combinazione dei due-tre rischi piu' probabili per il tuo profilo, il piano e' robusto.
</div>
`
	},

	{
		id: 'ottimizzazione-fiscale-prelievo',
		number: 20,
		title: 'Ottimizzazione Fiscale del Prelievo',
		category: 'Strategie Avanzate',
		icon: '🧮',
		summary:
			"L'ordine ottimale dei prelievi per minimizzare le tasse: ETF, fondi pensione, BTP e tax-loss harvesting.",
		content: `
<h3>L'Ordine Conta</h3>
<p>Una volta raggiunto il FIRE, non è solo quanto prelevi che conta, ma <strong>da dove</strong> prelevi. Diversi strumenti hanno aliquote fiscali diverse, e l'ordine di prelievo può farti risparmiare migliaia di euro l'anno in tasse.</p>

<h3>Le Aliquote a Confronto</h3>
<ul>
<li><strong>ETF e fondi azionari/obbligazionari</strong>: 26% sul capital gain</li>
<li><strong>BTP e titoli di Stato</strong>: 12,5% sul capital gain e cedole</li>
<li><strong>Fondo pensione (RITA)</strong>: 9-15% sulla prestazione</li>
<li><strong>Conto deposito</strong>: 26% sugli interessi</li>
<li><strong>Restituzione di capitale</strong>: 0% (quando vendi quote di ETF, la parte che è il tuo investimento iniziale non è tassata)</li>
</ul>

<h3>Strategia di Prelievo Ottimale</h3>
<p>L'ordine generale (dal più tassato al meno tassato) è:</p>

<ol>
<li><strong>Prima: Strumenti tassati al 26%</strong> (ETF, conti deposito) — Preleva da qui nei primi anni, specialmente se il capital gain è basso (cioè il prezzo di carico è vicino al prezzo attuale). La parte di "restituzione di capitale" non è tassata.</li>
<li><strong>Poi: BTP e titoli di Stato</strong> (12,5%) — Sfrutta la tassazione agevolata quando le plusvalenze degli ETF sono diventate significative.</li>
<li><strong>Infine: Fondo pensione (RITA)</strong> (9-15%) — Usa la RITA come ultima risorsa o in combinazione, per la sua tassazione più vantaggiosa.</li>
</ol>

<p>Ma questa è una regola generale. La strategia ottimale dipende dalla tua situazione specifica.</p>

<h3>Tax-Loss Harvesting all'Italiana</h3>
<p>Il <strong>tax-loss harvesting</strong> consiste nel vendere investimenti in perdita per generare minusvalenze che compensano le plusvalenze, riducendo le tasse. In Italia funziona così:</p>

<ul>
<li>Vendi un'azione o obbligazione in perdita → genera una minusvalenza (reddito diverso)</li>
<li>La minusvalenza può compensare plusvalenze future su azioni, obbligazioni, certificati, ETC (redditi diversi)</li>
<li><strong>NON può compensare</strong> plusvalenze su ETF e fondi (redditi di capitale)</li>
<li>Le minusvalenze scadono dopo 4 anni</li>
</ul>

<div class="example">
<strong>Tax-loss harvesting pratico:</strong><br>
Hai un BTP comprato a 100 che ora vale 92. Lo vendi: realizzi una minusvalenza di 8 per ogni BTP.<br>
Con 100 BTP (nominali 100.000€): minusvalenza = 8.000€<br>
Poi compri un BTP simile (diversa scadenza per evitare problemi di "wash sale", non regolamentato in Italia ma prudente).<br><br>
Quando venderai altri titoli con plusvalenza, i primi 8.000€ saranno esenti da tasse.<br>
Risparmio: 8.000€ × 12,5% = <strong>1.000€</strong> di tasse in meno (se BTP) o 8.000€ × 26% = <strong>2.080€</strong> (se azioni/obbligazioni corporate).
</div>

<h3>La Strategia dei "Lotti" (LIFO vs FIFO)</h3>
<p>In Italia, in regime amministrato, la vendita segue il metodo <strong>LIFO</strong> (Last In, First Out): si vendono prima le quote acquistate per ultime. Questo ha implicazioni importanti:</p>

<ul>
<li>Se le quote più recenti hanno un prezzo di carico più alto (comprate a prezzi alti), il capital gain sarà minore → meno tasse</li>
<li>Se le quote più recenti hanno un prezzo di carico più basso (comprate durante un crollo), il capital gain sarà maggiore → più tasse</li>
</ul>

<p>Puoi sfruttare questo aspetto strategicamente, ad esempio comprando quote aggiuntive durante un mercato alto per poi venderle con poco capital gain.</p>

<h3>Ottimizzazione con IRPEF</h3>
<p>Se in FIRE il tuo reddito imponibile IRPEF è basso (magari solo un piccolo reddito da freelance), puoi sfruttare:</p>
<ul>
<li><strong>No tax area</strong>: i primi 8.500€ di reddito da pensione (o 8.174€ da lavoro dipendente) sono praticamente esenti</li>
<li><strong>Detrazioni</strong> per carichi familiari, spese mediche, ecc.</li>
<li><strong>Cedolare secca</strong> al 21% sugli affitti (anziché IRPEF marginale)</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Tieni un foglio di calcolo (o usa l'app!) con tutti i tuoi investimenti, i prezzi di carico e le aliquote applicabili. Quando devi prelevare, simula diverse combinazioni per trovare quella con il carico fiscale minore. La differenza può essere di migliaia di euro l'anno.
</div>

<div class="warning">
<strong>Attenzione:</strong> Le regole fiscali cambiano. L'Italia ha modificato la tassazione degli investimenti più volte negli ultimi 20 anni (dal 12,5% unico al sistema attuale). Non basare l'intero piano su un'aliquota specifica. Pianifica con flessibilità e aggiorna la strategia quando cambiano le norme.
</div>
`
	},

	{
		id: 'immobili-piano-fire',
		number: 21,
		title: 'Immobili nel Piano FIRE',
		category: 'Strategie Avanzate',
		icon: '🏠',
		summary:
			'Pro e contro degli immobili in Italia: prima casa, affitti, IMU, cedolare secca e confronto con investimenti finanziari.',
		content: `
<h3>L'Italia e il Mattone</h3>
<p>Gli italiani sono tra i popoli con il più alto tasso di proprietà immobiliare in Europa (~73%). Il "mattone" è culturalmente considerato l'investimento più sicuro. Ma è vero? E come si inserisce nel piano FIRE?</p>

<h3>La Prima Casa: Comprare o Affittare?</h3>
<p>Questa è una delle domande più dibattute. La risposta dipende dalla tua situazione specifica:</p>

<p><strong>Vantaggi di comprare:</strong></p>
<ul>
<li>Nessun affitto da pagare in FIRE (riduce le spese correnti)</li>
<li>Detrazione interessi mutuo prima casa (19% fino a 4.000€ di interessi/anno)</li>
<li>Niente IMU sulla prima casa (tranne immobili di lusso A/1, A/8, A/9)</li>
<li>Stabilità psicologica: "la casa è mia"</li>
<li>Protezione parziale dall'inflazione</li>
</ul>

<p><strong>Svantaggi di comprare:</strong></p>
<ul>
<li>Capitale immobilizzato (200.000-400.000€ che non investirai in ETF)</li>
<li>Costi nascosti: condominio (100-200€/mese), manutenzione straordinaria, ristrutturazioni</li>
<li>Illiquidità: vendere richiede mesi e costa (agenzia 3%, notaio, tasse)</li>
<li>Riduce la flessibilità geografica</li>
<li>I prezzi immobiliari italiani sono in calo reale da 15 anni (eccetto Milano e poche altre città)</li>
</ul>

<div class="example">
<strong>Confronto numerico:</strong><br>
Opzione A: Compri casa a 250.000€ con mutuo 20 anni. Rata ~1.100€/mese. Dopo 20 anni hai la casa, zero affitto.<br>
Opzione B: Affitti a 800€/mese e investi la differenza di anticipo (50.000€) + 300€/mese risparmiati.<br><br>
Dopo 20 anni con rendimento 6% reale:<br>
Opzione B genera un portafoglio di circa <strong>290.000€</strong>, che rende ~14.500€/anno (al 5%), abbastanza per pagare l'affitto e avanzare.<br><br>
Il risultato dipende molto dal mercato immobiliare locale, dai tassi di interesse e dai rendimenti di mercato. Non c'è una risposta universale.
</div>

<h3>Immobili da Reddito</h3>
<p>Comprare per affittare può essere una strategia di reddito passivo, ma in Italia ha complicazioni:</p>

<p><strong>Tassazione:</strong></p>
<ul>
<li><strong>Cedolare secca 21%</strong> (canone libero) o <strong>10%</strong> (canone concordato in comuni ad alta tensione abitativa) — Molto vantaggiosa rispetto all'IRPEF marginale</li>
<li><strong>IMU</strong> sulle seconde case: circa 0,76-1,06% del valore catastale rivalutato. Su un immobile con rendita catastale 800€: circa 1.200-1.700€/anno</li>
<li><strong>TARI</strong> (tassa rifiuti) a carico dell'inquilino</li>
</ul>

<p><strong>Rendimento netto realistico:</strong></p>
<ul>
<li>Rendimento lordo da affitto in Italia: 4-7% (dipende dalla città)</li>
<li>Dopo IMU, cedolare secca, condominio, manutenzione, assicurazione, periodi di sfitto: rendimento netto <strong>2-4%</strong></li>
<li>Da confrontare con ETF globali al 5-7% reale, con liquidità immediata e zero gestione</li>
</ul>

<h3>Rischi Specifici dell'Immobiliare in Italia</h3>
<ul>
<li><strong>Morosità</strong>: lo sfratto in Italia richiede mediamente 12-18 mesi e ha costi legali significativi</li>
<li><strong>Manutenzione straordinaria</strong>: una caldaia (3.000€), un tetto (spesa condominiale), il rifacimento della facciata</li>
<li><strong>Rischio normativo</strong>: le regole sugli affitti cambiano spesso</li>
<li><strong>Concentrazione</strong>: un immobile in una singola città è l'opposto della diversificazione</li>
</ul>

<h3>La Prima Casa nel Calcolo FIRE</h3>
<p>Se possiedi la prima casa senza mutuo, le tue spese in FIRE sono significativamente più basse (niente affitto/rata). Questo abbassa il FIRE Number:</p>

<div class="example">
<strong>Impatto della prima casa:</strong><br>
Con affitto 800€/mese: spese annue 28.000€ → FIRE Number 700.000€<br>
Senza affitto (casa di proprietà): spese annue 18.400€ → FIRE Number 460.000€<br>
Differenza: <strong>240.000€</strong> in meno da accumulare!
</div>

<div class="tip">
<strong>Consiglio:</strong> Se hai intenzione di restare nella stessa zona per 10+ anni, comprare la prima casa può avere senso per il FIRE, perché elimina la voce di spesa più grande. Ma non comprare per investimento: in Italia il rendimento immobiliare medio è stato inferiore all'inflazione per 15 anni. Il vero investimento è il portafoglio finanziario diversificato globalmente.
</div>

<div class="warning">
<strong>Attenzione:</strong> Non confondere il valore della prima casa con il patrimonio investibile per il FIRE. La casa in cui vivi non genera reddito. Un patrimonio di 500.000€ investito è molto diverso da una casa da 400.000€ + 100.000€ investiti.
</div>
`
	},

	{
		id: 'debiti-e-fire',
		number: 22,
		title: 'Debiti e FIRE',
		category: 'Strategie Avanzate',
		icon: '💳',
		summary:
			'Strategia debiti per il FIRE: quando estinguere il mutuo anticipatamente e quando investire, detrazioni fiscali.',
		content: `
<h3>Debiti Buoni e Debiti Cattivi</h3>
<p>Non tutti i debiti sono uguali. Nell'ottica FIRE, la domanda fondamentale è: <strong>il rendimento atteso dei tuoi investimenti supera il tasso di interesse del debito?</strong> Se sì, conviene investire anziché ripagare il debito anticipatamente.</p>

<h3>La Gerarchia dei Debiti</h3>
<p>Elimina i debiti in questo ordine di priorità:</p>

<ol>
<li><strong>Carte di credito revolving</strong> (15-25% di interesse) — Emergenza assoluta. Ripaga immediatamente. Nessun investimento al mondo rende il 20%.</li>
<li><strong>Prestiti al consumo</strong> (5-12%) — Ripaga rapidamente. Non fare prestiti per beni di consumo.</li>
<li><strong>Finanziamento auto</strong> (4-8%) — Se possibile, compra auto usate in contanti.</li>
<li><strong>Prestiti studenteschi</strong> (rari in Italia, ma se presenti, tipicamente 3-5%)</li>
<li><strong>Mutuo prima casa</strong> (2-4% storico) — Questo è il debito "buono" da analizzare attentamente.</li>
</ol>

<h3>Il Dilemma del Mutuo: Estinguere o Investire?</h3>
<p>Questa è la decisione finanziaria più importante per molti aspiranti FIRE italiani. Analizziamo i numeri:</p>

<div class="example">
<strong>Scenario: Mutuo residuo 120.000€ a tasso fisso 2,5%, 15 anni rimasti. Hai 120.000€ disponibili.</strong><br><br>
<strong>Opzione A: Estingui il mutuo</strong><br>
Risparmi gli interessi residui: circa 24.000€ su 15 anni.<br>
Rendimento "garantito": 2,5% annuo (risk-free).<br>
Rata eliminata: ~800€/mese che puoi investire da ora.<br><br>

<strong>Opzione B: Investi i 120.000€ in ETF globali</strong><br>
Rendimento atteso: 7% nominale, ~5% reale.<br>
Dopo 15 anni (al 5% reale): 120.000€ → circa 250.000€<br>
Meno interessi mutuo pagati: 250.000€ - 24.000€ = 226.000€ netto<br>
Ma devi pagare 26% sulle plusvalenze: (250.000-120.000) × 26% = 33.800€<br>
Risultato netto: circa <strong>192.000€</strong> (vs 120.000€ dell'opzione A)<br><br>

<strong>Matematicamente, l'Opzione B vince di ~72.000€.</strong><br>
Ma il rendimento del 5% non è garantito. In scenari sfavorevoli, l'Opzione A potrebbe vincere.
</div>

<h3>Fattori da Considerare Oltre la Matematica</h3>

<ul>
<li><strong>Detrazione interessi mutuo prima casa</strong>: il 19% degli interessi passivi (fino a 4.000€ di interessi/anno) è detraibile dall'IRPEF. Questo riduce il costo effettivo del mutuo. Un mutuo al 3% diventa effettivamente al ~2,4% con la detrazione.</li>
<li><strong>Pace mentale</strong>: molte persone dormono meglio senza debiti. Il valore psicologico di "avere la casa pagata" è reale e non quantificabile.</li>
<li><strong>Flessibilità in FIRE</strong>: senza mutuo, le spese fisse sono molto più basse. Questo riduce il FIRE Number e aumenta la resilienza nei mercati negativi.</li>
<li><strong>Rischio del reddito</strong>: se perdi il lavoro, il mutuo va comunque pagato. Senza mutuo, puoi sopravvivere con molto meno.</li>
</ul>

<h3>Strategia Ibrida (Spesso la Migliore)</h3>
<p>Un compromesso spesso funziona meglio delle soluzioni estreme:</p>
<ul>
<li>Mantieni il mutuo se il tasso è sotto il 3%</li>
<li>Investi la differenza, ma mantieni 6-12 mesi di rate come fondo di emergenza specifico per il mutuo</li>
<li>Man mano che ti avvicini al FIRE, valuta l'estinzione anticipata per abbassare le spese fisse</li>
<li>Se il tasso supera il 4-5% (mutui recenti a tasso variabile), valuta la surroga o l'estinzione parziale</li>
</ul>

<h3>Mutuo in Fase FIRE</h3>
<p>Arrivare al FIRE con un mutuo ancora attivo non è ideale ma è possibile:</p>
<ul>
<li>La rata del mutuo è una spesa fissa che aumenta il FIRE Number</li>
<li>Il portafoglio deve generare abbastanza per coprire spese + rata</li>
<li>Rischio: in un mercato ribassista, devi comunque pagare la rata</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Se hai un mutuo a tasso fisso sotto il 2,5%, quasi certamente conviene investire anziché estinguere. Se il tasso è sopra il 4%, quasi certamente conviene estinguere. Nella zona grigia (2,5-4%), la scelta dipende dalla tua tolleranza al rischio e dalla vicinanza al FIRE.
</div>

<div class="warning">
<strong>Attenzione:</strong> Mai usare debiti per investire (leva finanziaria). La strategia "prendo un prestito al 5% e investo al 7%" sembra logica ma è estremamente rischiosa. Se il mercato scende del 30%, devi comunque ripagare il prestito. Il debito amplifica sia i guadagni che le perdite.
</div>

<h3>Ammortamento francese: come si comporta davvero il mutuo</h3>
<p>Il calcolatore ora usa il <strong>piano di ammortamento francese</strong> esatto (rata costante, quota interessi decrescente, quota capitale crescente) per stimare il capitale residuo a una data futura. La vecchia approssimazione lineare sottostimava il debito residuo nei primi anni (quando paghi quasi solo interessi) e lo sovrastimava negli ultimi (quando paghi quasi solo capitale).</p>
<p>Le funzioni in <code>family.ts</code>:</p>
<ul>
<li><code>mortgageRemainingBalanceAt</code>: capitale residuo a qualunque anno futuro, formula chiusa</li>
<li><code>frenchAmortizationSchedule</code>: piano completo mese per mese (utile per "vedi rata per rata")</li>
<li><code>mortgageAnnualInterest</code>: solo la quota interessi di un anno (utile per la detrazione IRPEF 19% fino a 4.000€ se prima casa)</li>
</ul>
<p>Per chi ha un mutuo prima casa: ricordati che gli interessi passivi (NON la quota capitale) sono detraibili al 19% fino a 4.000€/anno, valore che il calcolatore puo' separare dal flusso totale grazie a <code>mortgageAnnualInterest</code>. Su un mutuo medio nei primi anni gli interessi superano i 4.000€/anno, quindi la detrazione si "tappa" a 760€/anno e poi degrada.</p>
`
	},

	{
		id: 'monitoraggio-ribilanciamento',
		number: 23,
		title: 'Monitoraggio e Ribilanciamento',
		category: 'Strategie Avanzate',
		icon: '⚖️',
		summary:
			'Come e quando ribilanciare il portafoglio, checklist annuale e consigli di finanza comportamentale.',
		content: `
<h3>Il Pilota Automatico Non Basta</h3>
<p>Anche il miglior piano FIRE richiede manutenzione periodica. Il ribilanciamento è il processo di riportare l'asset allocation al target originale quando i movimenti di mercato l'hanno spostata. È una delle poche strategie di investimento che è allo stesso tempo prudente e potenzialmente redditizia.</p>

<div class="tip">
<strong>Ticker di mercato (dashboard):</strong> la dashboard può mostrare un <strong>ticker</strong> con le quotazioni in tempo reale (indici, ETF, oro, cambio EUR/USD). Per ottenerle serve una chiamata a un servizio esterno (Yahoo Finance) — l'unica eccezione al principio "tutto gira nel browser". Se preferisci che l'app non contatti alcun server esterno, puoi <strong>disattivare il ticker</strong> da <em>Impostazioni → Ticker di mercato</em> (di default è attivo).
</div>

<h3>Cos'è il Ribilanciamento</h3>
<p>Se il tuo target è 80% azioni / 20% obbligazioni e dopo un anno di mercato positivo sei a 85/15, il ribilanciamento consiste nel vendere il 5% di azioni e comprare obbligazioni per tornare a 80/20.</p>

<p>Perché farlo?</p>
<ul>
<li><strong>Mantiene il livello di rischio desiderato</strong> — Senza ribilanciamento, dopo anni di mercato positivo saresti quasi tutto in azioni (più rischio di quanto voluto)</li>
<li><strong>Forza a "vendere alto, comprare basso"</strong> — Vendi ciò che è salito, compri ciò che è sceso. Controintuitivo ma statisticamente vantaggioso.</li>
<li><strong>Disciplina</strong> — Rimuove le emozioni dal processo di investimento</li>
</ul>

<h3>Quando Ribilanciare: Due Approcci</h3>

<h3>1. Ribilanciamento a Calendario</h3>
<p>Ribilanci a date fisse (annuale, semestrale, trimestrale):</p>
<ul>
<li><strong>Pro:</strong> Semplice, prevedibile, nessuna decisione da prendere</li>
<li><strong>Contro:</strong> Potresti ribilanciare quando non necessario, o non farlo quando serve</li>
<li><strong>Frequenza ideale:</strong> Una volta l'anno è sufficiente. Più frequente non migliora i risultati e aumenta i costi fiscali (ogni vendita genera potenziale capital gain).</li>
</ul>

<h3>2. Ribilanciamento a Soglia</h3>
<p>Ribilanci solo quando l'allocazione devia dal target oltre una soglia (es. 5% o 10%):</p>
<ul>
<li><strong>Pro:</strong> Intervieni solo quando serve, meno operazioni, meno tasse</li>
<li><strong>Contro:</strong> Devi monitorare regolarmente, richiede più disciplina</li>
<li><strong>Soglia consigliata:</strong> 5% di deviazione assoluta (es. da 80/20 a 75/25 o 85/15)</li>
</ul>

<h3>Ribilanciamento Fiscalmente Efficiente</h3>
<p>In Italia, vendere per ribilanciare genera capital gain tassabili. Strategie per minimizzare l'impatto:</p>
<ul>
<li><strong>Ribilanciamento con nuovi flussi:</strong> Invece di vendere, usa i nuovi risparmi per comprare la classe di asset sottopesata. Nessuna vendita = nessuna tassa.</li>
<li><strong>Ribilanciamento con i prelievi:</strong> In fase FIRE, preleva dalla classe di asset sovrappesata. Stai già vendendo, tanto vale farlo strategicamente.</li>
<li><strong>Ribilanciamento con dividendi/cedole:</strong> Usa i proventi per comprare la classe sottopesata.</li>
</ul>

<h3>Checklist Annuale del Piano FIRE</h3>
<p>Una volta l'anno (suggerimento: a gennaio), fai questa revisione:</p>
<ul>
<li>☐ Aggiorna il patrimonio netto totale</li>
<li>☐ <strong>Registra uno snapshot nella pagina Performance</strong> per tracciare il TWR (Time-Weighted Return) nel tempo</li>
<li>☐ Verifica le spese reali dell'anno vs budget</li>
<li>☐ Ricalcola il FIRE Number con le spese aggiornate</li>
<li>☐ Calcola la percentuale di avanzamento verso il FIRE</li>
<li>☐ Ribilancia il portafoglio se necessario</li>
<li>☐ Verifica la situazione delle minusvalenze (scadono dopo 4 anni!)</li>
<li>☐ Rivedi l'assicurazione sanitaria e sulla vita</li>
<li>☐ Aggiorna la simulazione Monte Carlo con i nuovi dati</li>
<li>☐ <strong>Confronta il tuo rendimento vs S&amp;P 500</strong> nella pagina Performance per verificare l'alpha</li>
<li>☐ Verifica i contributi al fondo pensione (massimizzati?)</li>
<li>☐ Controlla l'estratto conto contributivo INPS</li>
</ul>

<h3>Finanza Comportamentale: Il Nemico Sei Tu</h3>
<p>La ricerca mostra che l'investitore medio sottoperforma il mercato del 2-3% annuo a causa di decisioni emotive. Gli errori più comuni:</p>
<ul>
<li><strong>Panic selling:</strong> Vendere durante i crolli. I mercati si riprendono sempre (finora), ma chi vende trasforma una perdita temporanea in permanente.</li>
<li><strong>FOMO (Fear of Missing Out):</strong> Comprare dopo un forte rialzo, inseguendo il trend. Spesso compri ai massimi.</li>
<li><strong>Overconfidence:</strong> "Questa volta è diverso" o "Sono più bravo del mercato". Lo stock picking batte l'indice solo nel 10% dei casi su 15 anni.</li>
<li><strong>Anchoring:</strong> "Ho comprato a 100, non vendo sotto 100". Il prezzo di acquisto è irrilevante per le decisioni future.</li>
</ul>

<h3>Tracciare la Performance nel Tempo</h3>
<p>La pagina <strong>Performance</strong> dell'app ti permette di registrare snapshot periodici del patrimonio e calcola automaticamente il <strong>TWR (Time-Weighted Return)</strong>, neutralizzando i flussi di cassa. È lo standard usato dai gestori professionali per valutare l'alpha rispetto a un benchmark come l'S&amp;P 500. Registrare uno snapshot una volta l'anno (o al ribilanciamento) costruisce una serie storica personale da confrontare con i mercati.</p>

<div class="tip">
<strong>Consiglio:</strong> La strategia migliore contro la finanza comportamentale è l'automazione: PAC automatico, ribilanciamento a date fisse, regole scritte per i momenti di crisi. Scrivi un "Investment Policy Statement" personale quando sei calmo e razionale, e seguilo alla lettera quando il mercato impazzisce.
</div>

<div class="warning">
<strong>Attenzione:</strong> Non controllare il portafoglio ogni giorno. Gli studi mostrano che più frequentemente controlli, più è probabile che fai operazioni inutili e dannose. Una volta al mese per un controllo rapido, una volta l'anno per la revisione completa.
</div>
`,
		appLink: '/performance/',
		appLinkLabel: 'Vai alla pagina Performance'
	},

	{
		id: 'assistente-ai',
		number: 24,
		title: 'Assistente AI (privacy e costi zero)',
		category: 'Strategie Avanzate',
		icon: '🤖',
		summary:
			'Un assistente AI opzionale, disattivato di default, che gira sul tuo dispositivo: zero costi, nessun dato inviato a server esterni. Spiega i tuoi numeri, non li inventa.',
		content: `
<h3>Un assistente che rispetta la privacy (e non costa nulla)</h3>
<p>FIRE Planner puo' affiancarti un <strong>assistente AI opzionale</strong> che spiega in parole semplici i risultati gia' calcolati dal motore (FIRE number, tasso di successo Monte Carlo, fisco). E' <strong>disattivato di default</strong>: lo abiliti tu, quando vuoi, da <em>Impostazioni</em>.</p>

<p>Coerente con il principio cardine dell'app — <strong>tutto resta sul tuo dispositivo</strong> — l'assistente NON usa servizi a pagamento e <strong>non invia i tuoi dati a nessun server</strong>. Per questo non ha alcun costo, ne' per te ne' per chi mette a disposizione l'app.</p>

<h3>Come funziona: due modi, entrambi locali</h3>
<ul>
<li><strong>AI integrata nel browser</strong> (Chrome/Edge recenti, "Gemini Nano"): il modello e' gia' nel browser. Non scarica nulla dall'app e funziona anche sulla versione pubblica online. Qualita' adatta a spiegazioni semplici.</li>
<li><strong>Ollama in locale</strong>: se installi <a href="https://ollama.com" target="_blank" rel="noopener">Ollama</a> sul tuo PC, l'app vi si collega su <code>http://localhost</code>. Qualita' superiore (modelli piu' grandi), ma richiede di eseguire l'app in locale (scaricando il sorgente da GitHub) perche' i browser bloccano le chiamate a localhost da un sito https.</li>
</ul>

<div class="tip">
<strong>Perche' non scarichiamo un modello noi?</strong> Scaricare un modello "pesante" (diversi GB) consumerebbe banda e spazio. Abbiamo scelto di NON farlo: l'app usa solo l'AI che e' gia' sul tuo dispositivo (browser o Ollama). Se non c'e' nessun provider, l'assistente semplicemente non compare e l'app funziona identica.</div>

<h3>Regola d'oro: spiega, non calcola</h3>
<p>L'assistente <strong>non calcola mai</strong> numeri fiscali o finanziari: quelli li produce il motore deterministico dell'app. L'AI riceve i numeri gia' pronti e li <strong>spiega/commenta</strong>. Non inventa aliquote o coefficienti e non da' consigli operativi di investimento.</p>

<div class="warning">
<strong>Attenzione:</strong> l'assistente e' uno strumento educativo, <strong>non e' consulenza finanziaria</strong>. Le risposte di un'AI possono contenere errori: verifica sempre i numeri nelle sezioni dedicate dell'app e, per decisioni importanti, rivolgiti a un professionista.</div>

<h3>Come attivarlo e usarlo</h3>
<p>1) In <em>Impostazioni → Assistente AI</em> attiva l'interruttore e premi "Rileva provider": vedrai cosa e' disponibile sul tuo dispositivo. Se usi Ollama, l'indirizzo di default e' <code>http://localhost:11434</code> e il <strong>modello si sceglie da un menu a tendina</strong> tra quelli installati, con il piu' adatto all'app gia' <strong>selezionato di default</strong>.</p>
<p>2) Apri la voce <em>Assistente AI</em> nel menu laterale: e' una <strong>chat</strong> che risponde basandosi sui tuoi numeri (FIRE number, fisco, pensione) e sui contenuti di questa guida.</p>

<h3>Voce (opzionale)</h3>
<p>Se il browser lo supporta, puoi <strong>dettare</strong> la domanda col microfono e farti <strong>leggere le risposte ad alta voce</strong> (sintesi vocale del browser). Tutto in locale, nessun audio inviato a server. Per una voce piu' naturale e' possibile, eseguendo l'app in locale, collegare motori TTS esterni (es. CosyVoice).</p>
`,
		appLink: '/assistente',
		appLinkLabel: "Apri l'Assistente AI"
	},

	// ============================================================
	// CATEGORY: Preparazione Finale (Steps 25-26)
	// ============================================================
	{
		id: 'community',
		number: 25,
		title: 'Community Benchmark',
		category: 'Preparazione Finale',
		icon: '🤝',
		summary:
			'Confronta il tuo percorso con altri utenti in forma anonima, via link. Nessun server: i dati lasciano il dispositivo solo se lo decidi tu.',
		appLink: '/community/',
		appLinkLabel: 'Vai alla Community',
		content: `
<h3>Confrontarsi con gli altri, restando anonimi</h3>
<p>Il FIRE e' spesso un percorso solitario: pochi conoscenti sanno cosa sia un SWR. La pagina <strong>Community Benchmark</strong> ti fa confrontare il tuo percorso con quello di altri utenti dell'app — in forma <strong>completamente anonima</strong> e <strong>senza alcun server centrale</strong>.</p>

<h3>Come avviene la condivisione (solo per scelta esplicita)</h3>
<p>Coerente col principio dell'app — <strong>nessun dato lascia il dispositivo se non lo decidi tu</strong> — la condivisione funziona cosi':</p>
<ul>
<li><strong>Condividi il tuo scenario</strong>: l'app <strong>anonimizza</strong> il tuo profilo (niente nome, niente dati personali) e genera un <strong>link</strong>. Nel link finiscono solo dati aggregati: <strong>fascia d'eta'</strong>, <strong>regione</strong>, <strong>fascia di reddito</strong>, tasso di risparmio, FIRE Number, anni al FIRE, dimensione del portafoglio, allocazione e tasso di prelievo. Nessun importo puntuale identificativo, nessun nome.</li>
<li><strong>Il link e' il veicolo</strong>: i dati viaggiano <strong>dentro il link stesso</strong> (codificati nell'indirizzo), non su un database centrale. Lo condividi dove vuoi — un forum, una chat — oppure lo tieni per te.</li>
<li><strong>Importa scenari altrui</strong>: incolli un link ricevuto (o apri un link con i dati) e quello scenario entra nel tuo benchmark. Aprendo direttamente un link di condivisione, lo scenario viene aggiunto in automatico.</li>
</ul>

<h3>Cosa vedi</h3>
<ul>
<li><strong>Statistiche della community</strong>: tasso di risparmio medio, FIRE Number medio, anni al FIRE medi, portafoglio e allocazione medi.</li>
<li><strong>Il tuo profilo vs la community</strong>: le tue metriche a confronto con le medie, colorate in verde/rosso.</li>
<li><strong>Distribuzioni</strong> per <strong>tipo di FIRE</strong> (Lean/FIRE/Fat/Barista/Coast) e per <strong>regione</strong>.</li>
<li><strong>Tabella</strong> di tutti gli scenari importati, con filtri per tipo, regione e fascia d'eta'.</li>
</ul>

<div class="warning">
<strong>La privacy prima di tutto:</strong> gli scenari importati vivono <strong>solo nel tuo browser</strong> (memoria locale del dispositivo). Non esiste un server della community: se non condividi e non importi nulla, la pagina resta vuota. Nessuno puo' risalire a te dai dati anonimizzati, ma ricorda comunque di non inserire informazioni sensibili nei campi liberi del profilo prima di condividere.
</div>

<div class="example">
<strong>Esempio d'uso:</strong> hai un tasso di risparmio del 42% e ti sembra alto. Importi una decina di scenari dalla community e scopri che la media e' 38%: sei sopra, ma non un caso isolato. Vedi anche che il tuo FIRE Number e' in linea con chi ha spese simili nella tua fascia d'eta'. E' un modo per <strong>tarare le aspettative</strong> e sentirsi meno soli nel percorso.
</div>

<div class="tip">
<strong>Consiglio:</strong> usa il benchmark come stimolo, non come classifica. Ogni percorso FIRE ha vincoli diversi (stipendi, citta', famiglia): un tasso di risparmio piu' basso non e' un fallimento, e uno piu' alto non e' automaticamente sostenibile. Confronta le idee, non le persone.
</div>
`
	},

	{
		id: 'checklist-finale',
		number: 26,
		title: 'Checklist Finale FIRE',
		category: 'Preparazione Finale',
		icon: '✅',
		summary:
			'La checklist completa pre-FIRE: fondo emergenza, assicurazioni, pianificazione successoria, salute e aspetti sociali.',
		content: `
<h3>Sei Pronto per il FIRE?</h3>
<p>Hai accumulato il patrimonio necessario, le simulazioni sono positive, hai un piano di prelievo. Ma prima di lasciare il lavoro, verifica ogni punto di questa checklist completa. Saltare anche solo uno di questi aspetti potrebbe compromettere il tuo FIRE.</p>

<h3>Finanze: I Fondamentali</h3>
<ul>
<li>☐ <strong>FIRE Number raggiunto</strong> — Il patrimonio investito (esclusa la prima casa) copre almeno 25-30 volte le spese annuali</li>
<li>☐ <strong>Fondo di emergenza</strong> — 6-12 mesi di spese in liquidità pura (conto deposito o conto corrente separato). Questo è IN AGGIUNTA al patrimonio FIRE.</li>
<li>☐ <strong>Cash buffer</strong> — 2-3 anni di spese in strumenti a basso rischio (BOT, conti deposito vincolati, BTP a breve scadenza) per il rischio sequenza</li>
<li>☐ <strong>Zero debiti ad alto interesse</strong> — Nessuna carta revolving, nessun prestito al consumo, nessun finanziamento auto</li>
<li>☐ <strong>Mutuo sotto controllo</strong> — Se presente, la rata è sostenibile anche senza reddito da lavoro. Idealmente, il mutuo è estinto.</li>
<li>☐ <strong>Simulazione Monte Carlo positiva</strong> — Almeno 90-95% di successo su 40+ anni con i tuoi parametri reali</li>
</ul>

<h3>Fiscalità e Previdenza</h3>
<ul>
<li>☐ <strong>Strategia di prelievo definita</strong> — Sai da quali conti prelevare e in quale ordine per ottimizzare le tasse</li>
<li>☐ <strong>Fondo pensione massimizzato</strong> — Hai versato i 5.300€/anno per il numero massimo di anni possibile. Piano RITA definito.</li>
<li>☐ <strong>Contributi INPS verificati</strong> — Estratto conto contributivo aggiornato. Requisito minimo di 20 anni raggiunto (o piano per raggiungerlo con versamenti volontari)</li>
<li>☐ <strong>Pensione INPS stimata</strong> — Sai quanto riceverai e quando, con un margine conservativo del -15%</li>
<li>☐ <strong>Piano di Gap</strong> — Hai un piano chiaro per gli anni tra FIRE e pensione INPS (portafoglio + RITA + eventuale reddito part-time)</li>
<li>☐ <strong>Situazione fiscale pulita</strong> — Nessun contenzioso con l'Agenzia delle Entrate, dichiarazioni in regola, quadro RW compilato se hai investimenti all'estero</li>
</ul>

<h3>Assicurazioni e Protezione</h3>
<ul>
<li>☐ <strong>Assicurazione sanitaria</strong> — In Italia il SSN copre molto, ma valuta un'integrativa (200-500€/anno) per visite specialistiche e dentista</li>
<li>☐ <strong>Assicurazione sulla vita</strong> — Se hai familiari a carico (coniuge, figli), una TCM (Temporanea Caso Morte) protegge la famiglia. Costo: 200-400€/anno per 200.000€ di copertura. Non necessaria se non hai persone a carico.</li>
<li>☐ <strong>Assicurazione RC capofamiglia</strong> — Copre danni a terzi. Costa 100-150€/anno, protegge da potenziali catastrofi finanziarie (incidente con bicicletta che causa danni a una persona).</li>
<li>☐ <strong>Assicurazione casa</strong> — Incendio, furto, danni da acqua. Specialmente se la casa è il tuo asset principale. 150-300€/anno.</li>
<li>☐ <strong>Invalidità/LTC</strong> — Valuta una copertura per la non autosufficienza (Long Term Care), specialmente se non hai figli. I costi di una RSA sono 1.500-3.000€/mese.</li>
</ul>

<h3>Pianificazione Successoria</h3>
<ul>
<li>☐ <strong>Testamento</strong> — Anche se giovane, un testamento evita problemi. In Italia la "legittima" riserva una quota agli eredi necessari (coniuge, figli), ma puoi disporre della "disponibile".</li>
<li>☐ <strong>Beneficiari designati</strong> — Assicurazioni vita, fondo pensione: verifica che i beneficiari siano aggiornati</li>
<li>☐ <strong>DAT (Disposizioni Anticipate di Trattamento)</strong> — Biotestamento. Facoltativo ma importante.</li>
<li>☐ <strong>Procura</strong> — Una procura a persona di fiducia per gestire gli affari se diventi incapace</li>
<li>☐ <strong>Documentazione accessibile</strong> — Il partner/familiare di fiducia sa dove sono gli investimenti, le password, i contatti dei professionisti (commercialista, broker)</li>
</ul>

<h3>Salute e Benessere</h3>
<ul>
<li>☐ <strong>Check-up medico completo</strong> — Prima di lasciare il lavoro e la possibilità di usufruire del welfare aziendale</li>
<li>☐ <strong>Dentista in regola</strong> — Le cure dentali costose vanno fatte mentre hai ancora lo stipendio</li>
<li>☐ <strong>Piano di attività fisica</strong> — Il FIRE senza struttura può portare a sedentarietà. Palestra, sport, camminate: pianifica in anticipo</li>
<li>☐ <strong>Salute mentale</strong> — Molte persone che raggiungono il FIRE attraversano una crisi di identità. "Se non sono il mio lavoro, chi sono?" Preparati psicologicamente.</li>
</ul>

<h3>Aspetti Sociali e Pratici</h3>
<ul>
<li>☐ <strong>Piano di attività</strong> — Come riempirai le 40+ ore settimanali che prima erano lavoro? Hobby, volontariato, progetti personali, viaggi, famiglia</li>
<li>☐ <strong>Rete sociale</strong> — Molte amicizie sono legate al lavoro. Hai relazioni al di fuori dell'ufficio?</li>
<li>☐ <strong>Conversazione con il partner</strong> — Se sei in coppia, il partner è d'accordo? Ha gli stessi obiettivi? Il FIRE non funziona se uno dei due non è allineato.</li>
<li>☐ <strong>Figli (se presenti)</strong> — Il piano copre le spese per i figli (istruzione, attività, università)?</li>
<li>☐ <strong>Piano B</strong> — Se tutto va male, puoi tornare a lavorare? Mantieni competenze e rete professionale aggiornate almeno nei primi 3-5 anni di FIRE</li>
<li>☐ <strong>Trial run</strong> — Prima di lasciare il lavoro, prova a vivere con il budget FIRE per 6-12 mesi. È sostenibile? Ti rende felice?</li>
</ul>

<div class="tip">
<strong>Consiglio:</strong> Il FIRE non è un evento ma un processo. Non deve essere tutto perfetto al momento esatto della "data FIRE". Puoi fare una transizione graduale: ridurre le ore, passare a freelance, prenderti un anno sabbatico. Testa le acque prima di tuffarti.
</div>

<div class="warning">
<strong>Attenzione:</strong> Il rischio più sottovalutato del FIRE è la noia e la perdita di scopo. Il lavoro, con tutti i suoi difetti, fornisce struttura, scopo sociale, sfide intellettuali e identità. Non lasciare il lavoro solo perché puoi. Lascialo perché hai qualcosa di meglio da fare con il tuo tempo. Il FIRE è un mezzo, non un fine.
</div>

<h3>La Regola d'Oro Finale</h3>
<p>Se hai completato tutti i punti di questa checklist, sei in una posizione eccezionale. Ricorda: non devi essere perfetto. Il fatto stesso di aver letto fino a qui e di aver pianificato ti mette nel top 1% della consapevolezza finanziaria. Il FIRE è un percorso, e ogni passo — anche piccolo — ti avvicina alla libertà finanziaria.</p>

<p><strong>Congratulazioni per il percorso fatto. Ora vai e vivi la vita che hai scelto.</strong></p>
`
	}
];

export function getStepById(id: string): GuideStep | undefined {
	return guideSteps.find((s) => s.id === id);
}

export function getStepByNumber(num: number): GuideStep | undefined {
	return guideSteps.find((s) => s.number === num);
}

export function getStepsByCategory(category: string): GuideStep[] {
	return guideSteps.filter((s) => s.category === category);
}

export function getAdjacentSteps(id: string): { prev?: GuideStep; next?: GuideStep } {
	const idx = guideSteps.findIndex((s) => s.id === id);
	return {
		prev: idx > 0 ? guideSteps[idx - 1] : undefined,
		next: idx < guideSteps.length - 1 ? guideSteps[idx + 1] : undefined
	};
}
