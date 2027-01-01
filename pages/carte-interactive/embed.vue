<template>
  <ClientOnly>
    <Map :features="features" class="h-full w-full" />
  </ClientOnly>
</template>

<script setup lang="ts">
import type { Collections } from '@nuxt/content';
import { useVoiesCyclablesGeojson } from '~/composables/useVoiesCyclables';
import { MAP_PRECONNECT_LINKS } from '~/helpers/map-utils';

const { getRevName } = useConfig();

// https://github.com/nuxt/framework/issues/3587
definePageMeta({
  pageTransition: false,
  layout: 'embed',
});

const { geojsons } = await useVoiesCyclablesGeojson();

const features: Ref<Collections['voiesCyclablesGeojson']['features']> = computed(() => {
  if (!geojsons.value) return [];
  return geojsons.value.flatMap((geojson) => geojson.features);
});

const description = 'Découvrez le plan officiel du ReVE Bordelais, le futur réseau vélo bordelais de 275km.';
const COVER_IMAGE_URL =
  'https://velo-cite.org/wp-content/uploads/2023/10/cropped-VELO-CITE-2023_couleur-horizontal-1.png';
useHead({
  title: `Carte à jour des ${getRevName()}`,
  link: MAP_PRECONNECT_LINKS,
  meta: [
    // description
    { key: 'description', name: 'description', content: description },
    { key: 'og:description', property: 'og:description', content: description },
    { key: 'twitter:description', name: 'twitter:description', content: description },
    // cover image
    { key: 'og:image', property: 'og:image', content: COVER_IMAGE_URL },
    { key: 'twitter:image', name: 'twitter:image', content: COVER_IMAGE_URL },
  ],
});
</script>
