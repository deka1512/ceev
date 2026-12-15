<script setup lang="ts">
const facebookUrl = 'https://www.facebook.com/p/Eglise-CEEV-Paris-100091583380390/'
</script>

<template>
  <footer class="bg-[#08182B] py-10 text-white">
    <div class="container-page grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
      <div>
        <p class="font-extrabold tracking-[.12em]">CEEV PARIS</p>
        <p class="mt-3 max-w-xs text-sm leading-6 text-slate-400">Une église où le Dieu d'amour change la tristesse en joie.</p>
      </div>
      <div>
        <p class="text-sm font-bold">Explorer</p>
        <div class="mt-3 grid gap-2 text-sm text-slate-400">
          <NuxtLink to="/eglise" class="hover:text-white">Notre église</NuxtLink>
          <NuxtLink to="/leadership" class="hover:text-white">Leadership & intervenants</NuxtLink>
          <NuxtLink to="/enseignements" class="hover:text-white">Enseignements</NuxtLink>
          <NuxtLink to="/vie-eglise" class="hover:text-white">Vie de l'église</NuxtLink>
          <NuxtLink to="/dimes-et-offrandes" class="hover:text-white">Dîmes & offrandes</NuxtLink>
        </div>
      </div>
      <div>
        <p class="text-sm font-bold">Restons connectés</p>
        <a href="mailto:ceevparis@gmail.com" class="mt-3 block text-sm text-slate-400 hover:text-white">ceevparis@gmail.com</a>
        <a :href="facebookUrl" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><UIcon name="i-lucide-facebook" /> Facebook officiel</a>
        <NuxtLink to="/contact" class="mt-3 block text-sm font-semibold text-[var(--ceev-accent-light)]">Préparer une visite →</NuxtLink>
      </div>
    </div>
    <div class="container-page mt-9 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <p>© {{ new Date().getFullYear() }} CEEV Paris. Tous droits réservés.</p>
      <a href="https://bydeka.net" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--ceev-accent-light)]">Conçu par Bydeka</a>
    </div>
  </footer>
</template>
