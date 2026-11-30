<script setup>
const stack = [
    { label: 'Frontend', name: ['Vue 3', 'React', 'Vue Router', 'SCSS / BEM'] },
    { label: 'Backend', name: ['Node.js', 'Python', 'REST APIs'] },
    { label: 'Databaser', name: ['PostgreSQL / PostGIS', 'InfluxDB', 'Firestore', 'SQLite', 'ChromaDB'] },
    { label: 'AI', name: ['Ollama', 'RAG', 'WebLLM', 'transformers.js', 'Mistral API'] },
    { label: 'Design', name: ['Figma', 'Design tokens', 'WCAG'] },
    { label: 'DevOps', name: ['Git', 'GitHub Actions', 'Cloudflare Pages', 'Firebase'] },
]
</script>

<template>
    <section id="about">
        <div class="about-grid">
            <div>
                <div class="section-label">Om mig</div>
                <h2 class="section-title">Fra brugerbehov<br><em>til arkitektur.</em></h2>
                <p class="body-text">
                    Jeg er ved at afslutte min <strong>professionsbachelor i webudvikling</strong>. I min praktik på
                    <strong>Odense Universitetshospital</strong> designede og udviklede jeg en støtteapplikation til
                    patienter med metastatisk brystkræft og deres pårørende. Det var en del af det EU-finansierede
                    forskningsprojekt PREMIO COLLAB, og jeg tog den fra wireframes og workshops til en hostet webapp.
                </p>
                <p class="body-text">
                    Jeg vælger teknologi ud fra krav, ikke vane. I praktikken handlede det om, hvor en AI-model
                    må køre: på server, via API eller i brugerens browser. I mit bachelorprojekt arbejder jeg med
                    <strong>databasearkitektur til kritisk infrastruktur</strong>, hvor PostgreSQL/PostGIS til
                    geodata og InfluxDB til tidsserier vurderes op mod hinanden.
                </p>
                <p class="body-text">
                    Jeg trives i krydsfeltet mellem design, frontend og backend og med at
                    <strong>oversætte mellem fagligheder</strong>, fx mellem klinikere, IT-afdeling og brugere.
                </p>
            </div>

            <div>
                <div class="section-label">Stack & Teknologier</div>
                <div class="stack-grid">
                    <div class="stack-item" v-for="item in stack" :key="item.label">
                        <div class="stack-item-label">{{ item.label }}</div>
                        <div class="stack-item-name">
                            <span class="stack-tag" v-for="n in item.name" :key="n">{{ n }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    align-items: start;

    @media (max-width: 1024px) {
        grid-template-columns: 1fr;
        gap: 3rem;
    }
}

.stack-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
    margin-top: 1.5rem;

    @media (max-width: 480px) {
        grid-template-columns: 1fr;
    }
}

.stack-item {
    padding: 1rem 1.25rem;
    border: 1px solid rgba(255, 243, 198, 0.08);
    border-radius: var(--radius);
    background: rgba(255, 243, 198, 0.02);
    transition: border-color 0.2s, background 0.2s;

    &:hover {
        border-color: rgba(215, 151, 6, 0.3);
        background: rgba(215, 151, 6, 0.04);
    }
}

.stack-item-label {
    font-family: var(--mono);
    font-size: 0.75rem;
    color: var(--text-muted);
    letter-spacing: 0.08em;
    margin-bottom: 0.4rem;
}

.stack-item-name {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    align-items: center;
}

.stack-tag {
    font-size: 0.8rem;
    font-family: var(--mono);
    padding: 0.15rem 0.5rem;
    border-radius: 2px;
    background: rgba(215, 151, 6, 0.08);
    border: 1px solid rgba(215, 151, 6, 0.2);
    color: var(--gold-light);
}
</style>
