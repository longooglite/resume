<script setup lang="ts">
import { computed, useId } from 'vue'
import { useResumeData } from '@/composables/useResumeData'
import type { ContentSectionKey } from '@/types'

/**
 * ContentSection
 * Renders any details.json key shaped as ContentBlock[]:
 *   [{ subtitle, copy } | { subtitle, items: string[] }, ...]
 * The first block's subtitle is the section heading (headingLevel, default h2);
 * later subtitles are one level below it. `copy` renders as a paragraph,
 * `items` as a list. The data holds plain strings only, no markup.
 */
const props = withDefaults(
  defineProps<{
    sectionKey: ContentSectionKey
    loaded: boolean
    headingLevel?: 2 | 3 | 4 | 5
  }>(),
  { headingLevel: 2 },
)

const { getContentSection } = useResumeData()
const blocks = computed(() => getContentSection(props.sectionKey))

const headingId = useId()
const headingTag = (index: number) =>
  `h${index === 0 ? props.headingLevel : Math.min(props.headingLevel + 1, 6)}`
</script>
<template>
  <section
    v-if="blocks.length"
    v-show="props.loaded"
    class="content-section"
    :class="`content-section--${props.sectionKey}`"
    :aria-labelledby="headingId"
  >
    <div
      v-for="(block, index) in blocks"
      :key="block.subtitle"
      class="content-section__block"
    >
      <component
        :is="headingTag(index)"
        :id="index === 0 ? headingId : undefined"
        class="content-section__subtitle"
      >
        {{ block.subtitle }}
      </component>
      <p v-if="block.copy" class="content-section__copy">{{ block.copy }}</p>
      <ul v-else-if="block.items" class="content-section__items">
        <li v-for="item in block.items" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>
<style scoped>
.content-section {
  width: 100%;
  max-width: var(--app-max-width);
  margin: 0 auto;
}
.content-section__block + .content-section__block {
  margin-top: 1rem;
}
.content-section__items {
  margin: 0.5rem 0 0;
  padding-left: 1.25rem;
}
.content-section__items li + li {
  margin-top: 0.35rem;
}
</style>
