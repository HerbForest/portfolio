<template>
    <footer class="band band--pine">
        <div class="footer">
            <p>© 2026 Valdemar · Webudvikler</p>

            <ul class="legend" aria-label="Kortets signaturforklaring">
                <li>
                    <svg viewBox="0 0 24 14" width="24" height="14" aria-hidden="true">
                        <path d="M1 9c5-7 9 3 14-3s6 2 8 0" fill="none" stroke="#C9A27A" stroke-width="2" />
                    </svg>
                    Højdekurve
                </li>
                <li>
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                        <polygon points="10,2 18,17 2,17" fill="none" stroke="#E08BC7" stroke-width="2" stroke-linejoin="round" />
                    </svg>
                    Start
                </li>
                <li>
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                        <circle cx="10" cy="10" r="7.5" fill="none" stroke="#E08BC7" stroke-width="2" />
                    </svg>
                    Post
                </li>
                <li>
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                        <circle cx="10" cy="10" r="8" fill="none" stroke="#E08BC7" stroke-width="2" />
                        <circle cx="10" cy="10" r="4" fill="none" stroke="#E08BC7" stroke-width="2" />
                    </svg>
                    Mål
                </li>
            </ul>

            <p class="built">Bygget med Vue 3 · hostet på Cloudflare</p>
        </div>
    </footer>
</template>

<style scoped>
.footer {
    max-width: var(--max);
    margin: 0 auto;
    padding: 2.25rem var(--pad);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem 2rem;
    font-size: 0.95rem;
    color: var(--on-pine);
}

.legend {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--on-pine-soft);
}

.legend li {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
}

.built {
    color: var(--on-pine-soft);
}
</style>
