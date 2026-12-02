<script setup>
import { ref } from 'vue'

// Quality sweep 8 Oct 2026, 9 scored questions. Score 0–1: 1 per good sentence picked, ½ per ok one.
const baseline = 0.43
const rows = [
    { model: 'Qwen3.5 2B · WebLLM', score: 0.8, good: '8/9' },
    { model: 'Gemma 2 2B · WebLLM', score: 0.7, good: '9/9' },
    { model: 'Gemma 4 E2B QAT', score: 0.61, good: '7/9' },
    { model: 'Qwen3.5 0.8B · WebLLM', score: 0.56, good: '8/9' },
    { model: 'Gemma 3 1B', score: 0.55, good: '4/9' },
    { model: 'Qwen3 0.6B · WebLLM', score: 0.52, good: '7/9' },
    { model: 'Qwen3 1.7B · WebLLM', score: 0.48, good: '4/9' },
    { model: 'Llama 3.2 1B · WebLLM', score: 0.43, good: '5/9' },
    { model: 'Bonsai 1.7B', score: 0.39, good: '2/9' },
    { model: 'Apertus 1.5B', score: 0.39, good: '2/9' },
    { model: 'Qwen3 0.6B', score: 0.35, good: '2/9' },
    { model: 'Apertus 0.5B', score: 0.31, good: '1/9' },
]

// A model is "clearly better" when it beats the search-only baseline by at least 0.25
const isHighlight = (r) => r.score - baseline >= 0.25
const pct = (v) => `${v * 100}%`
const fmt = (v) => v.toFixed(2).replace('.', ',')

const active = ref(null)
</script>

<template>
    <figure class="chart">
        <figcaption class="chart-title">
            Kun to modeller slår søgningen alene tydeligt
            <span class="chart-sub">Kvalitetsscore 0–1 for de 12 modeller, der nåede kvalitetstesten (gennemsnit over 9 spørgsmål)</span>
        </figcaption>

        <div class="legend" aria-hidden="true">
            <span class="legend-item"><span class="swatch swatch--hi"></span>Mindst 0,25 over søgningen alene</span>
            <span class="legend-item"><span class="swatch swatch--base"></span>Øvrige modeller</span>
            <span class="legend-item"><span class="swatch swatch--line"></span>Søgning uden model: 0,43</span>
        </div>

        <div class="plot" role="list" @mouseleave="active = null">
            <div class="overlay" aria-hidden="true">
                <span></span>
                <span class="overlay-track">
                    <span class="baseline" :style="{ left: pct(baseline) }">
                        <span class="baseline-label">Søgning alene 0,43</span>
                    </span>
                </span>
            </div>

            <div v-for="(r, i) in rows" :key="r.model" class="row" role="listitem" tabindex="0"
                :aria-label="`${r.model}: score ${fmt(r.score)}, god sætning valgt i ${r.good} spørgsmål`"
                @mouseenter="active = i" @focus="active = i" @blur="active = null">
                <span class="row-label">{{ r.model }}</span>
                <span class="track">
                    <span class="bar" :class="{ 'bar--hi': isHighlight(r), 'bar--active': active === i }"
                        :style="{ width: pct(r.score) }"></span>
                    <span v-if="isHighlight(r)" class="value" :style="{ left: pct(r.score) }">{{ fmt(r.score) }}</span>
                    <span v-if="active === i" class="tooltip" :style="{ left: pct(Math.min(r.score, 0.7)) }" role="tooltip">
                        <strong>{{ r.model }}</strong>
                        Score {{ fmt(r.score) }} · god sætning i {{ r.good }}
                    </span>
                </span>
            </div>

            <div class="axis" aria-hidden="true">
                <span class="row-label"></span>
                <span class="ticks">
                    <span v-for="t in [0, 0.25, 0.5, 0.75, 1]" :key="t" class="tick" :style="{ left: pct(t) }">{{ fmt(t) }}</span>
                </span>
            </div>
        </div>

        <details class="table-view">
            <summary>Vis som tabel</summary>
            <table>
                <thead>
                    <tr><th scope="col">Model</th><th scope="col">Score</th><th scope="col">God sætning valgt</th></tr>
                </thead>
                <tbody>
                    <tr v-for="r in rows" :key="r.model">
                        <th scope="row">{{ r.model }}</th><td>{{ fmt(r.score) }}</td><td>{{ r.good }}</td>
                    </tr>
                    <tr><th scope="row">Søgning alene, top 3 (ingen model)</th><td>{{ fmt(baseline) }}</td><td>–</td></tr>
                </tbody>
            </table>
        </details>

        <p class="chart-source">Kilde: egen kvalitetstest 8. oktober 2026, Microsoft Edge med WebGPU, Intel Iris Xe.</p>
    </figure>
</template>

<style scoped>
.chart {
    --hi: #A0307F;
    --base: #6B8F5E;
    --label-w: 11rem;
    margin: 2rem 0 0;
    padding: 1.5rem;
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);

    @media (max-width: 640px) {
        --label-w: 8.5rem;
        padding: 1.25rem 1rem;
    }
}

.chart-title {
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 1.3rem;
    color: var(--pine);
    line-height: 1.3;
    margin-bottom: 1rem;
}

.chart-sub {
    display: block;
    font-family: var(--font-body);
    font-weight: 400;
    font-size: 0.95rem;
    color: var(--ink-soft);
    margin-top: 0.25rem;
}

.legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    font-size: 0.9rem;
    color: var(--ink-soft);
    margin-bottom: 1.75rem;
}

.legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
}

.swatch {
    width: 12px;
    height: 8px;
    border-radius: 2px;

    &.swatch--hi { background: var(--hi); }
    &.swatch--base { background: var(--base); }
    &.swatch--line {
        width: 0;
        height: 12px;
        border-left: 2px dashed var(--ink);
        border-radius: 0;
    }
}

.plot {
    position: relative;
    margin-top: 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.overlay {
    position: absolute;
    inset: -1.1rem 0 1.4rem 0;
    display: grid;
    grid-template-columns: var(--label-w) 1fr;
    gap: 0.75rem;
    pointer-events: none;
    z-index: 1;
}

.overlay-track {
    position: relative;
}

.baseline {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 0;
    border-left: 2px dashed var(--ink);
    opacity: 0.6;
}

.baseline-label {
    position: absolute;
    top: -0.2rem;
    left: 0.35rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--ink);
    white-space: nowrap;
}

.row,
.axis {
    display: grid;
    grid-template-columns: var(--label-w) 1fr;
    gap: 0.75rem;
    align-items: center;
}

.row {
    min-height: 28px;
    border-radius: 2px;
    outline: none;

    &:focus-visible {
        box-shadow: 0 0 0 3px var(--overprint);
    }
}

.row-label {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--ink);
    text-align: right;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.track {
    position: relative;
    height: 16px;
}

.bar {
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    background: var(--base);
    border-radius: 0 4px 4px 0;
    transition: filter 0.15s;

    &.bar--hi { background: var(--hi); }
    &.bar--active { filter: brightness(0.85); }
}

.value {
    position: absolute;
    top: 50%;
    transform: translate(0.4rem, -50%);
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 0.8rem;
    color: var(--ink);
}

.tooltip {
    position: absolute;
    bottom: calc(100% + 6px);
    transform: translateX(-50%);
    z-index: 2;
    background: var(--pine);
    border: 1px solid var(--pine);
    border-radius: var(--radius);
    padding: 0.4rem 0.6rem;
    font-size: 0.85rem;
    color: var(--on-pine-soft);
    white-space: nowrap;
    pointer-events: none;

    strong {
        display: block;
        color: var(--on-pine);
        font-weight: 700;
    }
}

.axis {
    margin-top: 0.4rem;
}

.ticks {
    position: relative;
    height: 1rem;
    border-top: 1px solid var(--line);
}

.tick {
    position: absolute;
    top: 0.2rem;
    transform: translateX(-50%);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--ink-soft);
}

.table-view {
    margin-top: 1.25rem;
    font-size: 0.95rem;
    color: var(--ink-soft);

    summary {
        cursor: pointer;
        font-family: var(--font-body);
        font-weight: 700;
        font-size: 1rem;
        color: var(--pine);
        min-height: 44px;
        display: flex;
        align-items: center;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 0.5rem;
    }

    th,
    td {
        text-align: left;
        padding: 0.35rem 0.5rem;
        border-bottom: 1px solid var(--line);
        font-weight: 400;
    }

    thead th {
        color: var(--ink);
        font-family: var(--font-mono);
        font-size: 0.8rem;
    }
}

.chart-source {
    margin-top: 0.75rem;
    font-size: 0.85rem;
    color: var(--ink-soft);
}
</style>
