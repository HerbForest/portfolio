<script setup>
import { ref } from 'vue'
import MonkeySwitch from '@/components/monkey/MonkeySwitch.vue'

const menuOpen = ref(false)

const links = [
    { num: 1, label: 'Om mig', hash: '#about' },
    { num: 2, label: 'Cases', hash: '#projekter' },
    { num: 3, label: 'Arbejdsform', hash: '#arbejdsform' },
    { num: 4, label: 'Kontakt', hash: '#kontakt' },
]
</script>

<template>
    <nav class="nav" :class="{ 'nav--open': menuOpen }" aria-label="Hovedmenu">
        <div class="nav__inner">
            <RouterLink to="/" class="nav__logo" @click="menuOpen = false">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <polygon points="12,3 22,20 2,20" fill="none" stroke="var(--overprint)" stroke-width="2.5" stroke-linejoin="round" />
                </svg>
                Valdemar
            </RouterLink>

            <MonkeySwitch size="small" class="nav__switch" />

            <button class="nav__toggle" type="button" @click="menuOpen = !menuOpen" :aria-expanded="menuOpen"
                aria-controls="nav-links">
                <span class="visually-hidden">{{ menuOpen ? 'Luk menu' : 'Åbn menu' }}</span>
                <span class="bar"></span><span class="bar"></span><span class="bar"></span>
            </button>

            <ul id="nav-links" class="nav__links">
                <li v-for="link in links" :key="link.hash">
                    <RouterLink :to="{ path: '/', hash: link.hash }" class="nav__link" @click="menuOpen = false">
                        <span class="nav__num" aria-hidden="true">{{ link.num }}</span>{{ link.label }}
                    </RouterLink>
                </li>
            </ul>
        </div>
    </nav>
</template>

<style scoped>
.nav {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 100;
    background: rgba(230, 235, 220, 0.88);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
}

.nav__inner {
    max-width: var(--max);
    margin: 0 auto;
    padding: 0.6rem var(--pad);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
}

.nav__logo {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    min-height: 44px;
    font-family: var(--font-head);
    font-weight: 800;
    font-size: 1.3rem;
    color: var(--pine);
    text-decoration: none;
}

.nav__links {
    display: flex;
    gap: 0.25rem;
    list-style: none;
}

/* desktop order: logo · links · switch */
.nav__switch { order: 3; }
.nav__links { order: 2; }

.nav__link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0 0.85rem;
    border-radius: 999px;
    font-weight: 700;
    font-size: 1rem;
    color: var(--ink);
    text-decoration: none;
    transition: background 0.15s;
}

.nav__link:hover {
    background: var(--paper);
}

.nav__num {
    display: inline-grid;
    place-items: center;
    width: 1.6rem;
    height: 1.6rem;
    border: 2px solid var(--overprint);
    border-radius: 50%;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--overprint);
}

.nav__toggle {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    background: none;
    border: none;
    cursor: pointer;
}

.bar {
    display: block;
    width: 24px;
    height: 2px;
    margin: 0 auto;
    background: var(--pine);
    border-radius: 2px;
    transition: transform 0.2s, opacity 0.2s;
}

@media (max-width: 960px) {
    .nav__link { padding: 0 0.6rem; }
    .nav__num { display: none; }
}

@media (max-width: 760px) {
    .nav__toggle { display: flex; order: 3; }
    .nav__switch { order: 2; margin-left: auto; }
    .nav__links { order: 4; }

    .nav__links {
        display: none;
        width: 100%;
        flex-direction: column;
        padding: 0.5rem 0 0.75rem;
        border-top: 1px solid var(--line);
    }

    .nav--open .nav__links { display: flex; }
    .nav__link { width: 100%; padding: 0 0.5rem; }

    .nav--open .bar:nth-child(2) { transform: translateY(7px) rotate(45deg); }
    .nav--open .bar:nth-child(3) { opacity: 0; }
    .nav--open .bar:nth-child(4) { transform: translateY(-7px) rotate(-45deg); }
}
</style>
