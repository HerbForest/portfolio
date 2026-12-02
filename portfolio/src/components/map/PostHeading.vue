<script setup>
// Section heading drawn as an orienteering control: a purple circle with its number beside it.
// kind: 'control' (circle), 'start' (triangle) or 'finish' (double circle).
defineProps({
    num: { type: [String, Number], default: '' },
    label: { type: String, default: '' },
    kind: { type: String, default: 'control' },
    level: { type: String, default: 'h2' },
    id: { type: String, default: undefined },
})
</script>

<template>
    <header class="post">
        <span class="post__mark" aria-hidden="true">
            <svg viewBox="0 0 44 44" width="44" height="44">
                <polygon v-if="kind === 'start'" points="22,5 40,37 4,37" fill="var(--paper)"
                    stroke="var(--overprint)" stroke-width="3" stroke-linejoin="round" />
                <template v-else>
                    <circle cx="22" cy="22" r="18" fill="var(--paper)" stroke="var(--overprint)" stroke-width="3" />
                    <circle v-if="kind === 'finish'" cx="22" cy="22" r="11" fill="none" stroke="var(--overprint)" stroke-width="3" />
                </template>
            </svg>
            <span v-if="num !== ''" class="post__num">{{ num }}</span>
        </span>
        <div class="post__text">
            <p v-if="label" class="post__label">{{ label }}</p>
            <component :is="level" :id="id" class="title">
                <slot />
            </component>
        </div>
    </header>
</template>

<style scoped>
.post {
    position: relative;
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    margin-bottom: 2.5rem;
}

.post__mark {
    position: relative;
    flex: none;
    width: 44px;
    height: 44px;
    margin-top: 0.1rem;
}

/* On wide screens the mark sits in the course gutter, on top of the course line */
@media (min-width: 900px) {
    .post__mark {
        position: absolute;
        left: calc(-1 * var(--gutter));
        top: 0;
        margin-top: 0;
    }
}

.post__num {
    position: absolute;
    top: -0.55rem;
    left: 2.6rem;
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 0.95rem;
    color: var(--overprint);
}

.post__label {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    letter-spacing: 0.04em;
    color: var(--overprint);
    margin-bottom: 0.4rem;
}

@media (max-width: 899px) {
    .post__num { left: 2.75rem; }
    .post__text { padding-left: 1.1rem; }
}
</style>
