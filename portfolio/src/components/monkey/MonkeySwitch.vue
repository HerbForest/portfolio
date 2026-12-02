<script setup>
import MonkeyFace from './MonkeyFace.vue'
import { useMonkey } from '@/composables/useMonkey'

// size 'large' = two big choice cards (hero), 'small' = compact segmented control (nav)
defineProps({
    size: { type: String, default: 'large' },
})

const { abe, setAbe } = useMonkey()

const options = [
    { value: '1', num: 1, name: 'Abe 1', ask: 'Giv mig det kort', brain: 'reagerer før den tænker' },
    { value: '2', num: 2, name: 'Abe 2', ask: 'Jeg vil forstå det hele', brain: 'tænker før den reagerer' },
]
</script>

<template>
    <div class="switch" :class="`switch--${size}`" role="group" aria-label="Vælg hvor meget du vil læse">
        <button v-for="o in options" :key="o.value" type="button" class="switch__btn"
            :aria-pressed="abe === o.value" @click="setAbe(o.value)">
            <MonkeyFace :num="o.num" :size="size === 'large' ? 56 : 26" />
            <span v-if="size === 'large'" class="switch__text">
                <span class="switch__name">{{ o.name }}: {{ o.ask }}</span>
                <span class="switch__brain">{{ o.brain }}</span>
            </span>
            <span v-else class="switch__short">{{ o.name }}<span class="visually-hidden">: {{ o.ask }}</span></span>
        </button>
        <span v-if="size === 'large'" class="visually-hidden" aria-live="polite">
            {{ abe === '1' ? 'Viser den korte version.' : 'Viser hele historien.' }}
        </span>
    </div>
</template>

<style scoped>
.switch__btn {
    display: inline-flex;
    align-items: center;
    font-family: var(--font-body);
    color: var(--ink);
    background: var(--paper);
    border: 2px solid var(--line);
    cursor: pointer;
    text-align: left;
    transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
}

.switch__btn:hover {
    border-color: var(--moss);
}

.switch__btn[aria-pressed='true'] {
    border-color: var(--pine);
    box-shadow: 0 0 0 2px var(--pine);
}

/* large: two choice cards */
.switch--large {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
    max-width: 760px;
}

@media (max-width: 600px) {
    .switch--large { grid-template-columns: 1fr; }
}

.switch--large .switch__btn {
    gap: 0.9rem;
    padding: 0.85rem 1.1rem;
    min-height: 84px;
    border-radius: var(--radius-lg);
}

.switch__text {
    display: flex;
    flex-direction: column;
}

.switch__name {
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 1.15rem;
    line-height: 1.2;
    color: var(--pine);
}

.switch__brain {
    font-family: var(--font-mono);
    font-size: 0.85rem;
    color: var(--overprint);
}

/* small: segmented pill */
.switch--small {
    display: inline-flex;
    padding: 3px;
    gap: 3px;
    border-radius: 999px;
    background: var(--paper);
    border: 1px solid var(--line);
}

.switch--small .switch__btn {
    gap: 0.35rem;
    min-height: 44px;
    padding: 0 0.7rem 0 0.35rem;
    border-radius: 999px;
    border-color: transparent;
    font-weight: 700;
    font-size: 0.9rem;
}

.switch--small .switch__btn[aria-pressed='true'] {
    background: var(--ground);
    box-shadow: none;
    border-color: var(--pine);
}
</style>
