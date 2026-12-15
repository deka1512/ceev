<script setup lang="ts">
const props = withDefaults(defineProps<{
  src: string
  alt: string
  ratio?: '4/3' | '16/9' | '3/2' | '1/1' | '4/5'
  position?: string
}>(), {
  ratio: '4/3',
  position: 'center'
})

const hasError = ref(false)
watch(() => props.src, () => {
  hasError.value = false
})
</script>

<template>
  <figure
    class="relative isolate overflow-hidden rounded-[1.25rem] bg-[var(--ceev-primary)]"
    :style="{ aspectRatio: ratio }"
  >
    <img
      v-if="!hasError"
      :src="src"
      :alt="alt"
      :style="{ objectPosition: position }"
      class="absolute inset-0 size-full object-cover"
      loading="lazy"
      decoding="async"
      @error="hasError = true"
    >
    <div
      v-else
      role="img"
      :aria-label="alt"
      class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#234D78] via-[#142D4E] to-[#0C2038] p-6 text-center text-white"
    >
      <UIcon name="i-lucide-image" class="size-9 text-[var(--ceev-accent-light)]" />
      <span class="text-sm font-semibold">Photographie à ajouter</span>
    </div>
  </figure>
</template>
