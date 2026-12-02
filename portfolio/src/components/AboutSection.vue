<script setup>
import PostHeading from '@/components/map/PostHeading.vue'

const stack = [
    { label: 'Frontend', items: ['Vue 3', 'React', 'Vue Router', 'SCSS / BEM'] },
    { label: 'Backend', items: ['Node.js', 'Python', 'REST APIs'] },
    { label: 'Databaser', items: ['PostgreSQL / PostGIS', 'InfluxDB', 'Firestore', 'SQLite', 'ChromaDB'] },
    { label: 'AI', items: ['Ollama', 'RAG', 'WebLLM', 'transformers.js', 'Mistral API'] },
    { label: 'Design', items: ['Figma', 'Design tokens', 'WCAG'] },
    { label: 'Drift', items: ['Git', 'GitHub Actions', 'Cloudflare', 'Firebase'] },
]
</script>

<template>
    <section id="about" class="band band--paper band--course">
        <div class="band__inner">
            <PostHeading num="1" label="Om mig">Fra brugerbehov til arkitektur</PostHeading>

            <div class="about">
                <ul class="facts abe-1">
                    <li><strong>Professionsbachelor</strong> i webudvikling, afslutter nu</li>
                    <li><strong>Webudvikler i studiejob</strong> i PREMIO COLLAB på Odense Universitetshospital</li>
                    <li><strong>Bachelor:</strong> databasearkitektur til kritisk infrastruktur</li>
                    <li><strong>Styrke:</strong> oversætter mellem brugere, klinikere og IT</li>
                </ul>
                <div class="prose abe-2">
                    <p>
                        Jeg er ved at afslutte min <strong>professionsbachelor i webudvikling</strong> og arbejder ved
                        siden af som <strong>webudvikler i PREMIO COLLAB</strong> på Odense Universitetshospital. Det er et
                        EU-finansieret forskningsprojekt om metastatisk brystkræft. Her har jeg designet og udviklet en
                        støtteapp til patienter og pårørende, fra de første wireframes til en hostet webapp.
                    </p>
                    <p>
                        Jeg vælger teknologi ud fra krav, ikke vane. I projektet handlede det om, hvor en AI-model må køre:
                        på en server, via et API eller i brugerens browser. I mit bachelorprojekt arbejder jeg med
                        <strong>databasearkitektur til kritisk infrastruktur</strong>, hvor PostgreSQL/PostGIS til geodata
                        og InfluxDB til tidsserier vurderes op mod hinanden.
                    </p>
                    <p>
                        Jeg trives i krydsfeltet mellem design, frontend og backend og med at
                        <strong>oversætte mellem fagligheder</strong>, fx mellem klinikere, IT-afdeling og brugere.
                    </p>
                </div>

                <dl class="stack card" aria-label="Stack og teknologier">
                    <div v-for="group in stack" :key="group.label" class="stack__row">
                        <dt class="label">{{ group.label }}</dt>
                        <dd>
                            <ul class="chips">
                                <li v-for="item in group.items" :key="item" class="chip">{{ item }}</li>
                            </ul>
                        </dd>
                    </div>
                </dl>
            </div>
        </div>
    </section>
</template>

<style scoped>
.about {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 3.5rem;
    align-items: start;
}

@media (max-width: 1024px) {
    .about { grid-template-columns: 1fr; gap: 2.5rem; }
}

.facts {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    font-size: 1.2rem;
}

.facts li {
    position: relative;
    padding-left: 2rem;
}

.facts li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.4em;
    width: 0.95rem;
    height: 0.95rem;
    border: 2.5px solid var(--overprint);
    border-radius: 50%;
}

.facts strong {
    color: var(--pine);
}

.stack {
    padding: 0.5rem 1.5rem;
    background: var(--ground);
}

.stack__row {
    padding: 1rem 0;
    border-bottom: 1px solid var(--line);
}

.stack__row:last-child {
    border-bottom: none;
}

.stack__row dt {
    margin-bottom: 0.5rem;
    font-weight: 700;
}

.stack ul {
    list-style: none;
}
</style>
