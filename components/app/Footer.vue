<template>
  <footer class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 lg:max-w-7xl bg-white border-t border-gray-200">
    <div class="max-w-7xl mx-auto pt-6 pb-12 px-4 overflow-hidden sm:px-6 lg:px-8">
      <nav class="-mx-5 -my-2 flex flex-wrap justify-center" aria-label="Footer">
        <div v-for="item in links" :key="item.name" class="px-5 py-2" :class="{ 'hidden md:block': item.desktopOnly }">
          <NuxtLink :to="item.path" class="text-base text-gray-500 hover:text-gray-900">
            {{ item.name }}
          </NuxtLink>
        </div>
      </nav>
      <div class="mt-6 pt-4 md:flex md:items-center md:justify-between">
        <div class="flex justify-center space-x-6 md:order-2">
          <a
            v-for="item in socials"
            :key="item.name"
            :href="item.href"
            target="_blank"
            class="text-gray-500 hover:text-gray-500"
          >
            <span class="sr-only">{{ item.name }}</span>
            <Icon :name="item.icon" class="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </a>
        </div>
        <div class="mt-8 md:mt-0 md:order-1 sm:hidden md:block text-center">
          <a :href="getAssoLink()" class="text-center text-base text-gray-500">
            {{ getAssoName() }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { getAssoName, getAssoLink } = useConfig();

const links = [
  { name: 'Mentions légales', path: '/mentions-legales' },
  { name: 'Historique', path: '/historique' },
  { name: 'Imprimer la carte', path: '/print', desktopOnly: true },
];

const socials = [
  {
    name: 'Bluesky',
    href: 'https://bsky.app/profile/velo-cite.org',
    icon: 'fa6-brands:bluesky',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/velocite.bordeauxmetropole',
    icon: 'mdi:facebook',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/v%C3%A9lo-cit%C3%A9-bordeaux',
    icon: 'mdi:linkedin',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/velocitebordeauxmetropole',
    icon: 'mdi:instagram',
  },
  {
    name: 'Github',
    href: 'https://github.com/velo-cite/voiesbordelaises',
    icon: 'mdi:github',
  },
  {
    name: 'Site web',
    href: 'https://velo-cite.org/',
    icon: 'mdi:link',
  },
  {
    name: 'Email',
    href: 'mailto:contact_at_velo-cite.org',
    icon: 'mdi:email-outline',
  },
];
</script>
