<script setup>
import BenchmarkChart from '@/components/case/BenchmarkChart.vue'

const facts = [
    { label: 'Periode', value: 'August–oktober 2026' },
    { label: 'Rolle', value: 'Designer og udvikler (praktikant)' },
    { label: 'Organisation', value: 'Odense Universitetshospital · PREMIO COLLAB' },
    { label: 'Målgruppe', value: 'Patienter med metastatisk brystkræft og pårørende' },
]

const stack = ['Figma', 'Vue', 'SCSS design tokens', 'Cloudflare Pages', 'GitHub CI/CD', 'Python', 'Ollama', 'ChromaDB', 'WebLLM', 'transformers.js', 'Mistral API']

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

const learnings = [
    'Afklar hosting- og driftskrav, før du vælger teknologi. Havde jeg spurgt AI-eksperten om hosting tidligere, havde jeg sparet uger.',
    'En midlertidig løsning kan være den rigtige, hvis den besvarer det spørgsmål, du har brug for svar på.',
    'Stop en teknisk retning, når data siger nej, også selvom du har brugt tid på den.',
    'Hav ét sted til begrundelser, fx gode commit-beskeder koblet til en kort beslutningslog, i stedet for at skrive det samme flere steder.',
    'Planlæg en kort opfølgningstest efter store ændringer, så du ved, om de virkede.',
]
</script>

<template>
    <article class="case">
        <!-- Header -->
        <header class="case-hero">
            <RouterLink :to="{ path: '/', hash: '#projekter' }" class="back-link">← Alle cases</RouterLink>
            <div class="section-label">Case · Praktik · Sundheds-IT</div>
            <h1 class="case-title">Støtteapp til patienter <em>i kontrolscanninger</em></h1>
            <p class="case-lead">
                En webapplikation, der fortæller patienter med metastatisk brystkræft og deres pårørende, hvad der
                sker før og efter en kontrolscanning, og hvad der kan hjælpe dem undervejs. Den er bygget i
                EU-projektet PREMIO COLLAB på Odense Universitetshospital.
            </p>
            <div class="case-links">
                <a href="https://metastatiskbrystkraeft.pages.dev/" target="_blank" rel="noopener noreferrer" class="btn">Se live app ↗</a>
                <a href="https://metastatiskbrystkraeft.pages.dev/design-system" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">Designsystem ↗</a>
            </div>
        </header>

        <!-- Overview -->
        <section class="case-section" aria-labelledby="overblik">
            <div class="two-col">
                <div>
                    <div class="section-label" id="overblik">Overblik</div>
                    <h2 class="section-title">Konteksten</h2>
                    <p class="body-text">
                        PREMIO COLLAB er et EU-finansieret forskningsprojekt med en bevilling på 60 mio. kr. under
                        EU's Kræftmission. Projektet samler <strong>11 hospitaler</strong> og undersøger i et
                        randomiseret forsøg, om PET/CT-baseret kontrol forbedrer overlevelse og livskvalitet sammenlignet
                        med almindelig CT.
                    </p>
                    <p class="body-text">
                        Jeg arbejdede i arbejdspakken om patienter og pårørende. Min opgave var at
                        <strong>designe og udvikle en intervention</strong>, en støtteapplikation baseret på en
                        forskningsartikel skrevet af min leder. Målgruppen er primært ældre og mennesker under pres.
                    </p>
                </div>
                <aside class="fact-box" aria-label="Fakta om projektet">
                    <dl>
                        <div v-for="f in facts" :key="f.label" class="fact">
                            <dt>{{ f.label }}</dt>
                            <dd>{{ f.value }}</dd>
                        </div>
                    </dl>
                    <div class="fact-stack">
                        <span class="pill" v-for="t in stack" :key="t">{{ t }}</span>
                    </div>
                </aside>
            </div>
        </section>

        <hr class="divider">

        <!-- Process -->
        <section class="case-section" aria-labelledby="proces">
            <div class="section-label" id="proces">Proces</div>
            <h2 class="section-title">Fra content tree <em>til hostet produkt</em></h2>
            <ol class="timeline">
                <li v-for="(t, i) in timeline" :key="t.phase" class="timeline-item">
                    <span class="timeline-num">{{ String(i + 1).padStart(2, '0') }}</span>
                    <div>
                        <div class="timeline-phase">{{ t.phase }}</div>
                        <p class="timeline-text">{{ t.text }}</p>
                    </div>
                </li>
            </ol>
        </section>

        <hr class="divider">

        <!-- Soft values -->
        <section class="case-section" aria-labelledby="samarbejde">
            <div class="section-label" id="samarbejde">Brugerinddragelse og tværfagligt samarbejde</div>
            <h2 class="section-title">To slags feedback, <em>to forskellige spørgsmål</em></h2>
            <div class="two-col">
                <div>
                    <p class="body-text">
                        Workshopperne var semistrukturerede interviews kombineret med en uformel concurrent
                        think-aloud. Jeg låste bevidst ikke, hvad deltagerne skulle finde. I stedet spurgte vi ind til
                        deres holdning til det, de mødte.
                    </p>
                    <p class="body-text">
                        Det vigtigste, jeg lærte: <strong>Patienterne fortalte mig, om det føltes forståeligt og
                        trygt.</strong> <strong>Klinikerne fortalte mig, om indholdet var rigtigt.</strong> Det er et
                        sundhedsfagligt produkt, og jeg kan ikke selv vurdere, om indholdet er korrekt.
                    </p>
                    <p class="body-text">
                        Feedback skal omsættes til beslutninger, også når et forslag ender med at blive fjernet. Et
                        link til en bestemt hospitalspræst blev taget ud igen, fordi det kun var relevant for én
                        region. Det blev i stedet til en anbefaling om at kontakte sin lokale præst.
                    </p>
                </div>
                <div>
                    <p class="body-text">
                        Jeg arbejdede sammen med en sygeplejerske og forsker, IT-afdelingens webudvikler og data
                        scientist, en psykolog, en hospitalspræst og projektledelsen. Meget af arbejdet handlede om at
                        <strong>oversætte</strong>: designvalg til folk, der tænker i patientforløb, og tekniske
                        begrænsninger til folk, der tænker i forskning.
                    </p>
                    <blockquote class="quote">
                        Beslutningen om ikke at gå videre med AI-assistenten blev truffet på et grundlag, som både de
                        kliniske og de tekniske kolleger kunne forstå. AI-delen forsvandt ikke bare.
                    </blockquote>
                </div>
            </div>
        </section>

        <hr class="divider">

        <!-- Accessibility -->
        <section class="case-section" aria-labelledby="wcag">
            <div class="section-label" id="wcag">Tilgængelighed · WCAG</div>
            <h2 class="section-title">Mange små beslutninger, <em>hele vejen</em></h2>
            <div class="a11y-grid">
                <div v-for="a in a11y" :key="a.k" class="a11y-card">
                    <div class="a11y-key">{{ a.k }}</div>
                    <p>{{ a.v }}</p>
                </div>
            </div>
            <p class="body-text note">
                Indbygget oplæsning blev overvejet og fravalgt. De brugere, der har mest brug for det, har allerede
                deres egne værktøjer eller browserens oplæsning. Ærlig begrænsning: løsningen er ikke testet med
                brugere af hjælpemidler.
            </p>
        </section>

        <hr class="divider">

        <!-- Architecture -->
        <section class="case-section" aria-labelledby="arkitektur">
            <div class="section-label" id="arkitektur">Arkitektur og tekniske valg</div>
            <h2 class="section-title">Hvor må AI'en <em>køre?</em></h2>
            <p class="body-text">
                Proof of concept'et var en RAG-løsning: en flersproget embedding-model, der forstår dansk og søger i
                ChromaDB, og en lokal sprogmodel via Ollama, der formulerer svaret. Workshoppen skulle foregå
                online med kort varsel, så jeg delte løsningen op.
            </p>

            <figure class="arch">
                <svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg" role="img"
                    aria-labelledby="arch-title arch-desc">
                    <title id="arch-title">Arkitektur for proof of concept</title>
                    <desc id="arch-desc">Brugerens browser henter frontend fra Cloudflare Pages. AI-spørgsmål går via en
                        Cloudflare Tunnel til en lokal Python-backend med Ollama og ChromaDB.</desc>
                    <defs>
                        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                            <path d="M0 0L10 5L0 10z" fill="#7ab89e" />
                        </marker>
                    </defs>
                    <g font-family="DM Mono, monospace" font-size="12">
                        <rect x="10" y="70" width="130" height="60" rx="6" fill="#134f42" stroke="#D79706" stroke-opacity="0.5" />
                        <text x="75" y="97" text-anchor="middle" fill="#FFF3C6">Bruger</text>
                        <text x="75" y="115" text-anchor="middle" fill="#7ab89e" font-size="10">browser / mobil</text>

                        <rect x="210" y="10" width="170" height="60" rx="6" fill="#134f42" stroke="#D79706" stroke-opacity="0.5" />
                        <text x="295" y="37" text-anchor="middle" fill="#FFF3C6">Cloudflare Pages</text>
                        <text x="295" y="55" text-anchor="middle" fill="#7ab89e" font-size="10">Vue-frontend · CI fra GitHub</text>

                        <rect x="210" y="130" width="170" height="60" rx="6" fill="#134f42" stroke="#D79706" stroke-opacity="0.5" stroke-dasharray="4 3" />
                        <text x="295" y="157" text-anchor="middle" fill="#FFF3C6">Cloudflare Tunnel</text>
                        <text x="295" y="175" text-anchor="middle" fill="#7ab89e" font-size="10">ny URL ved hver start</text>

                        <rect x="450" y="110" width="260" height="80" rx="6" fill="#134f42" stroke="#D79706" stroke-opacity="0.5" />
                        <text x="580" y="135" text-anchor="middle" fill="#FFF3C6">Lokal Python-backend</text>
                        <text x="580" y="155" text-anchor="middle" fill="#7ab89e" font-size="10">Ollama (Gemma 3 4B) · generering</text>
                        <text x="580" y="172" text-anchor="middle" fill="#7ab89e" font-size="10">ChromaDB + flersproget embedding</text>

                        <path d="M140 90 L208 50" stroke="#7ab89e" stroke-width="1.2" fill="none" marker-end="url(#arr)" />
                        <path d="M140 110 L208 150" stroke="#7ab89e" stroke-width="1.2" fill="none" marker-end="url(#arr)" />
                        <path d="M380 160 L448 150" stroke="#7ab89e" stroke-width="1.2" fill="none" marker-end="url(#arr)" />
                    </g>
                </svg>
                <figcaption>Midlertidig workshop-arkitektur. Skrøbelig, men den gjorde det muligt at brugerteste AI-assistenten som koncept.</figcaption>
            </figure>

            <div class="tradeoffs">
                <div class="tradeoff">
                    <div class="tradeoff-head">Lokal server</div>
                    <p>Svartiden faldt fra <strong>90 til 17 sek.</strong> på CPU med en mindre model og en
                        flersproget embedding. Men AI-løsningen måtte ikke ligge på regionens server.</p>
                </div>
                <div class="tradeoff">
                    <div class="tradeoff-head">Cloud-API (Mistral)</div>
                    <p>Markant hurtigere og europæisk, men brugernes spørgsmål forlader enheden. Det er et sikkerhedsspørgsmål, som
                        organisationen skulle tage stilling til.</p>
                </div>
                <div class="tradeoff">
                    <div class="tradeoff-head">I browseren (WebGPU)</div>
                    <p>Ingen server, og intet forlader enheden. Kravet er en model, der er lille nok til at downloade,
                        kompatibel med WebGPU og god til dansk på én gang.</p>
                </div>
            </div>
        </section>

        <hr class="divider">

        <!-- AI benchmark -->
        <section class="case-section" aria-labelledby="ai">
            <div class="section-label" id="ai">AI-assistent · RAG · WebGPU</div>
            <h2 class="section-title">22 modeller testet <em>i browseren</em></h2>
            <div class="two-col">
                <div>
                    <p class="body-text">
                        For at undgå hallucinationer i et sundhedsprodukt designede jeg en <strong>"quote mode"</strong>.
                        Appens egen søgning finder de 10 mest relevante sætninger, og modellen returnerer kun
                        numrene på de 1–3 bedste. Appen viser sætningerne ordret, så modellen kan ikke opfinde
                        indhold.
                    </p>
                    <p class="body-text">
                        Hver model blev testet i en frisk browser på en almindelig laptop: hastighed efter warm-up og
                        kvalitet på 10 realistiske spørgsmål fra patienter og pårørende, scoret mod en
                        svarnøgle. Afgørende: alle modeller blev målt mod en <strong>baseline uden AI</strong>. En model er
                        kun sin download værd, hvis den tydeligt slår søgningen alene.
                    </p>
                </div>
                <div class="stat-col">
                    <div class="stat">
                        <div class="stat-num">0,80 <span>vs 0,43</span></div>
                        <div class="stat-label">Bedste model (Qwen3.5 2B via WebLLM) mod søgning alene</div>
                    </div>
                    <div class="stat">
                        <div class="stat-num">77,5 s <span>→ 3,2 s</span></div>
                        <div class="stat-label">Samme model, to runtimes (transformers.js vs. WebLLM). Runtimen betød mere end modellen.</div>
                    </div>
                    <div class="stat">
                        <div class="stat-num">≈ 1 GB</div>
                        <div class="stat-label">Under 1 GB scorede ingen model mere end 0,13 over søgningen alene</div>
                    </div>
                </div>
            </div>

            <BenchmarkChart />

            <p class="body-text note">
                <strong>Beslutning:</strong> Sammen med min leder valgte jeg ikke at færdigudvikle AI-assistenten i
                praktikperioden. Den kom til proof of concept-niveau. Til gengæld efterlod jeg en
                modelrapport med en klar anbefaling, så projektet kan tage beslutningen videre på et oplyst grundlag.
            </p>
        </section>

        <hr class="divider">

        <!-- Learnings -->
        <section class="case-section" aria-labelledby="laering">
            <div class="section-label" id="laering">Læring</div>
            <h2 class="section-title">Hvad jeg tager med <em>videre</em></h2>
            <ul class="learnings">
                <li v-for="l in learnings" :key="l">{{ l }}</li>
            </ul>
            <div class="case-links case-links--end">
                <RouterLink :to="{ path: '/', hash: '#projekter' }" class="btn btn--ghost">← Flere cases</RouterLink>
                <RouterLink :to="{ path: '/', hash: '#kontakt' }" class="btn">Tag kontakt</RouterLink>
            </div>
        </section>
    </article>
</template>

<style scoped>
.case-hero {
    max-width: 1100px;
    margin: 0 auto;
    padding: 9rem 4rem 4rem;

    @media (max-width: 1024px) { padding: 8rem 2.5rem 3rem; }
    @media (max-width: 640px) { padding: 7rem 1.5rem 2.5rem; }
}

.back-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-family: var(--mono);
    font-size: 0.75rem;
    color: var(--text-muted);
    letter-spacing: 0.06em;
    margin-bottom: 1.5rem;
    transition: color 0.2s;

    &:hover { color: var(--gold); }
}

.case-title {
    font-family: var(--serif);
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 1.05;
    color: var(--cream);
    margin-bottom: 1.5rem;

    em { font-style: italic; color: var(--gold); }
}

.case-lead {
    font-size: 1.1rem;
    color: var(--text-muted);
    font-weight: 300;
    line-height: 1.8;
    max-width: 640px;
    margin-bottom: 2.5rem;
}

.case-links {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;

    &.case-links--end { margin-top: 3rem; }
}

.btn {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0.7rem 1.6rem;
    border-radius: 2px;
    background: var(--gold);
    color: var(--dark);
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.03em;
    border: 1px solid var(--gold);
    transition: background 0.2s, color 0.2s;

    &:hover { background: var(--gold-light); }

    &.btn--ghost {
        background: transparent;
        color: var(--gold-light);

        &:hover { background: rgba(215, 151, 6, 0.1); }
    }
}

.two-col {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    gap: 4rem;
    align-items: start;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
}

.fact-box {
    padding: 1.5rem;
    border: 1px solid rgba(255, 243, 198, 0.08);
    border-radius: var(--radius-lg);
    background: var(--dark2);
}

.fact {
    padding: 0.6rem 0;
    border-bottom: 1px solid rgba(255, 243, 198, 0.06);

    dt {
        font-family: var(--mono);
        font-size: 0.7rem;
        color: var(--gold);
        letter-spacing: 0.1em;
        text-transform: uppercase;
    }

    dd { color: var(--cream); font-size: 0.9rem; }
}

.fact-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-top: 1.25rem;
}

.timeline {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
    margin-top: 1rem;

    @media (max-width: 768px) { grid-template-columns: 1fr; }
}

.timeline-item {
    display: flex;
    gap: 1rem;
    padding: 1rem 1.25rem;
    border: 1px solid rgba(255, 243, 198, 0.08);
    border-radius: var(--radius);
    background: rgba(255, 243, 198, 0.02);
}

.timeline-num {
    font-family: var(--mono);
    font-size: 0.8rem;
    color: var(--gold);
    padding-top: 0.15rem;
}

.timeline-phase {
    font-family: var(--serif);
    font-size: 1.1rem;
    color: var(--cream);
    margin-bottom: 0.25rem;
}

.timeline-text {
    font-size: 0.875rem;
    color: var(--text-muted);
    line-height: 1.7;
    font-weight: 300;
}

.quote {
    margin-top: 1.5rem;
    padding: 1.25rem 1.5rem;
    border-left: 2px solid var(--gold);
    background: rgba(215, 151, 6, 0.05);
    font-family: var(--serif);
    font-style: italic;
    font-size: 1.1rem;
    color: var(--cream);
    line-height: 1.5;
}

.a11y-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    margin: 1rem 0 2rem;

    @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
    @media (max-width: 480px) { grid-template-columns: 1fr; }
}

.a11y-card {
    padding: 1.25rem;
    border: 1px solid rgba(255, 243, 198, 0.08);
    border-radius: var(--radius-lg);
    background: var(--dark2);

    p {
        font-size: 0.85rem;
        color: var(--text-muted);
        line-height: 1.65;
        font-weight: 300;
    }
}

.a11y-key {
    font-family: var(--serif);
    font-size: 2rem;
    color: var(--gold);
    line-height: 1.1;
    margin-bottom: 0.5rem;
}

.note {
    padding: 1rem 1.25rem;
    border: 1px dashed rgba(255, 243, 198, 0.15);
    border-radius: var(--radius);
    margin-top: 2rem;
}

.arch {
    margin: 2rem 0;
    padding: 1.5rem;
    border: 1px solid rgba(255, 243, 198, 0.08);
    border-radius: var(--radius-lg);
    background: var(--dark2);
    overflow-x: auto;

    svg { width: 100%; min-width: 560px; height: auto; display: block; }

    figcaption {
        margin-top: 1rem;
        font-size: 0.8rem;
        color: var(--text-muted);
    }
}

.tradeoffs {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;

    @media (max-width: 900px) { grid-template-columns: 1fr; }
}

.tradeoff {
    padding: 1.25rem;
    border-top: 2px solid rgba(215, 151, 6, 0.5);
    background: rgba(255, 243, 198, 0.02);

    p {
        font-size: 0.875rem;
        color: var(--text-muted);
        line-height: 1.7;
        font-weight: 300;

        strong { color: var(--cream); font-weight: 500; }
    }
}

.tradeoff-head {
    font-family: var(--mono);
    font-size: 0.75rem;
    color: var(--gold-light);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
}

.stat-col {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.stat {
    padding: 1rem 1.25rem;
    border: 1px solid rgba(255, 243, 198, 0.08);
    border-radius: var(--radius);
    background: var(--dark2);
}

.stat-num {
    font-family: var(--serif);
    font-size: 1.9rem;
    color: var(--cream);
    line-height: 1.1;

    span { font-size: 1rem; color: var(--text-muted); }
}

.stat-label {
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-top: 0.3rem;
    line-height: 1.5;
}

.learnings {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-width: 760px;

    li {
        position: relative;
        padding-left: 1.75rem;
        color: var(--text-muted);
        line-height: 1.75;

        &::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0.8rem;
            width: 1rem;
            height: 1px;
            background: var(--gold);
        }
    }
}
</style>
