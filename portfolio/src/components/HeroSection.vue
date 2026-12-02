<script setup>
import ContourLines from '@/components/map/ContourLines.vue'
import MonkeySwitch from '@/components/monkey/MonkeySwitch.vue'

const tags = ['Vue 3', 'React', 'PostgreSQL / PostGIS', 'InfluxDB', 'Python', 'RAG / LLM', 'Figma', 'WCAG']
</script>

<template>
    <section class="band band--course band--course-start hero" id="top" style="--course-top: 50%">
        <ContourLines />
        <div class="band__inner hero__inner">
            <span class="hero__start" aria-hidden="true">
                <svg viewBox="0 0 44 44" width="44" height="44">
                    <polygon points="22,5 40,37 4,37" fill="var(--ground)" stroke="var(--overprint)" stroke-width="3" stroke-linejoin="round" />
                </svg>
            </span>

            <p class="hero__status">
                <span class="hero__dot" aria-hidden="true"></span>
                Webudvikler i PREMIO COLLAB · Odense Universitetshospital
            </p>

            <h1 class="hero__title">Hvilken abe er du i&nbsp;dag?</h1>

            <p class="hero__intro">
                Hjernen har en abe, der reagerer før den tænker, og en, der tænker før den reagerer.
                Jeg designer til begge, også her. Vælg, og se siden skifte.
            </p>

            <MonkeySwitch size="large" class="hero__switch" />

            <p class="lead hero__lead abe-1">
                <strong>Valdemar, webudvikler.</strong> Jeg bygger apps fra brugerbehov til arkitektur. I dag
                arbejder jeg i studiejob på Odense Universitetshospital.
            </p>
            <p class="lead hero__lead abe-2">
                Hej, jeg hedder <strong>Valdemar</strong>. Jeg bygger webapplikationer hele vejen fra brugerbehov til
                arkitektur og vælger teknologi ud fra, hvad løsningen kræver. Lige nu arbejder jeg i studiejob som
                webudvikler i PREMIO COLLAB, et EU-forskningsprojekt på Odense Universitetshospital, mens jeg skriver
                bachelor om databasearkitektur til kritisk infrastruktur.
            </p>

            <div class="hero__actions">
                <RouterLink :to="{ path: '/', hash: '#projekter' }" class="btn">Se mine cases</RouterLink>
                <RouterLink :to="{ path: '/', hash: '#kontakt' }" class="btn btn--ghost">Kontakt</RouterLink>
            </div>

            <ul class="chips hero__tags abe-2" aria-label="Udvalgte teknologier">
                <li v-for="tag in tags" :key="tag" class="chip">{{ tag }}</li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.hero {
    overflow: hidden;
    min-height: min(100vh, 900px);
    display: flex;
    align-items: center;
}

.hero__inner {
    width: 100%;
    padding-top: 7.5rem;
    padding-bottom: 5.5rem;
}

.hero__start {
    position: absolute;
    top: 50%;
    left: var(--pad);
    transform: translateY(-50%);
    display: none;
}

@media (min-width: 900px) {
    .hero__start { display: block; }
}

.hero__status {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.45rem 0.9rem;
    border-radius: 1.25rem;
    background: var(--paper);
    border: 1px solid var(--line);
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--pine);
    margin-bottom: 1.5rem;
}

.hero__dot {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--moss);
    box-shadow: 0 0 0 4px rgba(59, 107, 71, 0.18);
}

.hero__title {
    font-family: var(--font-head);
    font-weight: 800;
    font-size: clamp(2.6rem, 6.4vw, 5.2rem);
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--pine);
    max-width: 13ch;
    margin-bottom: 1.25rem;
}

.hero__intro {
    font-size: 1.2rem;
    color: var(--ink-soft);
    max-width: 52ch;
    margin-bottom: 1.5rem;
    position: relative;
}

.hero__switch {
    margin-bottom: 2rem;
    position: relative;
}

.hero__lead {
    margin-bottom: 2rem;
    position: relative;
}

.hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 2rem;
}

.hero__tags {
    list-style: none;
}
</style>
