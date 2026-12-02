<script setup>
import { ref, computed } from 'vue'

const sites = [
    { name: 'Nadine Hammele', url: 'https://www.nadinehammele.de/', tld: '.de' },
    { name: 'Anton Nootenboom', url: 'https://www.antonnootenboom.nl/', tld: '.nl' },
    { name: 'Michel Verheijden', url: 'https://www.michelverheijden.nl/', tld: '.nl' },
    { name: 'Ile Woien', url: 'https://www.ilewoien.no/', tld: '.no' },
    { name: 'Olof Granström', url: 'https://www.olofgranstrom.se/', tld: '.se' },
    { name: 'Cor Hospes', url: 'https://www.cor-hospes.nl/', tld: '.nl' },
    { name: 'Willem Post', url: 'https://www.willem-post.nl/', tld: '.nl' },
    { name: 'Kathalijn Kalawati', url: 'https://www.kathalijnkalawati.nl/', tld: '.nl' },
    { name: 'Oliver Straubel', url: 'https://www.oliver-straubel.de/', tld: '.de' },
]

const showAll = ref(false)
const visibleSites = computed(() => (showAll.value ? sites : sites.slice(0, 3)))

const screenshotUrl = (url) => `https://s0.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=640&h=400`
const host = (url) => url.replace('https://www.', '').replace(/\/$/, '')
</script>

<template>
    <section id="wordpress" class="band band--paper band--course">
        <div class="band__inner">
            <div class="wp-head">
                <div>
                    <p class="label wp-label">Sidespor · Klientarbejde</p>
                    <h2 class="wp-title">Onepagers i WordPress</h2>
                </div>
                <p class="wp-note">9 live onepagers, fra design og opbygning til lancering.</p>
            </div>

            <ul class="wp-grid">
                <li v-for="site in visibleSites" :key="site.url">
                    <a :href="site.url" target="_blank" rel="noopener noreferrer" class="wp-card card">
                        <img :src="screenshotUrl(site.url)" :alt="''" class="wp-shot" loading="lazy" />
                        <span class="wp-body">
                            <span class="wp-name">{{ site.name }}</span>
                            <span class="wp-host">{{ host(site.url) }} ↗</span>
                            <span class="visually-hidden">(åbner i nyt vindue)</span>
                        </span>
                    </a>
                </li>
            </ul>

            <button type="button" class="btn btn--ghost wp-toggle" :aria-expanded="showAll" @click="showAll = !showAll">
                {{ showAll ? 'Vis færre' : 'Vis alle ' + sites.length }}
            </button>
        </div>
    </section>
</template>

<style scoped>
.wp-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem 2rem;
    flex-wrap: wrap;
    margin-bottom: 1.75rem;
}

.wp-label {
    margin-bottom: 0.35rem;
}

.wp-title {
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 1.6rem;
    color: var(--pine);
}

.wp-note {
    font-size: 1rem;
    color: var(--ink-soft);
}

.wp-grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 1.5rem;
}

@media (max-width: 900px) {
    .wp-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 540px) {
    .wp-grid { grid-template-columns: 1fr; }
}

.wp-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    text-decoration: none;
    background: var(--ground);
    transition: box-shadow 0.2s;
}

.wp-card:hover {
    box-shadow: 0 10px 24px -14px rgba(30, 58, 43, 0.35);
}

.wp-shot {
    width: 100%;
    height: 130px;
    object-fit: cover;
    object-position: top;
    border-bottom: 1px solid var(--line);
    background: var(--thicket);
}

.wp-body {
    display: flex;
    flex-direction: column;
    padding: 0.9rem 1.1rem 1rem;
}

.wp-name {
    font-weight: 700;
    color: var(--pine);
}

.wp-host {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--ink-soft);
}
</style>
