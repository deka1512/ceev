<script setup lang="ts">
useSeoMeta({
  title: 'Dîmes et offrandes — CEEV Paris',
  description: 'Participez à la vie de CEEV Paris par un don libre, dans un cadre clair et adapté aux moyens de contribution en France.'
})

const waysToGive = [
  { icon: 'i-lucide-banknote', title: 'Lors des célébrations', text: 'Vous pouvez remettre votre contribution pendant les temps de culte, selon les modalités d’accueil communiquées par l’équipe de l’église.' },
  { icon: 'i-lucide-landmark', title: 'Par virement bancaire', text: 'Demandez le RIB officiel de l’organisme collecteur directement à CEEV Paris. Vérifiez le nom du bénéficiaire avant de valider votre virement.' },
  { icon: 'i-lucide-mail', title: 'Par chèque', text: 'Si ce moyen est accepté par l’église, établissez votre chèque à l’ordre exact communiqué par le responsable habilité. Ne l’adressez pas à un particulier.' }
]
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container-page py-20 sm:py-24">
        <p class="eyebrow text-[var(--ceev-accent-light)]">Dîmes & offrandes</p>
        <h1 class="mt-5 max-w-4xl text-4xl font-extrabold text-white sm:text-6xl">Votre générosité fait vivre la mission.</h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-300">À CEEV Paris, les dons et les offrandes sont une démarche de foi et de reconnaissance, librement consentie et adaptée aux possibilités de chacun.</p>
      </div>
    </section>

    <section class="section-space bg-white">
      <div class="container-page grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <p class="eyebrow">Donner avec le cœur</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Un engagement libre, dans la joie et la confiance.</h2>
          <p class="mt-5 leading-8 text-[var(--ceev-muted)]">La dîme et l’offrande expriment la reconnaissance envers Dieu et le désir de prendre part à la vie de l’Église. Chacun reste libre de sa participation et donne selon ses convictions et ses moyens. Aucun montant ne conditionne l’accueil, la prière, l’accompagnement pastoral ou la participation aux cultes.</p>
          <blockquote class="mt-7 rounded-2xl border-l-4 border-[var(--ceev-accent)] bg-[var(--ceev-background)] p-6">
            <p class="text-lg font-semibold leading-8 text-[var(--ceev-primary)]">« Que chacun donne comme il l’a résolu en son cœur, sans tristesse ni contrainte. »</p>
            <cite class="mt-3 block text-sm font-bold not-italic text-[var(--ceev-secondary)]">2 Corinthiens 9:7</cite>
          </blockquote>
        </div>
        <div class="rounded-[1.75rem] bg-[var(--ceev-primary)] p-8 text-white sm:p-10">
          <UIcon name="i-lucide-heart-handshake" class="size-10 text-[var(--ceev-accent-light)]" />
          <h2 class="mt-5 text-2xl font-extrabold">Soutenir la vie de la communauté</h2>
          <p class="mt-4 leading-7 text-slate-300">Les contributions participent aux frais liés à la vie de l’église : organisation des cultes et rencontres, accueil, accompagnement, actions de solidarité et diffusion du message de l’Évangile.</p>
          <p class="mt-5 text-sm leading-6 text-slate-400">La gestion des fonds relève des responsables habilités de l’association ou de l’organisme qui reçoit les dons.</p>
        </div>
      </div>
    </section>

    <section class="section-space bg-[var(--ceev-background)]">
      <div class="container-page">
        <div class="max-w-3xl">
          <p class="eyebrow">Comment contribuer en France ?</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Des moyens simples et sécurisés.</h2>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">Les contributions sont effectuées en euros. Pour toute opération, assurez-vous que le bénéficiaire et les coordonnées de paiement correspondent bien aux informations officielles de CEEV Paris.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-3">
          <article v-for="way in waysToGive" :key="way.title" class="rounded-[var(--radius-card)] border border-[var(--ceev-border)] bg-white p-7">
            <span class="grid size-12 place-items-center rounded-xl bg-[#EAF0F6] text-[var(--ceev-primary)]"><UIcon :name="way.icon" class="size-6" /></span>
            <h3 class="mt-5 text-lg font-bold text-[var(--ceev-primary)]">{{ way.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-[var(--ceev-muted)]">{{ way.text }}</p>
          </article>
        </div>
        <div class="mt-6 rounded-[1.5rem] border border-[var(--ceev-border)] bg-white p-7 sm:p-8">
          <div class="flex gap-4">
            <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F8F0DF] text-[#94691D]"><UIcon name="i-lucide-credit-card" class="size-6" /></span>
            <div>
              <h3 class="font-bold text-[var(--ceev-primary)]">Don en ligne par carte bancaire</h3>
              <p class="mt-2 text-sm leading-7 text-[var(--ceev-muted)]">Un paiement par carte pourra être proposé si CEEV Paris dispose d’une plateforme de collecte officielle et sécurisée. En attendant, contactez l’église pour connaître les moyens effectivement disponibles. Aucun formulaire de paiement non vérifié n’est proposé sur ce site.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-space bg-white">
      <div class="container-page grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p class="eyebrow">Reçus & fiscalité</p>
          <h2 class="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ceev-primary)] sm:text-4xl">Une information claire sur vos dons.</h2>
          <p class="mt-5 leading-8 text-[var(--ceev-muted)]">En France, un don à un organisme d’intérêt général ou à une association cultuelle peut, sous certaines conditions, ouvrir droit à une réduction d’impôt. Cela dépend notamment du statut de l’organisme bénéficiaire et du respect des critères prévus par la loi.</p>
          <p class="mt-4 leading-8 text-[var(--ceev-muted)]">Un reçu fiscal ne peut être délivré que si l’organisme qui reçoit le don y est légalement habilité. Ne considérez donc pas votre versement comme automatiquement déductible : renseignez-vous auprès de CEEV Paris avant de compter sur un avantage fiscal.</p>
        </div>
        <div class="rounded-[1.75rem] border border-[var(--ceev-border)] bg-[var(--ceev-background)] p-8 sm:p-10">
          <h3 class="text-xl font-extrabold text-[var(--ceev-primary)]">Quelques bons réflexes</h3>
          <ul class="mt-6 space-y-4 text-sm leading-7 text-[var(--ceev-muted)]">
            <li class="flex gap-3"><UIcon name="i-lucide-check-circle-2" class="mt-1 size-5 shrink-0 text-[var(--ceev-secondary)]" />Vérifier le nom du bénéficiaire et les coordonnées officielles avant tout versement.</li>
            <li class="flex gap-3"><UIcon name="i-lucide-check-circle-2" class="mt-1 size-5 shrink-0 text-[var(--ceev-secondary)]" />Conserver la preuve de virement, le reçu ou tout justificatif remis lors du don.</li>
            <li class="flex gap-3"><UIcon name="i-lucide-check-circle-2" class="mt-1 size-5 shrink-0 text-[var(--ceev-secondary)]" />Demander un reçu fiscal uniquement si l’organisme est habilité à le délivrer.</li>
            <li class="flex gap-3"><UIcon name="i-lucide-check-circle-2" class="mt-1 size-5 shrink-0 text-[var(--ceev-secondary)]" />Ne jamais effectuer un paiement sur un RIB ou un lien transmis par un contact non vérifié.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="bg-[var(--ceev-navy)] py-16 text-white">
      <div class="container-page flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <div>
          <p class="text-xs font-bold uppercase tracking-[.2em] text-[var(--ceev-accent-light)]">Besoin des coordonnées officielles ?</p>
          <h2 class="mt-3 text-3xl font-extrabold sm:text-4xl">L’équipe de CEEV Paris vous renseigne.</h2>
          <p class="mt-3 max-w-2xl leading-7 text-slate-300">Écrivez-nous pour connaître les modalités de contribution en vigueur, le bénéficiaire exact et les justificatifs disponibles.</p>
        </div>
        <UButton to="mailto:ceevparis@gmail.com?subject=Informations%20sur%20les%20d%C3%AEmes%20et%20offrandes" color="warning" trailing-icon="i-lucide-mail" class="rounded-full px-6 font-bold text-[var(--ceev-navy)]">Contacter l’église</UButton>
      </div>
    </section>
  </div>
</template>
