<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TheHeader from '@/components/TheHeader/TheHeader.vue'
import TheHero from '@/components/TheHero/TheHero.vue'
import TheA11y from '@/components/TheA11y/TheA11y.vue'
import TheExperience from '@/components/TheExperience/TheExperience.vue'
import TheTechnologies from '@/components/TheTechnologies/TheTechnologies.vue'

const loaded = ref(false)
onMounted(() => {
  loaded.value = true
})
</script>
<template>
  <TheHeader :loaded="loaded" />
  <main id="main-content">
    <TheHero :loaded="loaded" />
    <TheExperience :loaded="loaded" />
    <TheTechnologies :loaded="loaded" />
    <TheA11y :loaded="loaded" />
  </main>
</template>
