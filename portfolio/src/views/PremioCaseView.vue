<script setup>
import BenchmarkChart from '@/components/case/BenchmarkChart.vue'
import PostHeading from '@/components/map/PostHeading.vue'
import ContourLines from '@/components/map/ContourLines.vue'
import PhoneMockup from '@/components/PhoneMockup.vue'

const screens = [
    { src: '/images/premio/forside.png', alt: 'Forsiden: At leve med kontrolscanninger', caption: 'Forside' },
    { src: '/images/premio/forlob.png', alt: 'Forløbssiden: Hvor er du i dit forløb?', caption: 'Forløb' },
    { src: '/images/premio/paarorende.png', alt: 'Pårørende-siden: At være pårørende', caption: 'Pårørende' },
]

const facts = [
    { label: 'Periode', value: 'Praktik aug.–okt. 2026, derefter studiejob' },
    { label: 'Rolle', value: 'Designer og webudvikler' },
    { label: 'Organisation', value: 'Odense Universitetshospital · PREMIO COLLAB' },
    { label: 'Målgruppe', value: 'Patienter med metastatisk brystkræft og pårørende' },
]

const stack = ['Figma', 'Vue', 'SCSS tokens', 'Cloudflare Pages', 'GitHub CI/CD', 'Python', 'Ollama', 'ChromaDB', 'WebLLM', 'transformers.js', 'Mistral API']

const timeline = [
    { phase: 'Forstå', text: 'Tidsplan og content tree over sider og navigation. Research i UX for seniorer med udgangspunkt i borger.dk og MineAftaler.' },
    { phase: 'Lo-fi', text: 'Wireframes i Figma, koblet til en klikbar prototype og testet med en patient i en åben workshop.' },
    { phase: 'Hi-fi', text: 'Mobilprototype med egne illustrationer genereret i Recraft ud fra prompts skrevet sammen med Claude. Testet igen med patient og pårørende.' },
    { phase: 'Kode', text: 'Sider, værktøjer og routing implementeret. Hostet på Cloudflare Pages med auto-deploy fra GitHub, så lederen altid kunne se den nyeste version.' },
    { phase: 'Online workshop', text: 'Fem deltagere med concurrent think-aloud. Den største ændring kom her: appen gik fra mange sider til fire, og navigationen blev lagt om.' },
    { phase: 'Responsiv', text: 'Mobile-first-designet udvidet til tablet (750 px) og desktop (1250 px).' },
    { phase: 'Klinikere', text: 'Workshops med psykolog, hospitalspræst og en samlet klinikerworkshop, der validerede indhold og værktøjer.' },
    { phase: 'Aflevering', text: 'Breadcrumbs, tekstrettelser, engelsk oversættelse, README, arkitekturbeskrivelse og et levende designsystem.' },
]

const a11y = [
    { k: '8,0:1', v: 'Kontrast på primærfarven. Målt, ikke vurderet med øjet: den første blå havde 7,6:1 og blev justeret.' },
    { k: '44 px', v: 'Minimumsstørrelse på klikbare elementer med luft omkring, så de er lette at ramme i en stresset situation.' },
    { k: 'Tab', v: 'Alle sider testet med tastaturnavigation og synligt fokus.' },
    { k: 'Sprog', v: 'Enkel tone, fordi brugerne ofte læser, mens de er bekymrede.' },
]

const tradeoffs = [
    { head: 'Lokal server', text: 'Svartiden faldt fra 90 til 17 sek. på CPU med en mindre model og en flersproget embedding. Men AI-løsningen måtte ikke ligge på regionens server.' },
    { head: 'Cloud-API (Mistral)', text: 'Markant hurtigere og europæisk, men brugernes spørgsmål forlader enheden. Det er et sikkerhedsspørgsmål, som organisationen skulle tage stilling til.' },
    { head: 'I browseren (WebGPU)', text: 'Ingen server, og intet forlader enheden. Kravet er en model, der er lille nok til at downloade, kompatibel med WebGPU og god til dansk på én gang.' },
]

const stats = [
    { num: '0,80', sub: 'vs 0,43', label: 'Bedste model (Qwen3.5 2B via WebLLM) mod søgning alene' },
    { num: '77,5 s', sub: '→ 3,2 s', label: 'Samme model, to runtimes (transformers.js vs. WebLLM). Runtimen betød mere end modellen.' },
    { num: '≈ 1 GB', sub: '', label: 'Under 1 GB scorede ingen model mere end 0,13 over søgningen alene' },
]

const learnings = [
    'Afklar hosting- og driftskrav, før du vælger teknologi. Havde jeg spurgt AI-eksperten om hosting tidligere, havde jeg sparet uger.',
    'En midlertidig løsning kan være den rigtige, hvis den besvarer det spørgsmål, du har brug for svar på.',
    'Stop en teknisk retning, når data siger nej, også selvom du har brugt tid på den.',
    'Hav ét sted til begrundelser, fx gode commit-beskeder koblet til en kort beslutningslog, i stedet for at skrive det samme flere steder.',
    'Planlæg en kort opfølgningstest efter store ændringer, så du ved, om de virkede.',
]
</script>

<template>
    <article>
        <!-- Start -->
        <header class="band band--course band--course-start case-hero" style="--course-top: 9.4rem">
            <ContourLines :hills="[{ cx: 1100, cy: 300, r: 30, step: 26, rings: 10, seed: 2.2 }, { cx: 250, cy: 820, r: 20, step: 24, rings: 6, seed: 0.9 }]" />
            <div class="band__inner case-hero__inner">
                <span class="case-hero__start" aria-hidden="true">
                    <svg viewBox="0 0 44 44" width="44" height="44">
                        <polygon points="22,5 40,37 4,37" fill="var(--ground)" stroke="var(--overprint)" stroke-width="3" stroke-linejoin="round" />
                    </svg>
                </span>
                <RouterLink :to="{ path: '/', hash: '#projekter' }" class="text-link back">← Alle cases</RouterLink>
                <p class="label case-hero__label">Case · Sundheds-IT · PREMIO COLLAB</p>
                <h1 class="case-hero__title">Støtteapp til patienter i kontrolscanninger</h1>
                <p class="lead">
                    En webapplikation, der fortæller patienter med metastatisk brystkræft og deres pårørende, hvad der
                    sker før og efter en kontrolscanning, og hvad der kan hjælpe dem undervejs. Den er bygget i
                    EU-projektet PREMIO COLLAB på Odense Universitetshospital, hvor jeg i dag arbejder som
                    webudvikler i studiejob.
                </p>
                <div class="actions">
                    <a href="https://metastatiskbrystkraeft.pages.dev/" target="_blank" rel="noopener noreferrer" class="btn">
                        Se live app <span aria-hidden="true">↗</span><span class="visually-hidden">(åbner i nyt vindue)</span>
                    </a>
                    <a href="https://metastatiskbrystkraeft.pages.dev/design-system" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">
                        Designsystem <span aria-hidden="true">↗</span><span class="visually-hidden">(åbner i nyt vindue)</span>
                    </a>
                </div>

                <ul class="screens" aria-label="Skærmbilleder fra appen på mobil">
                    <li v-for="sc in screens" :key="sc.src" class="screens__item">
                        <PhoneMockup :src="sc.src" :alt="sc.alt" />
                        <span class="label">{{ sc.caption }}</span>
                    </li>
                </ul>
            </div>
        </header>

        <!-- 1 Overview -->
        <section class="band band--paper band--course" aria-labelledby="overblik">
            <div class="band__inner">
                <PostHeading num="1" label="Overblik" id="overblik">Konteksten</PostHeading>
                <div class="two-col">
                    <div class="prose">
                        <p>
                            PREMIO COLLAB er et EU-finansieret forskningsprojekt med en bevilling på 60 mio. kr. under
                            EU's Kræftmission. Projektet samler <strong>11 hospitaler</strong> og undersøger i et
                            randomiseret forsøg, om PET/CT-baseret kontrol forbedrer overlevelse og livskvalitet
                            sammenlignet med almindelig CT.
                        </p>
                        <p>
                            Jeg arbejder i arbejdspakken om patienter og pårørende. Opgaven var at
                            <strong>designe og udvikle en intervention</strong>, en støtteapplikation baseret på en
                            forskningsartikel skrevet af min leder. Målgruppen er primært ældre og mennesker under pres.
                        </p>
                    </div>
                    <aside class="facts card" aria-label="Fakta om projektet">
                        <dl>
                            <div v-for="f in facts" :key="f.label" class="fact">
                                <dt class="label">{{ f.label }}</dt>
                                <dd>{{ f.value }}</dd>
                            </div>
                        </dl>
                        <ul class="chips facts__stack" aria-label="Teknologier">
                            <li class="chip" v-for="t in stack" :key="t">{{ t }}</li>
                        </ul>
                    </aside>
                </div>
            </div>
        </section>

        <!-- 2 Process -->
        <section class="band band--course" aria-labelledby="proces">
            <div class="band__inner">
                <PostHeading num="2" label="Proces" id="proces">Fra content tree til hostet produkt</PostHeading>
                <ol class="timeline">
                    <li v-for="(t, i) in timeline" :key="t.phase" class="timeline__item card">
                        <span class="timeline__num" aria-hidden="true">{{ i + 1 }}</span>
                        <div>
                            <h3 class="timeline__phase">{{ t.phase }}</h3>
                            <p class="timeline__text">{{ t.text }}</p>
                        </div>
                    </li>
                </ol>
            </div>
        </section>

        <!-- 3 Soft values -->
        <section class="band band--paper band--course" aria-labelledby="samarbejde">
            <div class="band__inner">
                <PostHeading num="3" label="Brugerinddragelse og tværfagligt samarbejde" id="samarbejde">
                    To slags feedback, to forskellige spørgsmål
                </PostHeading>
                <div class="two-col">
                    <div class="prose">
                        <p>
                            Workshopperne var semistrukturerede interviews kombineret med en uformel concurrent
                            think-aloud. Jeg låste bevidst ikke, hvad deltagerne skulle finde. I stedet spurgte vi ind
                            til deres holdning til det, de mødte.
                        </p>
                        <p>
                            Det vigtigste, jeg lærte: <strong>Patienterne fortalte mig, om det føltes forståeligt og
                            trygt.</strong> <strong>Klinikerne fortalte mig, om indholdet var rigtigt.</strong> Det er
                            et sundhedsfagligt produkt, og jeg kan ikke selv vurdere, om indholdet er korrekt.
                        </p>
                        <p>
                            Feedback skal omsættes til beslutninger, også når et forslag ender med at blive fjernet. Et
                            link til en bestemt hospitalspræst blev taget ud igen, fordi det kun var relevant for én
                            region. Det blev i stedet til en anbefaling om at kontakte sin lokale præst.
                        </p>
                    </div>
                    <div class="prose">
                        <p>
                            Jeg samarbejder med en sygeplejerske og forsker, IT-afdelingens webudvikler og data scientist,
                            en psykolog, en hospitalspræst og projektledelsen. Meget af arbejdet handler om at
                            <strong>oversætte</strong>: designvalg til folk, der tænker i patientforløb, og tekniske
                            begrænsninger til folk, der tænker i forskning.
                        </p>
                        <blockquote class="quote">
                            Beslutningen om ikke at gå videre med AI-assistenten blev truffet på et grundlag, som både
                            de kliniske og de tekniske kolleger kunne forstå. AI-delen forsvandt ikke bare.
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>

        <!-- 4 Accessibility -->
        <section class="band band--thicket band--course" aria-labelledby="wcag">
            <div class="band__inner">
                <PostHeading num="4" label="Tilgængelighed · WCAG" id="wcag">Mange små beslutninger, hele vejen</PostHeading>
                <ul class="a11y">
                    <li v-for="a in a11y" :key="a.k" class="a11y__card card">
                        <p class="a11y__key">{{ a.k }}</p>
                        <p class="a11y__text">{{ a.v }}</p>
                    </li>
                </ul>
                <p class="note card">
                    Indbygget oplæsning blev overvejet og fravalgt. De brugere, der har mest brug for det, har allerede
                    deres egne værktøjer eller browserens oplæsning. <strong>Ærlig begrænsning:</strong> løsningen er
                    ikke testet med brugere af hjælpemidler.
                </p>
            </div>
        </section>

        <!-- 5 Architecture -->
        <section class="band band--paper band--course" aria-labelledby="arkitektur">
            <div class="band__inner">
                <PostHeading num="5" label="Arkitektur og tekniske valg" id="arkitektur">Hvor må AI'en køre?</PostHeading>
                <div class="prose">
                    <p>
                        Proof of concept'et var en RAG-løsning: en flersproget embedding-model, der forstår dansk og
                        søger i ChromaDB, og en lokal sprogmodel via Ollama, der formulerer svaret. Workshoppen skulle
                        foregå online med kort varsel, så jeg delte løsningen op.
                    </p>
                </div>

                <figure class="arch card">
                    <div class="arch__scroll">
                        <svg viewBox="0 0 720 200" role="img" aria-labelledby="arch-title arch-desc">
                            <title id="arch-title">Arkitektur for proof of concept</title>
                            <desc id="arch-desc">Brugerens browser henter frontend fra Cloudflare Pages. AI-spørgsmål går via en
                                Cloudflare Tunnel til en lokal Python-backend med Ollama og ChromaDB.</desc>
                            <defs>
                                <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                                    <path d="M0 0L10 5L0 10z" fill="#A0307F" />
                                </marker>
                            </defs>
                            <g font-family="Atkinson Hyperlegible Mono, monospace" font-size="13">
                                <rect x="10" y="70" width="130" height="60" rx="10" fill="#E6EBDC" stroke="#3B6B47" stroke-width="1.5" />
                                <text x="75" y="97" text-anchor="middle" fill="#17231B" font-weight="700">Bruger</text>
                                <text x="75" y="115" text-anchor="middle" fill="#46544A" font-size="11">browser / mobil</text>

                                <rect x="205" y="10" width="180" height="60" rx="10" fill="#E6EBDC" stroke="#3B6B47" stroke-width="1.5" />
                                <text x="295" y="37" text-anchor="middle" fill="#17231B" font-weight="700">Cloudflare Pages</text>
                                <text x="295" y="55" text-anchor="middle" fill="#46544A" font-size="11">Vue-frontend · CI fra GitHub</text>

                                <rect x="205" y="130" width="180" height="60" rx="10" fill="#E6EBDC" stroke="#3B6B47" stroke-width="1.5" stroke-dasharray="5 4" />
                                <text x="295" y="157" text-anchor="middle" fill="#17231B" font-weight="700">Cloudflare Tunnel</text>
                                <text x="295" y="175" text-anchor="middle" fill="#46544A" font-size="11">ny URL ved hver start</text>

                                <rect x="450" y="110" width="260" height="80" rx="10" fill="#E6EBDC" stroke="#3B6B47" stroke-width="1.5" />
                                <text x="580" y="135" text-anchor="middle" fill="#17231B" font-weight="700">Lokal Python-backend</text>
                                <text x="580" y="155" text-anchor="middle" fill="#46544A" font-size="11">Ollama (Gemma 3 4B) · generering</text>
                                <text x="580" y="172" text-anchor="middle" fill="#46544A" font-size="11">ChromaDB + flersproget embedding</text>

                                <path d="M140 90 L203 50" stroke="#A0307F" stroke-width="2" fill="none" marker-end="url(#arr)" />
                                <path d="M140 110 L203 150" stroke="#A0307F" stroke-width="2" fill="none" marker-end="url(#arr)" />
                                <path d="M385 160 L448 150" stroke="#A0307F" stroke-width="2" fill="none" marker-end="url(#arr)" />
                            </g>
                        </svg>
                    </div>
                    <figcaption>Midlertidig workshop-arkitektur. Skrøbelig, men den gjorde det muligt at brugerteste AI-assistenten som koncept.</figcaption>
                </figure>

                <ul class="tradeoffs">
                    <li v-for="t in tradeoffs" :key="t.head" class="tradeoff">
                        <h3 class="tradeoff__head">{{ t.head }}</h3>
                        <p>{{ t.text }}</p>
                    </li>
                </ul>
            </div>
        </section>

        <!-- 6 AI benchmark -->
        <section class="band band--course" aria-labelledby="ai">
            <div class="band__inner">
                <PostHeading num="6" label="AI-assistent · RAG · WebGPU" id="ai">22 modeller testet i browseren</PostHeading>
                <div class="two-col">
                    <div class="prose">
                        <p>
                            For at undgå hallucinationer i et sundhedsprodukt designede jeg en
                            <strong>"quote mode"</strong>. Appens egen søgning finder de 10 mest relevante sætninger,
                            og modellen returnerer kun numrene på de 1–3 bedste. Appen viser sætningerne ordret, så
                            modellen kan ikke opfinde indhold.
                        </p>
                        <p>
                            Hver model blev testet i en frisk browser på en almindelig laptop: hastighed efter warm-up
                            og kvalitet på 10 realistiske spørgsmål fra patienter og pårørende, scoret mod en
                            svarnøgle. Afgørende: alle modeller blev målt mod en <strong>baseline uden AI</strong>. En
                            model er kun sin download værd, hvis den tydeligt slår søgningen alene.
                        </p>
                    </div>
                    <ul class="stats">
                        <li v-for="st in stats" :key="st.num" class="stat card">
                            <p class="stat__num">{{ st.num }} <span v-if="st.sub">{{ st.sub }}</span></p>
                            <p class="stat__label">{{ st.label }}</p>
                        </li>
                    </ul>
                </div>

                <BenchmarkChart />

                <p class="note card">
                    <strong>Beslutning:</strong> Sammen med min leder valgte jeg ikke at færdigudvikle AI-assistenten
                    i praktikperioden. Den kom til proof of concept-niveau. Til gengæld efterlod jeg en modelrapport med
                    en klar anbefaling, så projektet kan tage beslutningen videre på et oplyst grundlag.
                </p>
            </div>
        </section>

        <!-- 7 Learnings -->
        <section class="band band--paper band--course" aria-labelledby="laering">
            <div class="band__inner">
                <PostHeading num="7" label="Læring" id="laering">Hvad jeg tager med videre</PostHeading>
                <ul class="learnings prose">
                    <li v-for="l in learnings" :key="l">{{ l }}</li>
                </ul>
            </div>
        </section>

        <!-- Finish -->
        <section class="band band--course band--course-finish" aria-labelledby="maal">
            <div class="band__inner">
                <PostHeading kind="finish" label="Mål" id="maal">Tak fordi du læste med</PostHeading>
                <div class="actions">
                    <RouterLink :to="{ path: '/', hash: '#projekter' }" class="btn btn--ghost">← Flere cases</RouterLink>
                    <RouterLink :to="{ path: '/', hash: '#kontakt' }" class="btn">Tag kontakt</RouterLink>
                </div>
            </div>
        </section>
    </article>
</template>

<style scoped>
.case-hero {
    overflow: hidden;
}

.case-hero__inner {
    padding-top: 8rem;
}

.case-hero__start {
    position: absolute;
    top: 8.05rem;
    left: var(--pad);
    display: none;
}

@media (min-width: 900px) {
    .case-hero__start { display: block; }
}

.back {
    margin-bottom: 1.25rem;
}

.case-hero__label {
    color: var(--overprint);
    margin-bottom: 0.75rem;
}

.case-hero__title {
    font-family: var(--font-head);
    font-weight: 800;
    font-size: clamp(2.4rem, 6vw, 4.25rem);
    line-height: 1.02;
    letter-spacing: -0.03em;
    color: var(--pine);
    max-width: 18ch;
    margin-bottom: 1.5rem;
}

.case-hero .lead {
    margin-bottom: 2rem;
}

.screens {
    list-style: none;
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
    margin-top: 3.5rem;
    --phone-w: clamp(170px, 22vw, 230px);
}

/* On small screens: swipe sideways instead of stacking three tall phones */
@media (max-width: 760px) {
    .screens {
        flex-wrap: nowrap;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        margin-inline: calc(-1 * var(--pad));
        padding: 0 var(--pad) 2.5rem;
    }

    .screens__item { scroll-snap-align: center; }
}

.screens__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
}

.actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.two-col {
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 3rem;
    align-items: start;
}

@media (max-width: 960px) {
    .two-col { grid-template-columns: 1fr; gap: 2rem; }
}

/* facts */
.facts {
    padding: 0.5rem 1.5rem 1.5rem;
    background: var(--ground);
}

.fact {
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--line);
}

.fact dd {
    font-weight: 700;
    color: var(--ink);
}

.facts__stack {
    list-style: none;
    margin-top: 1.25rem;
}

/* timeline */
.timeline {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
}

@media (max-width: 760px) {
    .timeline { grid-template-columns: 1fr; }
}

.timeline__item {
    display: flex;
    gap: 1rem;
    padding: 1.25rem 1.4rem;
}

.timeline__num {
    flex: none;
    display: grid;
    place-items: center;
    width: 2.1rem;
    height: 2.1rem;
    border: 2.5px solid var(--overprint);
    border-radius: 50%;
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 0.85rem;
    color: var(--overprint);
}

.timeline__phase {
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 1.15rem;
    color: var(--pine);
    margin-bottom: 0.2rem;
}

.timeline__text {
    font-size: 1rem;
    color: var(--ink-soft);
}

/* quote */
.quote {
    margin-top: 1.5rem;
    padding: 1.25rem 1.5rem;
    border-left: 4px solid var(--overprint);
    background: var(--ground);
    border-radius: 0 var(--radius) var(--radius) 0;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--pine);
}

/* accessibility */
.a11y {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
}

@media (max-width: 1024px) {
    .a11y { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 480px) {
    .a11y { grid-template-columns: 1fr; }
}

.a11y__card {
    padding: 1.4rem;
}

.a11y__key {
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 2.1rem;
    line-height: 1.1;
    color: var(--moss);
    margin-bottom: 0.5rem;
}

.a11y__text {
    font-size: 1rem;
    color: var(--ink-soft);
}

.note {
    margin-top: 2rem;
    padding: 1.25rem 1.5rem;
    font-size: 1rem;
    color: var(--ink-soft);
    max-width: 80ch;
}

.note strong {
    color: var(--ink);
}

/* architecture */
.arch {
    margin: 2rem 0;
    padding: 1.5rem;
    background: var(--ground);
}

.arch__scroll {
    overflow-x: auto;
}

.arch svg {
    width: 100%;
    min-width: 560px;
    height: auto;
}

.arch figcaption {
    margin-top: 1rem;
    font-size: 0.95rem;
    color: var(--ink-soft);
}

.tradeoffs {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
}

@media (max-width: 900px) {
    .tradeoffs { grid-template-columns: 1fr; }
}

.tradeoff {
    padding: 1.25rem 1.4rem;
    border-top: 4px solid var(--moss);
    background: var(--ground);
    border-radius: 0 0 var(--radius) var(--radius);
}

.tradeoff__head {
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 1.1rem;
    color: var(--pine);
    margin-bottom: 0.4rem;
}

.tradeoff p {
    font-size: 1rem;
    color: var(--ink-soft);
}

/* stats */
.stats {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
}

.stat {
    padding: 1.1rem 1.35rem;
}

.stat__num {
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 2rem;
    line-height: 1.1;
    color: var(--pine);
}

.stat__num span {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--ink-soft);
}

.stat__label {
    font-size: 0.95rem;
    color: var(--ink-soft);
    margin-top: 0.25rem;
}

/* learnings */
.learnings {
    list-style: none;
}

.learnings li {
    position: relative;
    padding-left: 2rem;
    margin-bottom: 0.9rem;
}

.learnings li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.45em;
    width: 0.9rem;
    height: 0.9rem;
    border: 2.5px solid var(--overprint);
    border-radius: 50%;
}
</style>
