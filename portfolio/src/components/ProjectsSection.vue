<script setup>
import ProjectCard from './ProjectCard.vue'
import PostHeading from '@/components/map/PostHeading.vue'
import ContourLines from '@/components/map/ContourLines.vue'
import PhoneMockup from './PhoneMockup.vue'

const shot = (url) => `https://s0.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=960&h=600`
</script>

<template>
    <section id="projekter" class="band band--course">
        <div class="band__inner">
            <PostHeading num="2" label="Cases">Udvalgte projekter</PostHeading>

            <div class="grid">
                <!-- PREMIO COLLAB — featured -->
                <ProjectCard featured type="Praktik → studiejob · Sundheds-IT · OUH · 2026"
                    title="PREMIO COLLAB: Støtteapp til kontrolscanninger"
                    short="Støtteapp til patienter med metastatisk brystkræft. Fra Figma og seks workshops til en hostet app, plus en AI-prototype."
                    desc="Webapplikation til patienter med metastatisk brystkræft og deres pårørende, udviklet i et EU-finansieret forskningsprojekt. Fra content tree og Figma-wireframes over seks workshops med patienter, pårørende og klinikere til en hostet, responsiv app. WCAG-kontrast målt til 8,0:1. AI-assistent prototypet med RAG og 22 sprogmodeller benchmarket direkte i browseren."
                    :stack="['Vue', 'SCSS tokens', 'Figma', 'Cloudflare', 'Python', 'Ollama', 'ChromaDB', 'WebLLM', 'WCAG']"
                    :links="[
                        { label: 'Læs casen', href: '/cases/premio' },
                        { label: 'Live app', href: 'https://metastatiskbrystkraeft.pages.dev/' },
                        { label: 'Designsystem', href: 'https://metastatiskbrystkraeft.pages.dev/design-system' },
                    ]">
                    <template #visual>
                        <div class="phones">
                            <ContourLines :hills="[{ cx: 700, cy: 450, r: 40, step: 34, rings: 12, seed: 3.3 }]" />
                            <PhoneMockup class="phones__back" src="/images/premio/forlob.png"
                                alt="Appens forløbsside: Hvor er du i dit forløb?" />
                            <PhoneMockup class="phones__front" src="/images/premio/forside.png"
                                alt="Appens forside: At leve med kontrolscanninger" />
                        </div>
                    </template>
                </ProjectCard>

                <!-- Bachelor -->
                <ProjectCard type="Bachelorprojekt · I gang" title="Databasearkitektur til kritisk infrastruktur"
                    short="Hvilken database skal kritisk infrastruktur bygge på? PostGIS til geodata og InfluxDB til tidsserier."
                    desc="Vurdering af det rette arkitektoniske design og databasevalg til et system for kritisk infrastruktur: PostgreSQL med PostGIS til geografiske og relationelle data, InfluxDB til tidsseriedata fra målinger og en React-frontend ovenpå. Valget begrundes ud fra krav som datatyper, forespørgselsmønstre, drift og robusthed."
                    :stack="['PostgreSQL', 'PostGIS', 'InfluxDB', 'React', 'Arkitektur']">
                    <template #visual>
                        <svg viewBox="0 0 320 200" role="img" aria-label="Illustration: geodata på et kort ved siden af en tidsserie">
                            <rect width="320" height="200" fill="#E6EBDC" />
                            <g fill="none" stroke="#8A5A2B" opacity="0.45">
                                <ellipse cx="85" cy="100" rx="70" ry="58" />
                                <ellipse cx="85" cy="100" rx="50" ry="40" stroke-width="2" />
                                <ellipse cx="85" cy="100" rx="28" ry="22" />
                            </g>
                            <path d="M30 150 L62 112 L96 124 L120 78 L140 58" fill="none" stroke="#A0307F" stroke-width="2.5" />
                            <g fill="#F8F6EE" stroke="#A0307F" stroke-width="2.5">
                                <circle cx="30" cy="150" r="6" /><circle cx="62" cy="112" r="6" /><circle cx="96" cy="124" r="6" />
                                <circle cx="120" cy="78" r="6" /><circle cx="140" cy="58" r="6" />
                            </g>
                            <text x="20" y="186" font-family="monospace" font-size="12" fill="#46544A">PostGIS</text>
                            <path d="M182 160h120M182 40v120" stroke="#46544A" stroke-width="1" opacity="0.5" />
                            <polyline fill="none" stroke="#3B6B47" stroke-width="2.5"
                                points="182,128 194,120 206,132 218,100 230,110 242,86 254,94 266,70 278,82 290,58 302,64" />
                            <text x="182" y="186" font-family="monospace" font-size="12" fill="#46544A">InfluxDB</text>
                        </svg>
                    </template>
                </ProjectCard>

                <!-- Milton House -->
                <ProjectCard type="Semesterprojekt · 2024–2025" title="Milton House"
                    short="App til byggeprojekter med roller, Gantt-plan og realtidsdata i Firestore."
                    desc="Webapplikation til bedre kommunikation og gennemsigtighed mellem byggeklienter og byggeledere. Rollebaseret routing, Gantt-diagram til projektplanlægning, billedgalleri med Firebase Storage og realtidsopdateringer via Firestore."
                    :stack="['Vue 3', 'Firebase', 'Firestore', 'Vue Router', 'SCSS/BEM', 'GitHub Actions', 'JSDoc']">
                    <template #visual>
                        <svg viewBox="0 0 320 200" role="img" aria-label="Illustration: Gantt-diagram over byggefaser">
                            <rect width="320" height="200" fill="#E6EBDC" />
                            <g font-family="monospace" font-size="11" fill="#46544A">
                                <text x="20" y="48">Jordarbejde</text>
                                <text x="20" y="80">Fundament</text>
                                <text x="20" y="112">Råhus</text>
                                <text x="20" y="144">Tag</text>
                            </g>
                            <g>
                                <rect x="112" y="36" width="70" height="16" rx="8" fill="#3B6B47" />
                                <rect x="160" y="68" width="74" height="16" rx="8" fill="#3B6B47" opacity="0.8" />
                                <rect x="212" y="100" width="64" height="16" rx="8" fill="#A0307F" />
                                <rect x="256" y="132" width="44" height="16" rx="8" fill="#CADBB8" stroke="#3B6B47" />
                            </g>
                            <line x1="112" y1="168" x2="300" y2="168" stroke="#46544A" opacity="0.4" />
                        </svg>
                    </template>
                </ProjectCard>

                <!-- Dexpok -->
                <ProjectCard type="Web app · Hobbyprojekt" title="Dexpok"
                    short="Pokémon-kortsamling med live markedsværdi."
                    desc="Pokémon-kortsamling, der henter kortenes aktuelle markedsværdi via et eksternt API. Tilføj dine kort og se den samlede værdi opdateret live, synkroniseret på tværs af enheder med Firestore."
                    :stack="['Vue 3', 'Firestore', 'REST API', 'Firebase Hosting', 'Vite']"
                    :links="[{ label: 'Live demo', href: 'https://dexpok.web.app/' }]">
                    <template #visual>
                        <img :src="shot('https://dexpok.web.app/')" alt="Skærmbillede af Dexpok" loading="lazy" />
                    </template>
                </ProjectCard>

                <!-- TensorFlow.js -->
                <ProjectCard type="Lab-opgave · Machine learning" title="TensorFlow.js: ML i browseren"
                    short="Machine learning direkte i browseren: regression og klassifikation."
                    desc="Lineær regression (husprisforudsigelse) og binær klassifikation (vandfront-analyse) med TensorFlow.js. Fejlfinding helt nede i Tensor API'et og forbehandling af data."
                    :stack="['TensorFlow.js', 'JavaScript', 'Data preprocessing']">
                    <template #visual>
                        <svg viewBox="0 0 320 200" role="img" aria-label="Illustration: lineær regression gennem datapunkter">
                            <rect width="320" height="200" fill="#E6EBDC" />
                            <path d="M40 170h250M40 30v140" stroke="#46544A" opacity="0.5" />
                            <g fill="#3B6B47">
                                <circle cx="62" cy="150" r="4" /><circle cx="84" cy="138" r="4" /><circle cx="104" cy="142" r="4" />
                                <circle cx="128" cy="118" r="4" /><circle cx="150" cy="122" r="4" /><circle cx="172" cy="96" r="4" />
                                <circle cx="196" cy="100" r="4" /><circle cx="218" cy="78" r="4" /><circle cx="240" cy="70" r="4" />
                                <circle cx="262" cy="58" r="4" />
                            </g>
                            <line x1="50" y1="158" x2="280" y2="52" stroke="#A0307F" stroke-width="2.5" />
                        </svg>
                    </template>
                </ProjectCard>
            </div>
        </div>
    </section>
</template>

<style scoped>
.grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
}

@media (max-width: 760px) {
    .grid { grid-template-columns: 1fr; }
}

/* Two overlapping phones on a contour-map backdrop */
.phones {
    position: relative;
    height: 100%;
    min-height: 340px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 2rem 1rem;
    --phone-w: clamp(140px, 30vw, 210px);
}

.phones__back {
    position: relative;
    transform: translateX(22%) rotate(5deg) scale(0.92);
    opacity: 0.95;
}

.phones__front {
    position: relative;
    z-index: 1;
    transform: translateX(-22%) rotate(-3deg);
}
</style>
