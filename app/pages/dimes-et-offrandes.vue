<script setup lang="ts">
useSeoMeta({
  title: 'Dîmes et offrandes — CEEV Paris',
  description: 'Comprendre la place de la générosité et découvrir comment soutenir la vie et les actions de CEEV Paris.'
})

const givingPrinciples = [
  { icon: 'i-lucide-heart-handshake', title: 'Un geste libre', text: 'La participation financière est volontaire. Chacun donne selon ses convictions et ses possibilités, sans pression ni comparaison.' },
  { icon: 'i-lucide-scale', title: 'Selon ses moyens', text: 'Il n’y a pas de montant minimum imposé sur cette page. Une contribution modeste et sincère mérite le même respect.' },
  { icon: 'i-lucide-eye', title: 'Avec transparence', text: 'Les modalités officielles, la destination des fonds et les éventuels justificatifs doivent être communiqués clairement par l’église.' }
]
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container-page py-20 sm:py-24">
        <p class="eyebrow text-[var(--ceev-accent-light)]">Générosité & engagement</p>
        <h1 class="mt-5 max-w-4xl text-4xl font-extrabold text-white sm:text-6xl">Dîmes et offrandes : donner avec foi, liberté et responsabilité.</h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-300">La générosité contribue à la vie de la communauté et au service de l’Évangile. Elle doit rester un acte personnel, libre et éclairé.</p>
      </div>
    </section>

    <section class="section-space bg-white">
      <div class="container-page grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <p class="eyebrow">Le sens du don</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Donner par reconnaissance, pas par contrainte.</h2>
          <p class="mt-5 leading-8 text-[var(--ceev-muted)]">Dans la foi chrétienne, la dîme et l’offrande sont des expressions de reconnaissance envers Dieu et de participation à la mission de l’Église. Elles ne sont ni le prix d’une bénédiction, ni une condition pour être accueilli, accompagné ou participer à la vie de la communauté.</p>
          <blockquote class="mt-7 rounded-2xl border-l-4 border-[var(--ceev-accent)] bg-[var(--ceev-background)] p-6">
            <p class="text-lg font-semibold leading-8 text-[var(--ceev-primary)]">« Que chacun donne comme il l’a résolu en son cœur, sans tristesse ni contrainte. »</p>
            <cite class="mt-3 block text-sm font-bold not-italic text-[var(--ceev-secondary)]">2 Corinthiens 9:7</cite>
          </blockquote>
        </div>
        <div class="rounded-[1.75rem] bg-[var(--ceev-primary)] p-8 text-white sm:p-10">
          <UIcon name="i-lucide-hand-heart" class="size-10 text-[var(--ceev-accent-light)]" />
          <h2 class="mt-5 text-2xl font-extrabold">Une participation à la vie de l’église</h2>
          <p class="mt-4 leading-7 text-slate-300">Les contributions peuvent soutenir, selon les décisions et les besoins communiqués par les responsables, les activités de la communauté, l’accueil, l’organisation des rencontres, l’entraide et les actions missionnaires.</p>
          <p class="mt-5 text-sm leading-6 text-slate-400">Pour connaître les besoins prioritaires et l’affectation des contributions, adressez-vous directement à l’équipe de CEEV Paris.</p>
        </div>
      </div>
    </section>

    <section class="section-space bg-[var(--ceev-background)]">
      <div class="container-page">
        <div class="max-w-3xl">
          <p class="eyebrow">Nos repères</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Une générosité libre et responsable.</h2>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">La démarche doit être simple, digne et adaptée à la situation de chacun.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-3">
          <article v-for="item in givingPrinciples" :key="item.title" class="rounded-[var(--radius-card)] border border-[var(--ceev-border)] bg-white p-7">
            <span class="grid size-12 place-items-center rounded-xl bg-[#EAF0F6] text-[var(--ceev-primary)]"><UIcon :name="item.icon" class="size-6" /></span>
            <h3 class="mt-5 text-lg font-bold text-[var(--ceev-primary)]">{{ item.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-[var(--ceev-muted)]">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section-space bg-white">
      <div class="container-page grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p class="eyebrow">Contexte pratique</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Des moyens adaptés à chacun.</h2>
          <p class="mt-5 leading-8 text-[var(--ceev-muted)]">Notre communauté peut réunir des personnes vivant en France, à Kinshasa et dans d’autres villes. Les possibilités de contribution ne sont pas toujours les mêmes selon le pays, la devise et les frais de transfert.</p>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">Avant tout envoi depuis la RDC, vérifiez directement auprès de l’église le canal autorisé, la devise acceptée et les éventuels frais. Ne transférez jamais d’argent vers un numéro mobile money ou un compte communiqué par une personne dont la qualité n’a pas été confirmée.</p>
        </div>
        <div class="rounded-[1.75rem] border border-[var(--ceev-border)] bg-[var(--ceev-background)] p-8 sm:p-10">
          <div class="flex gap-4">
            <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F8F0DF] text-[#94691D]"><UIcon name="i-lucide-smartphone" class="size-6" /></span>
            <div>
              <h3 class="font-bold text-[var(--ceev-primary)]">Depuis Kinshasa et la RDC</h3>
              <p class="mt-2 text-sm leading-7 text-[var(--ceev-muted)]">Les services de mobile money (M-Pesa, Airtel Money, Orange Money ou autres) peuvent être familiers localement, mais aucun numéro de réception n’est publié ici tant que les coordonnées officielles de CEEV Paris ne sont pas confirmées.</p>
            </div>
          </div>
          <div class="my-7 h-px bg-[var(--ceev-border)]" />
          <div class="flex gap-4">
            <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#EAF0F6] text-[var(--ceev-primary)]"><UIcon name="i-lucide-globe" class="size-6" /></span>
            <div>
              <h3 class="font-bold text-[var(--ceev-primary)]">Depuis la France ou la diaspora</h3>
              <p class="mt-2 text-sm leading-7 text-[var(--ceev-muted)]">Demandez à l’équipe les moyens de contribution effectivement mis en place, la devise à utiliser (EUR, USD ou autre) et les informations nécessaires pour recevoir une confirmation.</p>
            </div>
          </div>
          <div class="my-7 h-px bg-[var(--ceev-border)]" />
          <div class="flex gap-4">
            <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#EAF0F6] text-[var(--ceev-primary)]"><UIcon name="i-lucide-receipt" class="size-6" /></span>
            <div>
              <h3 class="font-bold text-[var(--ceev-primary)]">Confirmation du don</h3>
              <p class="mt-2 text-sm leading-7 text-[var(--ceev-muted)]">Conservez votre preuve de paiement et demandez un accusé de réception à l’église. Les éventuelles attestations dépendent du cadre légal et du statut de l’organisme collecteur.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-[var(--ceev-navy)] py-16 text-white">
      <div class="container-page flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <div>
          <p class="text-xs font-bold uppercase tracking-[.2em] text-[var(--ceev-accent-light)]">Une question sur votre contribution ?</p>
          <h2 class="mt-3 text-3xl font-extrabold sm:text-4xl">Contactez directement CEEV Paris.</h2>
          <p class="mt-3 max-w-2xl leading-7 text-slate-300">L’équipe pourra vous communiquer les coordonnées vérifiées et répondre à vos questions en toute transparence.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <UButton to="mailto:ceevparis@gmail.com?subject=Informations%20sur%20les%20d%C3%AEmes%20et%20offrandes" color="warning" trailing-icon="i-lucide-mail" class="rounded-full px-6 font-bold text-[var(--ceev-navy)]">Écrire à l’église</UButton>
          <UButton to="/contact" color="neutral" variant="outline" class="rounded-full border-white/30 px-6 text-white">Nous contacter</UButton>
        </div>
      </div>
    </section>
  </div>
</template>
