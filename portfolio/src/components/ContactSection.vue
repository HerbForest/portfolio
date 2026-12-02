<script setup>
import PostHeading from '@/components/map/PostHeading.vue'

const links = [
    { label: 'GitHub', href: 'https://github.com/HerbForest' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/valdemar-sehested-37bba324b/' },
    { label: 'Umbraco-certifikat (PDF)', href: '/umbraco_professional_certification.pdf' },
]
</script>

<template>
    <section id="kontakt" class="band band--course band--course-finish">
        <div class="band__inner">
            <PostHeading num="4" label="Mål · Kontakt" kind="finish">Lad os snakke</PostHeading>

            <div class="contact">
                <p class="lead">
                    Har du spørgsmål til mine projekter, eller vil du bare snakke arkitektur, data, tilgængelighed eller
                    AI? Så skriv endelig.
                </p>

                <a href="mailto:fe13valseh@gmail.com" class="contact__email">fe13valseh@gmail.com</a>

                <ul class="contact__links">
                    <li v-for="l in links" :key="l.href">
                        <a :href="l.href" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">
                            {{ l.label }} <span aria-hidden="true">↗</span>
                            <span class="visually-hidden">(åbner i nyt vindue)</span>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>

<style scoped>
.contact .lead {
    margin-bottom: 1.5rem;
}

.contact__email {
    display: inline-block;
    font-family: var(--font-head);
    font-weight: 700;
    font-size: clamp(1.4rem, 4.2vw, 2.4rem);
    color: var(--pine);
    text-decoration: underline;
    text-decoration-color: var(--overprint);
    text-decoration-thickness: 3px;
    text-underline-offset: 6px;
    margin-bottom: 2rem;
    overflow-wrap: anywhere;
}

.contact__email:hover {
    color: var(--overprint);
}

.contact__links {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}
</style>
