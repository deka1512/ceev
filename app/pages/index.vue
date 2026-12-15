<script setup lang="ts">
const navigation = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Notre église', href: '#eglise' },
  { label: 'Enseignements', href: '#enseignements' },
  { label: 'Vie de l’église', href: '#vie-eglise' },
  { label: 'Nous visiter', href: '#visiter' }
]

const highlights = [
  {
    icon: 'i-lucide-book-open',
    title: 'La Parole',
    description: 'Découvrir et approfondir les enseignements de la foi.'
  },
  {
    icon: 'i-lucide-users',
    title: 'La communion',
    description: 'Grandir ensemble dans une communauté fraternelle.'
  },
  {
    icon: 'i-lucide-heart-handshake',
    title: 'Le service',
    description: 'Mettre ses dons au service des autres et de la mission.'
  }
]

const contactEmail = 'ceevparis@gmail.com'
const facebookUrl = 'https://www.facebook.com/people/Eglise-CEEV-Paris/100091583380390/'
</script>

<template>
  <div>
    <header class="sticky top-0 z-50 border-b border-[var(--ceev-border)] bg-white/95 backdrop-blur">
      <div class="container-page flex h-20 items-center justify-between gap-6">
        <a href="#accueil" class="flex items-center gap-3" aria-label="CEEV Paris, accueil">
          <span class="grid size-11 place-items-center rounded-xl bg-[var(--ceev-primary)] text-sm font-extrabold tracking-tight text-white">CEEV</span>
          <span class="leading-tight">
            <span class="block text-sm font-extrabold tracking-[.12em] text-[var(--ceev-primary)]">CEEV PARIS</span>
            <span class="block text-[11px] font-medium text-[var(--ceev-muted)]">Foi · Communion · Mission</span>
          </span>
        </a>

        <nav class="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          <a v-for="item in navigation" :key="item.href" :href="item.href" class="text-sm font-semibold text-slate-600 transition hover:text-[var(--ceev-primary)]">{{ item.label }}</a>
        </nav>

        <div class="hidden sm:block">
          <UButton href="#visiter" color="primary" trailing-icon="i-lucide-arrow-up-right" class="rounded-full px-5 font-semibold">
            Nous rencontrer
          </UButton>
        </div>
        <a class="text-sm font-semibold text-[var(--ceev-primary)] sm:hidden" href="#visiter">Nous visiter</a>
      </div>
    </header>

    <main>
      <section id="accueil" class="relative isolate overflow-hidden bg-[var(--ceev-navy)] text-white">
        <div class="absolute inset-0 -z-10 opacity-25" aria-hidden="true">
          <div class="absolute -right-24 -top-40 size-[34rem] rounded-full border-[1px] border-white/30" />
          <div class="absolute -right-8 -top-24 size-[22rem] rounded-full border-[1px] border-[var(--ceev-accent)]/70" />
          <div class="absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-[var(--ceev-secondary)]/50 blur-3xl" />
        </div>
        <div class="container-page grid min-h-[660px] items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <div class="max-w-2xl">
            <p class="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-[var(--ceev-accent-light)]">
              <span class="h-px w-9 bg-[var(--ceev-accent)]" />
              Bienvenue à CEEV Paris
            </p>
            <h1 class="text-balance text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
              Grandir dans la foi.<br>
              <span class="text-[var(--ceev-accent-light)]">Avancer ensemble.</span>
            </h1>
            <p class="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Un espace pour découvrir la foi, approfondir la Parole et vivre la communion au sein d’une communauté accueillante.
            </p>
            <div class="mt-10 flex flex-wrap gap-4">
              <UButton href="#visiter" size="xl" color="warning" trailing-icon="i-lucide-arrow-right" class="rounded-full px-7 font-bold text-[var(--ceev-navy)]">
                Préparer ma visite
              </UButton>
              <UButton :href="facebookUrl" target="_blank" rel="noopener noreferrer" size="xl" color="neutral" variant="outline" trailing-icon="i-lucide-external-link" class="rounded-full border-white/30 px-7 text-white hover:bg-white/10">
                Suivre nos actualités
              </UButton>
            </div>
            <p class="mt-10 text-sm text-slate-400">Une église · Une famille · Une foi vivante</p>
          </div>

          <div class="relative mx-auto w-full max-w-xl">
            <div class="aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#234D78] via-[#142D4E] to-[#0C2038] shadow-2xl">
              <div class="flex h-full flex-col justify-between p-8 sm:p-10">
                <div class="flex items-center justify-between">
                  <span class="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white">CEEV PARIS</span>
                  <UIcon name="i-lucide-sparkles" class="size-6 text-[var(--ceev-accent-light)]" />
                </div>
                <div>
                  <p class="text-sm font-semibold uppercase tracking-[.2em] text-[var(--ceev-accent-light)]">Foi · Espérance · Amour</p>
                  <p class="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">Ensemble,<br>faisons grandir<br>la foi.</p>
                  <div class="mt-8 h-1 w-20 rounded-full bg-[var(--ceev-accent)]" />
                  <p class="mt-5 max-w-xs text-sm leading-6 text-slate-300">La photographie officielle de la communauté prendra place dans cet espace.</p>
                </div>
              </div>
            </div>
            <div class="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-white p-5 text-[var(--ceev-primary)] shadow-xl sm:block">
              <UIcon name="i-lucide-heart-handshake" class="size-7 text-[var(--ceev-secondary)]" />
              <p class="mt-2 text-sm font-bold">Bienvenue chez vous</p>
              <p class="text-xs text-slate-500">Une communauté accueillante</p>
            </div>
          </div>
        </div>
      </section>

      <section id="eglise" class="section-space bg-white">
        <div class="container-page">
          <div class="mx-auto max-w-3xl text-center">
            <p class="eyebrow">Qui sommes-nous ?</p>
            <h2 class="mt-4 text-balance text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-5xl">Une communauté centrée sur l’essentiel.</h2>
            <p class="mt-6 text-lg leading-8 text-[var(--ceev-muted)]">
              CEEV Paris souhaite être un lieu de foi, de croissance spirituelle, de fraternité et de service. Cette présentation sera complétée avec l’histoire, la vision et la mission officiellement communiquées par l’église.
            </p>
          </div>

          <div class="mt-16 grid gap-6 md:grid-cols-3">
            <article v-for="item in highlights" :key="item.title" class="rounded-[var(--radius-card)] border border-[var(--ceev-border)] bg-[var(--ceev-background)] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <span class="grid size-14 place-items-center rounded-2xl bg-[#EAF0F6] text-[var(--ceev-primary)]">
                <UIcon :name="item.icon" class="size-7" />
              </span>
              <h3 class="mt-6 text-xl font-bold text-[var(--ceev-primary)]">{{ item.title }}</h3>
              <p class="mt-3 leading-7 text-[var(--ceev-muted)]">{{ item.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="enseignements" class="section-space bg-[var(--ceev-background)]">
        <div class="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p class="eyebrow">Grandir et apprendre</p>
            <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">La Parole au cœur de notre cheminement.</h2>
            <p class="mt-6 leading-8 text-[var(--ceev-muted)]">
              Retrouvez les enseignements et les ressources partagés par CEEV Paris. Les contenus seront intégrés à partir des publications et médias officiels de l’église.
            </p>
            <UButton :href="facebookUrl" target="_blank" rel="noopener noreferrer" color="primary" trailing-icon="i-lucide-arrow-up-right" class="mt-8 rounded-full px-6">
              Découvrir les publications
            </UButton>
          </div>
          <div class="rounded-[1.75rem] bg-[var(--ceev-primary)] p-8 text-white sm:p-12">
            <UIcon name="i-lucide-book-open" class="size-10 text-[var(--ceev-accent-light)]" />
            <blockquote class="mt-7 text-2xl font-semibold leading-relaxed sm:text-3xl">
              « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. »
            </blockquote>
            <p class="mt-5 text-sm font-semibold text-[var(--ceev-accent-light)]">Psaume 119:105</p>
          </div>
        </div>
      </section>

      <section id="vie-eglise" class="section-space bg-white">
        <div class="container-page">
          <div class="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div class="max-w-2xl">
              <p class="eyebrow">La vie de la communauté</p>
              <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Des moments à vivre ensemble.</h2>
              <p class="mt-4 leading-7 text-[var(--ceev-muted)]">Célébrations, rencontres et temps de partage : les rendez-vous seront publiés ici après confirmation par l’équipe de CEEV Paris.</p>
            </div>
            <UButton :href="facebookUrl" target="_blank" rel="noopener noreferrer" color="primary" variant="outline" trailing-icon="i-lucide-external-link" class="w-fit rounded-full">
              Voir Facebook
            </UButton>
          </div>
          <div class="mt-12 grid gap-6 md:grid-cols-2">
            <article class="overflow-hidden rounded-[var(--radius-card)] border border-[var(--ceev-border)]">
              <div class="grid aspect-[16/8] place-items-center bg-gradient-to-br from-[#234D78] to-[#0C2038] text-white">
                <UIcon name="i-lucide-users" class="size-14 text-[var(--ceev-accent-light)]" />
              </div>
              <div class="p-7">
                <p class="text-xs font-bold uppercase tracking-[.16em] text-[var(--ceev-secondary)]">Communion</p>
                <h3 class="mt-2 text-xl font-bold text-[var(--ceev-primary)]">La force de la fraternité</h3>
                <p class="mt-3 leading-7 text-[var(--ceev-muted)]">Un espace pour partager les nouvelles et les temps forts de la communauté.</p>
              </div>
            </article>
            <article class="overflow-hidden rounded-[var(--radius-card)] border border-[var(--ceev-border)]">
              <div class="grid aspect-[16/8] place-items-center bg-gradient-to-br from-[#D8A84E] to-[#F1C978] text-[var(--ceev-navy)]">
                <UIcon name="i-lucide-calendar-heart" class="size-14" />
              </div>
              <div class="p-7">
                <p class="text-xs font-bold uppercase tracking-[.16em] text-[var(--ceev-secondary)]">Événements</p>
                <h3 class="mt-2 text-xl font-bold text-[var(--ceev-primary)]">Les prochains rendez-vous</h3>
                <p class="mt-3 leading-7 text-[var(--ceev-muted)]">Le calendrier sera mis à jour dès réception des dates et informations confirmées.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="visiter" class="section-space bg-[var(--ceev-navy)] text-white">
        <div class="container-page grid gap-12 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p class="text-xs font-bold uppercase tracking-[.2em] text-[var(--ceev-accent-light)]">Nous rencontrer</p>
            <h2 class="mt-4 max-w-xl text-3xl font-extrabold tracking-tight sm:text-5xl">Vous êtes les bienvenus à CEEV Paris.</h2>
            <p class="mt-6 max-w-xl leading-8 text-slate-300">Une question, une demande de prière ou l’envie de nous rendre visite ? Prenez contact avec la communauté.</p>
            <div class="mt-9 flex flex-wrap gap-4">
              <UButton :href="'mailto:' + contactEmail" color="warning" trailing-icon="i-lucide-mail" class="rounded-full px-6 font-bold text-[var(--ceev-navy)]">
                Nous écrire
              </UButton>
              <UButton :href="facebookUrl" target="_blank" rel="noopener noreferrer" color="neutral" variant="outline" trailing-icon="i-lucide-facebook" class="rounded-full border-white/30 px-6 text-white hover:bg-white/10">
                Facebook
              </UButton>
            </div>
          </div>
          <div class="rounded-[var(--radius-card)] border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div class="flex gap-4">
              <UIcon name="i-lucide-map-pin" class="mt-1 size-6 shrink-0 text-[var(--ceev-accent-light)]" />
              <div>
                <h3 class="font-bold">Adresse</h3>
                <p class="mt-2 leading-7 text-slate-300">60 Avenue du Capitaine Glarner<br>93400 Saint-Ouen-sur-Seine, France</p>
                <p class="mt-2 text-xs text-slate-400">Adresse à confirmer avant publication.</p>
              </div>
            </div>
            <div class="my-7 h-px bg-white/10" />
            <div class="flex gap-4">
              <UIcon name="i-lucide-clock" class="mt-1 size-6 shrink-0 text-[var(--ceev-accent-light)]" />
              <div>
                <h3 class="font-bold">Horaires des rencontres</h3>
                <p class="mt-2 leading-7 text-slate-300">Veuillez nous contacter pour confirmer les horaires et les prochains rendez-vous.</p>
              </div>
            </div>
            <div class="my-7 h-px bg-white/10" />
            <div class="flex gap-4">
              <UIcon name="i-lucide-mail" class="mt-1 size-6 shrink-0 text-[var(--ceev-accent-light)]" />
              <div>
                <h3 class="font-bold">E-mail</h3>
                <a class="mt-2 inline-block text-slate-300 underline decoration-[var(--ceev-accent)] underline-offset-4 hover:text-white" :href="'mailto:' + contactEmail">{{ contactEmail }}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="bg-[#08182B] py-8 text-white">
      <div class="container-page flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="font-extrabold tracking-[.12em]">CEEV PARIS</p>
          <p class="mt-1 text-xs text-slate-400">Foi · Communion · Mission</p>
        </div>
        <p class="text-xs text-slate-400">© {{ new Date().getFullYear() }} CEEV Paris. Tous droits réservés.</p>
        <a href="https://bydeka.net" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-slate-400 transition hover:text-[var(--ceev-accent-light)]">Conçu par Bydeka</a>
      </div>
    </footer>
  </div>
</template>
