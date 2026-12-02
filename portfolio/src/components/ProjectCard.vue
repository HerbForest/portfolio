<script setup>
import { RouterLink } from 'vue-router'

const isInternal = (href) => typeof href === 'string' && href.startsWith('/')

defineProps({
    featured: { type: Boolean, default: false },
    type: { type: String, required: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    short: { type: String, default: '' },
    stack: { type: Array, default: () => [] },
    links: { type: Array, default: () => [] },
})
</script>

<template>
    <article class="project card" :class="{ 'project--featured': featured }">
        <div class="project__visual">
            <slot name="visual" />
        </div>
        <div class="project__body">
            <p class="project__type">{{ type }}</p>
            <h3 class="project__title">{{ title }}</h3>
            <p v-if="short" class="project__desc project__desc--short abe-1">{{ short }}</p>
            <p class="project__desc" :class="{ 'abe-2': short }">{{ desc }}</p>
            <ul class="chips project__stack abe-2" aria-label="Teknologier">
                <li class="chip" v-for="tech in stack" :key="tech">{{ tech }}</li>
            </ul>
            <div class="project__links" v-if="links.length">
                <component v-for="link in links" :key="link.label" :is="isInternal(link.href) ? RouterLink : 'a'"
                    v-bind="isInternal(link.href)
                        ? { to: link.href }
                        : { href: link.href, target: '_blank', rel: 'noopener noreferrer' }"
                    :class="isInternal(link.href) ? 'btn' : 'text-link'">
                    {{ link.label }}
                    <span aria-hidden="true">{{ isInternal(link.href) ? '→' : '↗' }}</span>
                    <span v-if="!isInternal(link.href)" class="visually-hidden">(åbner i nyt vindue)</span>
                </component>
            </div>
        </div>
    </article>
</template>

<style scoped>
.project {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: box-shadow 0.2s, transform 0.2s;
}

.project:hover {
    box-shadow: 0 10px 30px -12px rgba(30, 58, 43, 0.25);
}

.project__visual {
    aspect-ratio: 16 / 10;
    background: var(--ground);
    border-bottom: 1px solid var(--line);
    overflow: hidden;
}

/* Only a direct image/svg fills the visual; composed visuals (e.g. phone mockups) style themselves */
.project__visual > :deep(img),
.project__visual > :deep(svg) {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
}

.project__body {
    padding: 1.5rem 1.6rem 1.75rem;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.project__type {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.03em;
    color: var(--overprint);
    margin-bottom: 0.5rem;
}

.project__title {
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 1.45rem;
    line-height: 1.2;
    color: var(--pine);
    margin-bottom: 0.75rem;
}

.project__desc {
    font-size: 1rem;
    color: var(--ink-soft);
    margin-bottom: 1.25rem;
}

.project__desc--short {
    font-size: 1.125rem;
    color: var(--ink);
}

.project__stack {
    list-style: none;
    margin-bottom: 1.25rem;
}

.project__stack .chip {
    background: var(--ground);
}

.project__links {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1.25rem;
}

/* Featured: side by side on wide screens */
.project--featured {
    grid-column: 1 / -1;
}

.project--featured .project__visual {
    aspect-ratio: auto;
}

@media (min-width: 900px) {
    .project--featured {
        display: grid;
        grid-template-columns: 1.1fr 1fr;
    }

    .project--featured .project__visual {
        aspect-ratio: auto;
        min-height: 100%;
        border-bottom: none;
        border-right: 1px solid var(--line);
    }

    .project--featured .project__body {
        padding: 2.25rem;
    }

    .project--featured .project__title {
        font-size: 1.9rem;
    }
}
</style>
