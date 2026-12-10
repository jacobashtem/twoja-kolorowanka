<template>
  <nav aria-label="Breadcrumb" v-if="breadcrumbs.length">
    <ol class="flex text-sm text-gray-500 my-4 flex-wrap">
      <li class="flex items-center">
        <NuxtLink to="/" class="text-gray-900 hover:underline">
          <span>Strona główna</span>
        </NuxtLink>
      </li>

      <li v-for="(crumb, index) in breadcrumbs" :key="crumb.path" class="flex items-center">
        <span class="mx-2">/</span>
        <template v-if="index !== breadcrumbs.length - 1">
          <NuxtLink :to="crumb.path" class="text-black hover:underline">
            <span>{{ crumb.name }}</span>
          </NuxtLink>
        </template>
        <template v-else>
          <span class="font-semibold text-gray-900">{{ crumb.name }}</span>
        </template>
      </li>
    </ol>
  </nav>
</template>

<script setup>
const route = useRoute()

const breadcrumbs = computed(() => {
  const segments = route.path.split('/').filter(Boolean)
  const crumbs = []
  let path = ''
  for (const segment of segments) {
    path += '/' + segment
    crumbs.push({
      name: formatBreadcrumbName(segment),
      path: `${path}/`
    })
  }
  return crumbs
})
</script>
