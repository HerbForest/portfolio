<script setup>
// A simple, CSS-only phone frame around a 390×844 app screenshot.
defineProps({
    src: { type: String, required: true },
    alt: { type: String, required: true },
})
</script>

<template>
    <figure class="phone">
        <img class="phone__screen" :src="src" :alt="alt" width="390" height="844" loading="lazy" decoding="async" />
    </figure>
</template>

<style scoped>
.phone {
    width: var(--phone-w, 220px);
    aspect-ratio: 390 / 844;
    padding: 7px;
    border-radius: 30px;
    background: var(--pine);
    box-shadow:
        0 1px 0 1px rgba(255, 255, 255, 0.08) inset,
        0 24px 40px -18px rgba(23, 35, 27, 0.45);
    flex: none;
}

.phone__screen {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    border-radius: 23px;
    background: #fff;
}
</style>
