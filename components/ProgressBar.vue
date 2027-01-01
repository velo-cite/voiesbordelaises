<template>
  <div class="max-w-2xl mx-auto bg-gray-200 rounded-full flex overflow-hidden my-8">
    <div
      class="bg-lvv-blue-600 text-xs font-medium text-white text-center p-1 leading-none"
      :style="`width: ${stats.done.percent}%`"
    >
      {{ displayPercent(stats.done.percent) }}
    </div>
    <div
      v-if="stats.wip.distance"
      class="bg-lvv-blue-400 text-white text-center"
      :style="`width: ${stats.wip.percent}%; background: repeating-linear-gradient(to right, #152B68, #152B68 1px, transparent 1px, transparent 3px)`"
    />
    <div
      v-if="stats.etude.distance"
      class="bg-lvv-blue-400 text-white text-center"
      :style="`width: ${stats.etude.percent}%; background: repeating-linear-gradient(-45deg, #152b68 0%, #152b68 1%, #ffffff 1%, #ffffff 3%)`"
    />
    <div
      v-if="stats.postponed && stats.postponed.distance"
      class="bg-lvv-pink text-xs font-medium text-white text-center p-1 leading-none ml-auto"
      :style="`width: ${stats.postponed.percent}%`"
    >
      <span v-if="stats.postponed.percent > 5">{{ displayPercent(stats.postponed.percent) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';

const { getStats, displayPercent } = useStats();

const { voies } = defineProps<{
  voies: Collections['voiesCyclablesGeojson'][];
}>();

const stats = getStats(voies);
</script>
