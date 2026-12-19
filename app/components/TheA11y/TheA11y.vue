<script setup lang="ts">
import ContentSection from '@/components/ContentSection/ContentSection.vue'

const props = defineProps<{
  loaded: boolean
}>()
</script>
<template>
  <ContentSection section-key="accessibility" :loaded="props.loaded" />
</template>
