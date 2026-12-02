<script setup>
// Abe 1: wide eyes, open mouth, alarm lines. Abe 2: calm eyes, small smile, thought bubbles.
defineProps({
    num: { type: Number, required: true },
    size: { type: Number, default: 64 },
})
</script>

<template>
    <svg :width="size" :height="size" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <g stroke="var(--pine)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="34" r="7" fill="var(--thicket)" />
            <circle cx="52" cy="34" r="7" fill="var(--thicket)" />
            <circle cx="32" cy="32" r="19" fill="var(--moss)" />
            <path d="M17 36c0-7 6-11 10-9 2 1 4 1 6 0 4-2 10 2 10 9 0 8-7 13-13 13s-13-5-13-13z" fill="var(--paper)" />
        </g>
        <g v-if="num === 1">
            <circle cx="26" cy="35" r="3.2" fill="var(--pine)" />
            <circle cx="38" cy="35" r="3.2" fill="var(--pine)" />
            <ellipse cx="32" cy="43" rx="3" ry="3.6" fill="var(--pine)" />
            <path d="M50 8l-3 7M57 14l-6 4M43 6l-1 6" stroke="var(--overprint)" stroke-width="2.5" stroke-linecap="round" />
        </g>
        <g v-else fill="none" stroke-linecap="round">
            <path d="M23 35.5q3 -2.5 6 0M35 35.5q3 -2.5 6 0M28 43q4 3 8 0" stroke="var(--pine)" stroke-width="2.5" />
            <circle cx="49" cy="11" r="2.2" stroke="var(--overprint)" stroke-width="2" />
            <circle cx="56" cy="5" r="3.2" stroke="var(--overprint)" stroke-width="2" />
        </g>
    </svg>
</template>
