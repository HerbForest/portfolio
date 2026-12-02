<script setup>
// Decorative topographic contour lines (brown, every 5th line thicker like an index contour).
// Generated deterministically so they look hand-drawn but never change between renders.
const props = defineProps({
    hills: {
        type: Array,
        default: () => [
            { cx: 880, cy: 260, r: 34, step: 26, rings: 11, seed: 1.3 },
            { cx: 1180, cy: 640, r: 20, step: 24, rings: 7, seed: 4.1 },
            { cx: 160, cy: 720, r: 18, step: 22, rings: 6, seed: 2.7 },
        ],
    },
})

function ring(cx, cy, radius, seed, k) {
    const pts = []
    const n = 96
    for (let i = 0; i <= n; i++) {
        const t = (i / n) * Math.PI * 2
        const wobble =
            1 +
            0.16 * Math.sin(2 * t + seed) +
            0.08 * Math.sin(3 * t + seed * 2.1 + k * 0.12) +
            0.05 * Math.sin(5 * t + seed * 0.7 - k * 0.2)
        const r = radius * wobble
        pts.push(`${(cx + r * Math.cos(t) * 1.25).toFixed(1)},${(cy + r * Math.sin(t)).toFixed(1)}`)
    }
    return 'M' + pts.join('L') + 'Z'
}

const lines = props.hills.flatMap((h, hi) =>
    Array.from({ length: h.rings }, (_, k) => ({
        key: `${hi}-${k}`,
        d: ring(h.cx, h.cy, h.r + k * h.step, h.seed, k),
        index: k % 5 === 4,
    }))
)
</script>

<template>
    <svg class="contours" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <path v-for="l in lines" :key="l.key" :d="l.d" fill="none" stroke="var(--bark)"
            :stroke-width="l.index ? 2 : 1" :opacity="l.index ? 0.42 : 0.3" />
    </svg>
</template>

<style scoped>
.contours {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}
</style>
