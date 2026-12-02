<script setup>
import PostHeading from '@/components/map/PostHeading.vue'

const principles = [
    {
        title: 'Arkitektur før værktøj',
        short: 'Krav først, teknologi bagefter.',
        desc: 'Jeg starter med kravene: hvilke data, hvilke forespørgsler, hvor koden må køre, og hvad der skal driftes. Først derefter vælger jeg værktøj. Relationelle data og geodata kalder på noget andet end tidsserier, og en server på noget andet end brugerens enhed.',
        icon: `<rect x="4" y="4" width="14" height="10" rx="2"/><rect x="22" y="4" width="14" height="10" rx="2"/>
               <rect x="13" y="26" width="14" height="10" rx="2"/><path d="M11 14v6h18v-6M20 20v6"/>`,
    },
    {
        title: 'Brugerinddragelse',
        short: 'Test med rigtige brugere, og lav en liste over ændringer bagefter.',
        desc: 'Workshops, semistrukturerede interviews og think-aloud med rigtige brugere. Hver runde ender i en konkret liste over ændringer. Brugerne fortæller, om noget føles trygt og forståeligt. Fagfolkene fortæller, om indholdet er korrekt.',
        icon: `<circle cx="14" cy="13" r="5"/><circle cx="28" cy="15" r="4"/>
               <path d="M5 33c0-5 4-9 9-9s9 4 9 9M24 33c0-4 2-7 6-7s6 3 6 7"/>`,
    },
    {
        title: 'Design ↔ kode',
        short: 'Figma → design tokens → komponenter. Tilgængelighed bliver målt.',
        desc: 'Fra Figma-wireframes til design tokens, mixins og genbrugelige komponenter. Tilgængelighed bliver målt, ikke vurderet med øjet: kontrastforhold, klikflader på mindst 44 px og tastaturnavigation.',
        icon: `<path d="M14 12l-8 8 8 8M26 12l8 8-8 8M23 8l-6 24"/>`,
    },
    {
        title: 'AI som værktøj og produkt',
        short: 'RAG og lokale modeller, altid målt mod en løsning uden AI.',
        desc: 'Jeg bygger AI-funktioner med RAG og vektordatabaser og evaluerer modeller mod en baseline uden AI, før de får lov at koste en download. I hverdagen bruger jeg AI-agenter som Claude til kode og dokumentation. Indhold, struktur og den endelige beslutning er stadig mine.',
        icon: `<rect x="8" y="8" width="24" height="24" rx="5"/><path d="M15 25c3 2 7 2 10 0M20 3v5M3 20h5M32 20h5M20 32v5"/>
               <circle cx="16" cy="18" r="1.5"/><circle cx="24" cy="18" r="1.5"/>`,
    },
]
</script>

<template>
    <section id="arbejdsform" class="band band--thicket band--course">
        <div class="band__inner">
            <PostHeading num="3" label="Arbejdsform">Sådan arbejder jeg</PostHeading>

            <ul class="principles">
                <li v-for="p in principles" :key="p.title" class="principle card">
                    <svg class="principle__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" v-html="p.icon"></svg>
                    <h3 class="principle__title">{{ p.title }}</h3>
                    <p class="principle__desc principle__desc--short abe-1">{{ p.short }}</p>
                    <p class="principle__desc abe-2">{{ p.desc }}</p>
                </li>
            </ul>
        </div>
    </section>
</template>

<style scoped>
.principles {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
}

@media (max-width: 760px) {
    .principles { grid-template-columns: 1fr; }
}

.principle {
    padding: 1.75rem;
}

.principle__icon {
    width: 40px;
    height: 40px;
    color: var(--moss);
    margin-bottom: 1rem;
}

.principle__title {
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 1.3rem;
    color: var(--pine);
    margin-bottom: 0.5rem;
}

.principle__desc {
    font-size: 1rem;
    color: var(--ink-soft);
}

.principle__desc--short {
    font-size: 1.125rem;
    color: var(--ink);
}
</style>
