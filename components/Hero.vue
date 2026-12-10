<template>
  <UContainer class="mt-4 mb-6 sm:mb-20">
    <div class="w-full">
      <div class="mt-8 sm:mt-0 grid grid-cols-1 gap-8 lg:grid-cols-2">

        <!-- Lewa kolumna: tekst -->
        <div class="order-2 lg:order-1 flex flex-col justify-center text-left z-10">
          <h1
            class="mt-0 sm:mt-8 font-extrabold uppercase leading-tight tracking-tight"
            :class="{
              'text-3xl sm:text-4xl md:text-5xl lg:text-6xl': true
            }"
            :aria-label="`${h1.firstPartTitle} ${h1.seccondPartTitle}`"
          >
            <span
              class="inline-block"
              :class="isCategory
                ? 'text-3xl md:text-5xl lg:text-6xl'
                : 'text-2xl xs:text-5xl md:text-5xl lg:text-6xl'"
            >
              {{ h1.firstPartTitle }} &nbsp;
            </span>
            <br />
            <span class="text-tertiary-500">
                {{ h1.seccondPartTitle }}
            </span>
          </h1>

          <p
            v-html="description"
            class="mt-4 text-base sm:text-lg md:text-2xl font-light text-black text-balance"
          />

          <div v-if="!isCategory" class="mt-6 sm:mt-8 flex flex-wrap gap-4">
            <NuxtLink
              to="/"
              class="rounded-sm p-3 grow text-center bg-main-500 text-white font-bold uppercase text-sm tracking-widest hover:bg-main-600 transition"
            >
              Przeglądaj kategorie
            </NuxtLink>
            <NuxtLink
              to="/"
              class="rounded-sm p-3 grow border border-main-500 text-main-500 font-bold uppercase text-sm tracking-widest hover:bg-main-500 hover:text-white transition"
            >
              Najpopularniejsze
            </NuxtLink>
          </div>
        </div>

        <!-- Prawa kolumna: obrazki -->
        <!-- Mobile/tablet: row above text, images side by side -->
        <div class="order-1 lg:order-2 flex lg:hidden items-center justify-center gap-4 py-4">
          <div class="w-32 xs:w-36 sm:w-44 rotate-6 rounded-lg border-black-700 border-b-4 border-r-8 shrink-0">
            <img :src="src1" :alt="heroAlt1" @error="onErr1" fetchpriority="high" class="w-full rounded-lg" />
          </div>
          <div class="w-32 xs:w-36 sm:w-44 -rotate-6 rounded-lg border-black-700 border-r-4 border-b-8 shrink-0">
            <img :src="src2" :alt="heroAlt2" @error="onErr2" class="w-full rounded-lg" />
          </div>
        </div>
        <!-- Desktop: absolute positioned -->
        <div class="order-1 lg:order-2 relative hidden lg:flex items-center justify-center min-h-[340px]">
          <div
            class="absolute -top-4 left-8 xl:left-12 w-56 xl:w-64 rotate-12 rounded-lg border-black-700 border-b-4 border-r-8"
          >
            <img :src="src1" :alt="heroAlt1" @error="onErr1" fetchpriority="high" />
          </div>
          <div
            class="absolute bottom-0 right-4 xl:right-0 w-56 xl:w-64 -rotate-12 rounded-lg border-black-700 border-r-4 border-b-8"
          >
            <img :src="src2" :alt="heroAlt2" @error="onErr2" />
          </div>
        </div>

      </div>
    </div>
  </UContainer>
</template>
<script setup>
const props = defineProps({
    isCategory: {
        type: Boolean,
        default: false
    },
    fullTitle: {
        type: String,
        default: 'Kolorowanki do druku'
    },
    h1: {
        type: Object,
        default: () => ({
            firstPartTitle: 'Kolorowanki',
            seccondPartTitle: 'do druku'
        })
    },
    heroImg1: {
        type: String,
        default: '/dinosaur.webp'
    },
    heroImg2: {
        type: String,
        default: '/princess.webp'
    },
    alt: {
        type: String,
        default: ''
    },
    description: {
        type: String,
        default: 'Znajdziesz u nas tysiące darmowych kolorowanek do druku w formacie PDF. Możesz też je kolorować na naszej stronie online!'
    }
});

// W Hero serwujemy raster 800px (-view.webp) zamiast surowego SVG (do 1,3 MB), z fallbackiem do SVG.
const src1 = ref(svgPreview(props.heroImg1, 'view'))
const src2 = ref(svgPreview(props.heroImg2, 'view'))
watch(() => props.heroImg1, v => { src1.value = svgPreview(v, 'view') })
watch(() => props.heroImg2, v => { src2.value = svgPreview(v, 'view') })
const onErr1 = () => { if (src1.value !== props.heroImg1) src1.value = props.heroImg1 }
const onErr2 = () => { if (src2.value !== props.heroImg2) src2.value = props.heroImg2 }

const baseAlt = computed(() => (props.alt || `${props.h1?.firstPartTitle || ''} ${props.h1?.seccondPartTitle || ''}`).trim() || 'Kolorowanka do druku')
const heroAlt1 = computed(() => `${baseAlt.value} – przykład 1`)
const heroAlt2 = computed(() => `${baseAlt.value} – przykład 2`)
</script>
