<script setup lang="ts">
const route = useRoute()
const open = ref(false)
const links = [
  { label: 'Accueil', to: '/' },
  { label: 'Notre église', to: '/eglise' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Enseignements', to: '/enseignements' },
  { label: 'Vie de l’église', to: '/vie-eglise' },
  { label: 'Dîmes & offrandes', to: '/dimes-et-offrandes' },
  { label: 'Nous visiter', to: '/contact' }
]
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-[var(--ceev-border)] bg-white/95 backdrop-blur">
    <div class="container-page flex min-h-20 items-center justify-between gap-5">
      <NuxtLink to="/" class="flex shrink-0 items-center gap-3" aria-label="CEEV Paris, accueil" @click="open = false">
        <span class="grid size-11 place-items-center rounded-xl bg-[var(--ceev-primary)] text-sm font-extrabold tracking-tight text-white">CEEV</span>
        <span class="leading-tight">
          <span class="block text-sm font-extrabold tracking-[.12em] text-[var(--ceev-primary)]">CEEV PARIS</span>
          <span class="block text-[11px] font-medium text-[var(--ceev-muted)]">Foi · Communion · Mission</span>
        </span>
      </NuxtLink>

      <nav class="hidden items-center gap-5 xl:flex" aria-label="Navigation principale">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to"
          class="whitespace-nowrap text-sm font-semibold transition hover:text-[var(--ceev-secondary)]"
          :class="route.path === link.to ? 'text-[var(--ceev-primary)]' : 'text-slate-600'">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="hidden xl:block">
        <UButton to="/contact" color="primary" trailing-icon="i-lucide-arrow-up-right" class="rounded-full px-5 font-semibold">Nous rencontrer</UButton>
      </div>

      <UButton class="xl:hidden" color="neutral" variant="ghost" :icon="open ? 'i-lucide-x' : 'i-lucide-menu'" :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'" @click="open = !open" />
    </div>

    <nav v-if="open" class="border-t border-[var(--ceev-border)] bg-white px-4 py-4 xl:hidden" aria-label="Navigation mobile">
      <div class="container-page grid gap-1">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to"
          class="rounded-xl px-4 py-3 text-sm font-semibold"
          :class="route.path === link.to ? 'bg-[#EAF0F6] text-[var(--ceev-primary)]' : 'text-slate-600'"
          @click="open = false">
          {{ link.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
