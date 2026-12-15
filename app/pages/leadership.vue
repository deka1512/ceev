 <script setup lang="ts">
useSeoMeta({
  title: 'Leadership — CEEV Paris',
  description: 'Découvrez les engagements pastoraux, les ministères et les personnes qui contribuent à la mission de CEEV Paris.'
})

const ministries = [
  { icon: 'i-lucide-book-open', title: 'Enseignement & formation', text: 'Transmettre la Parole, accompagner la croissance spirituelle et encourager chacun à approfondir sa relation avec Dieu.' },
  { icon: 'i-lucide-music-2', title: 'Louange & célébration', text: 'Préparer des temps de louange qui rassemblent l’assemblée et placent la reconnaissance au cœur du culte.' },
  { icon: 'i-lucide-users', title: 'Jeunesse & famille', text: 'Créer des espaces de rencontre, d’écoute et de formation pour les jeunes, les familles et les différentes générations.' },
  { icon: 'i-lucide-hand-heart', title: 'Accueil & accompagnement', text: 'Accueillir chaque personne avec attention, faciliter son intégration et l’orienter dans la vie de la communauté.' },
  { icon: 'i-lucide-heart-handshake', title: 'Entraide & solidarité', text: 'Faire vivre la fraternité par l’écoute, le soutien mutuel et des gestes concrets de solidarité.' },
  { icon: 'i-lucide-megaphone', title: 'Évangélisation & mission', text: 'Partager le message de l’Évangile et encourager l’engagement chrétien au-delà des rassemblements.' }
]
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container-page py-20 sm:py-24">
        <p class="eyebrow text-[var(--ceev-accent-light)]">Leadership & ministères</p>
        <h1 class="mt-5 max-w-4xl text-4xl font-extrabold text-white sm:text-6xl">Servir, conduire et faire grandir la communauté.</h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Une vision portée collectivement, des responsabilités complémentaires et un même désir : voir chacun grandir dans la foi et trouver sa place dans la mission de l’Église.</p>
      </div>
    </section>

    <section class="section-space bg-white">
      <div class="container-page grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <p class="eyebrow">Une vision commune</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Un leadership au service de la destinée de chacun.</h2>
          <p class="mt-5 leading-8 text-[var(--ceev-muted)]">À CEEV Paris, le leadership s’inscrit dans une conviction : l’Église est une famille spirituelle appelée à célébrer Dieu, annoncer l’Évangile, former des disciples et prendre soin des personnes.</p>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">La conduite de la communauté s’exprime à travers l’enseignement biblique, la prière, l’accompagnement pastoral et la mobilisation des talents. Chaque ministère contribue à faire de l’église un lieu d’édification, de communion et de service.</p>
        </div>
        <div class="relative overflow-hidden rounded-[1.75rem] bg-[var(--ceev-primary)] p-8 text-white sm:p-10">
          <div class="absolute -right-12 -top-12 size-48 rounded-full border border-white/15" />
          <div class="absolute -right-4 -top-4 size-32 rounded-full border border-[var(--ceev-accent)]/50" />
          <UIcon name="i-lucide-cross" class="size-10 text-[var(--ceev-accent-light)]" />
          <p class="mt-8 text-2xl font-bold leading-relaxed sm:text-3xl">« Le Dieu d'amour change la tristesse en joie. »</p>
          <p class="mt-5 text-sm leading-6 text-slate-300">Une parole qui inspire l’accueil, l’espérance et l’engagement au quotidien.</p>
        </div>
      </div>
    </section>

    <section class="section-space bg-[var(--ceev-background)]">
      <div class="container-page">
        <div class="max-w-3xl">
          <p class="eyebrow">Les ministères</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Des équipes engagées pour faire vivre la mission.</h2>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">La vie de l’église repose sur la complémentarité des dons et des services. Chaque ministère participe à la construction d’une communauté accueillante, vivante et tournée vers les autres.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <article v-for="ministry in ministries" :key="ministry.title" class="rounded-[var(--radius-card)] border border-[var(--ceev-border)] bg-white p-7">
            <span class="grid size-12 place-items-center rounded-xl bg-[#EAF0F6] text-[var(--ceev-primary)]"><UIcon :name="ministry.icon" class="size-6" /></span>
            <h3 class="mt-5 text-lg font-bold text-[var(--ceev-primary)]">{{ ministry.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-[var(--ceev-muted)]">{{ ministry.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space bg-white">
      <div class="container-page">
        <div class="max-w-3xl">
          <p class="eyebrow">Prédication & édification</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Des enseignements qui encouragent à avancer.</h2>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">Les communications de CEEV Paris ont notamment relayé les interventions du Prophète Sosthène Mabouadi et du Pasteur Cédric Madjeki. Leurs messages abordent l’identité en Christ, la conscience de l’appel et l’accomplissement du mandat divin.</p>
        </div>
        <div class="mt-8 grid gap-5 md:grid-cols-2">
          <article class="rounded-[1.5rem] border border-[var(--ceev-border)] p-7">
            <p class="text-xs font-bold uppercase tracking-[.15em] text-[var(--ceev-secondary)]">Intervenant cité dans les publications</p>
            <h3 class="mt-3 text-xl font-extrabold text-[var(--ceev-primary)]">Prophète Sosthène Mabouadi</h3>
            <p class="mt-3 leading-7 text-[var(--ceev-muted)]">Un ministère de prédication évoqué dans les contenus publics de la communauté, autour de l’accomplissement du mandat et de la destinée en Dieu.</p>
          </article>
          <article class="rounded-[1.5rem] border border-[var(--ceev-border)] p-7">
            <p class="text-xs font-bold uppercase tracking-[.15em] text-[var(--ceev-secondary)]">Intervenant cité dans les publications</p>
            <h3 class="mt-3 text-xl font-extrabold text-[var(--ceev-primary)]">Pasteur Cédric Madjeki</h3>
            <p class="mt-3 leading-7 text-[var(--ceev-muted)]">Un enseignement partagé en vidéo autour de l’identité en Christ et de la conscience de son mandat divin.</p>
          </article>
        </div>
        <p class="mt-6 text-sm leading-6 text-[var(--ceev-muted)]">Retrouvez les prédications et les temps d’édification dans la rubrique Enseignements.</p>
        <UButton to="/enseignements" color="primary" trailing-icon="i-lucide-arrow-right" class="mt-4 rounded-full px-6">Découvrir les enseignements</UButton>
      </div>
    </section>

    <section class="bg-[var(--ceev-navy)] py-16 text-white">
      <div class="container-page flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <div>
          <p class="text-xs font-bold uppercase tracking-[.2em] text-[var(--ceev-accent-light)]">Prendre part à la mission</p>
          <h2 class="mt-3 text-3xl font-extrabold sm:text-4xl">Chaque don, chaque talent et chaque service compte.</h2>
          <p class="mt-3 max-w-2xl leading-7 text-slate-300">Découvrez la vie de la communauté et les différentes façons de vous engager.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <UButton to="/vie-eglise" color="warning" class="rounded-full px-6 font-bold text-[var(--ceev-navy)]">Vie de l’église</UButton>
          <UButton to="/contact" color="neutral" variant="outline" class="rounded-full border-white/30 px-6 text-white">Nous contacter</UButton>
        </div>
      </div>
    </section>
  </div>
</template>
