<template>
  <section id="arbejdsform">
    <div class="section-label">Arbejdsform</div>
    <h2 class="section-title">Sådan <em>arbejder jeg</em></h2>

    <div class="interests-grid">
      <div class="interest-card" v-for="item in interests" :key="item.title">
        <svg class="interest-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" v-html="item.iconPath"></svg>
        <div class="interest-title">{{ item.title }}</div>
        <p class="interest-desc">{{ item.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const interests = [
  {
    title: 'Arkitektur før værktøj',
    desc: 'Jeg starter med kravene: hvilke data, hvilke forespørgsler, hvor koden må køre, og hvad der skal driftes. Først derefter vælger jeg værktøj. Relationelle data og geodata kalder på noget andet end tidsserier, og en server på noget andet end brugerens enhed.',
    iconPath: `
      <rect x="4" y="4" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/>
      <rect x="22" y="4" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <rect x="13" y="26" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/>
      <path d="M11 14v6h18v-6M20 20v6" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    `,
  },
  {
    title: 'Brugerinddragelse',
    desc: 'Workshops, semistrukturerede interviews og think-aloud med rigtige brugere. Hver runde ender i en konkret liste over ændringer. Brugerne fortæller, om noget føles trygt og forståeligt. Fagfolkene fortæller, om indholdet er korrekt.',
    iconPath: `
      <circle cx="14" cy="13" r="5" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="28" cy="15" r="4" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
      <path d="M5 33c0-5 4-9 9-9s9 4 9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M24 33c0-4 2-7 6-7s6 3 6 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
    `,
  },
  {
    title: 'Design ↔ kode',
    desc: 'Fra Figma-wireframes til design tokens, mixins og genbrugelige komponenter. Tilgængelighed bliver målt, ikke vurderet med øjet: kontrastforhold, klikflader på mindst 44 px og tastaturnavigation.',
    iconPath: `
      <path d="M14 12l-8 8 8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26 12l8 8-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M23 8l-6 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
    `,
  },
  {
    title: 'AI som værktøj og produkt',
    desc: 'Jeg bygger AI-funktioner med RAG og vektordatabaser og evaluerer modeller mod en baseline uden AI, før de får lov at koste en download. I hverdagen bruger jeg AI-agenter som Claude til kode og dokumentation. Indhold, struktur og den endelige beslutning er stadig mine.',
    iconPath: `
      <rect x="8" y="8" width="24" height="24" rx="4" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="16" cy="18" r="2" fill="currentColor"/>
      <circle cx="24" cy="18" r="2" fill="currentColor"/>
      <path d="M15 25c3 2 7 2 10 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      <path d="M20 4v4M4 20h4M32 20h4M20 32v4" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
    `,
  },
]
</script>

<style scoped>
section {
  max-width: 1100px;
  margin: 0 auto;
  padding: 5rem 4rem;
}

.interests-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;

  @media (max-width: 640px)  { grid-template-columns: 1fr; }
}

.interest-card {
  padding: 2rem 1.5rem;
  border: 1px solid rgba(255, 243, 198, 0.08);
  border-radius: var(--radius-lg);
  background: rgba(255, 243, 198, 0.01);
  transition: border-color 0.2s;

  &:hover { border-color: rgba(215, 151, 6, 0.25); }
}

.interest-icon {
  width: 40px;
  height: 40px;
  margin-bottom: 1.25rem;
  color: var(--gold);
}

.interest-title {
  font-family: var(--serif);
  font-size: 1.25rem;
  color: var(--cream);
  margin-bottom: 0.5rem;
}

.interest-desc {
  font-size: 0.875rem;
  color: var(--text-muted);
  line-height: 1.7;
  font-weight: 300;
}
</style>
