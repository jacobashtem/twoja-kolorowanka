<script setup>
import { useWindowSize } from '@vueuse/core'
import heroDesktop   from '~/public/twoja-kolorowanka-hero.png'
import heroMobileImg from '~/public/twoja-kolorowanka-hero-mobile.png'
import { extractH2Blocks } from '@/utils/extractH2Blocks'

// Ile kolorowanek leci pod każdą sekcją H2. Siatka ma 4 kolumny na desktopie,
// więc 4 = jeden pełny rząd, 8 = dwa. Wartości pośrednie zostawiają poszarpany rząd.
const KAFLI_NA_SEKCJE = 4

const route = useRoute()
const slug  = Array.isArray(route.params.slug)
  ? route.params.slug.filter(Boolean)
  : route.params.slug ? [route.params.slug] : []

const currentPath = '/' + slug.join('/')
const currentTag  = slug.at(-1) || ''
const isLeaf      = computed(() => /^[0-9]+$/.test(currentTag))

const basePath = computed(() =>
  isLeaf.value ? '/' + slug.slice(0, -1).join('/') : currentPath)

const byNum = (a, b) =>
  +(a._path.match(/\/(\d+)\/?$/)?.[1] || 0) - +(b._path.match(/\/(\d+)\/?$/)?.[1] || 0)

// Kolejność galerii: od najprostszych do najbardziej złożonych.
// Tag `trudnosc-N` (N = 1..10) nadaje scripts/tag-difficulty.mjs, mierząc liczbę komend
// rysowania w SVG — jest więc obiektywny i porównywalny między kategoriami.
// Dzięki temu przewijanie strony w dół prowadzi od kolorowanek dla malucha do tych dla
// starszego dziecka, zamiast układać je przypadkową kolejnością numerów w URL-u.
// Kolorowanki bez tagu (nowe, jeszcze nieotagowane) lądują na końcu, żeby nie udawały
// najłatwiejszych. Przy remisie decyduje numer — kolejność musi być stabilna,
// inaczej SSR i klient mogłyby wyrenderować różne układy.
const trudnoscZ = (v) => {
  const t = (Array.isArray(v.tags) ? v.tags : []).find(x => /^trudnosc-\d+$/.test(x))
  return t ? +t.split('-')[1] : Infinity
}
const byTrudnosc = (a, b) => (trudnoscZ(a) - trudnoscZ(b)) || byNum(a, b)

const { width } = useWindowSize()
const isMobile  = computed(() => width.value < 768)

const { data: docData } = await useAsyncData(`doc:${currentPath}`,
  () => queryContent(currentPath).findOne())
const doc = computed(() => docData.value)

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: 'Nie znaleziono' })
}

const h2Blocks = computed(() => extractH2Blocks(doc.value?.body))

const { data: catData } = await useAsyncData(`cat:${basePath.value}`,
  () => queryContent(basePath.value).findOne())
const categoryDoc = computed(() => catData?.value)

const { data: sibsData } = await useAsyncData(`sibs:${basePath.value}`,
  () => queryContent().where({ _path: { $regex: `^${basePath.value}/[^/]+$` } }).find())
const siblings = computed(() =>
  (sibsData.value || []).filter(i => !i._path.endsWith('/index')))

const last = p => p.split('/').pop()

const childrenCategories = computed(() =>
  !isLeaf.value ? siblings.value.filter(i => !/^[0-9]+$/.test(last(i._path))) : [])

/* --- Linkowanie wewnętrzne: „Zobacz też" na stronach kategorii --- */
// Kategorie linkowały dotąd tylko w górę (okruszki) i w dół (liście) — nigdy do siebie
// nawzajem. Sąsiad z tego samego poziomu (np. /zwierzeta/koty/ → /zwierzeta/pieski/) to
// najtańszy sposób, żeby rozprowadzić po serwisie to, co domena już ma.
//
// Wybór jest rotacyjny, nie „pierwsze N": bierzemy N kolejnych sąsiadów ZA bieżącą
// kategorią (alfabetycznie, z zawinięciem). Dzięki temu każda kategoria dostaje tyle samo
// linków przychodzących. „Pierwsze N" dawałoby wszystkie linki tym na początku alfabetu.
// Kolejność jest deterministyczna, więc SSR i klient renderują to samo.
const ILE_SASIADOW = 8
const parentPath = '/' + slug.slice(0, -1).join('/')
const { data: sasiedziRaw } = await useAsyncData(`sasiedzi:${currentPath}`, () => {
  if (isLeaf.value || !slug.length) return []
  const prefix = parentPath === '/' ? '' : parentPath
  return queryContent()
    .where({ _path: { $regex: `^${prefix}/[^/]+$` } })
    .only(['_path', 'categoryName', 'heroImg1', 'alt', 'title'])
    .find()
})
const sasiednieKategorie = computed(() => {
  const wszystkie = (sasiedziRaw.value || [])
    // liście (numer), duplikat /myszki/ (ma 301) i sama bieżąca strona odpadają
    .filter(i => !/^[0-9]+$/.test(last(i._path)) && i._path !== '/myszki')
    .sort((a, b) => a._path.localeCompare(b._path))
  const ja = wszystkie.findIndex(i => i._path === currentPath)
  const reszta = ja < 0
    ? wszystkie
    : [...wszystkie.slice(ja + 1), ...wszystkie.slice(0, ja)]
  return reszta.slice(0, ILE_SASIADOW).map(i => ({
    src: fixImageUrl(i.heroImg1) || '/dinosaur.webp',
    alt: i.alt || i.title || '',
    title: i.categoryName || formatBreadcrumbName(last(i._path)),
    url: i._path,
  }))
})

const variantsDirect = computed(() =>
  siblings.value.filter(i => /^[0-9]+$/.test(last(i._path))).sort(byTrudnosc))

// Dopasowujemy regex zależnie od tego, czy kategoria ma podkategorie, czy od razu liście
const levelRegex = computed(() =>
  childrenCategories.value.length > 0
    ? `^${basePath.value}/[^/]+/[0-9]+$`
    : `^${basePath.value}/[0-9]+$`
)

const { data: rawGrand } = await useAsyncData(`grand:${currentPath}`,
  () => queryContent()
        .where({ _path: { $regex: levelRegex.value } })
        // `tags` dociągamy, bo bez nich nie da się posortować po trudności —
        // wcześniej zapytanie ich nie pobierało i lista wracała bez tej informacji.
        .only(['_path','image','title', 'alt', 'tags'])
        .find())
const variantsGrand = computed(() => [...(rawGrand.value || [])].sort(byTrudnosc))

const childrenVariants = computed(() =>
  isLeaf.value ? variantsDirect.value : variantsGrand.value)

/* --- PROSTE: lista liści po tagach z frontmatter `tagsFilter` --- */
const tagsFilter = computed(() => {
  const t = doc.value?.tagsFilter
  if (Array.isArray(t)) return t.map(String).filter(Boolean)
  if (typeof t === 'string') return t.split(',').map(s => s.trim()).filter(Boolean)
  return []
})

// Oczyszczona i poprawiona funkcja naprawiająca zduplikowane foldery
const fixImageUrl = (imgUrl) => {
  if (!imgUrl) return ''
  
  let clean = imgUrl.replace(/\/+/g, '/')
  if (!clean.startsWith('/')) {
    clean = '/' + clean
  }

  const category = slug[0]
  if (!category) return clean

  const duplicatePattern = new RegExp(`^\\/${category}\\/${category}\\/`)
  if (duplicatePattern.test(clean)) {
    clean = clean.replace(`/${category}`, '')
  }

  return clean
}

// Drugi filtr (logika I): leaf musi miec dowolny tag z tagsFilter ORAZ dowolny z tagsFilterAnd.
// Uzycie: przekroje typu motyw x trudnosc (np. dla dziewczynek 10 lat).
const tagsFilterAnd = computed(() => {
  const t = doc.value?.tagsFilterAnd
  if (Array.isArray(t)) return t.map(String).filter(Boolean)
  if (typeof t === 'string') return t.split(',').map(s => s.trim()).filter(Boolean)
  return []
})

const { data: tagRaw } = await useAsyncData(
  `tag:${currentPath}`,
  () => {
    if (!tagsFilter.value.length || isLeaf.value) return []
    return queryContent()
      .where({ tags: { $containsAny: tagsFilter.value } })
      .where({ _path: { $regex: '^.+/[0-9]+/?$' } })
      .only(['_path','image','title','alt','tags'])
      .find()
  },
  {
    watch: [tagsFilter, isLeaf]
  }
)

const galleryByTag = computed(() =>
  (tagRaw.value || [])
    .filter(v => !tagsFilterAnd.value.length ||
      (Array.isArray(v.tags) && v.tags.some(t => tagsFilterAnd.value.includes(t))))
    .sort(byTrudnosc).map(v => ({
      img: fixImageUrl(v.image),
      url: v._path,
      title: v.title,
      alt: v.alt || v.title
    }))
)
/* --- KONIEC bloku tagów --- */

const galleryVariants = computed(() => {
  if (!isLeaf.value && tagsFilter.value.length && galleryByTag.value.length) {
    return galleryByTag.value
  }
  return childrenVariants.value.map(v => ({
    img: fixImageUrl(v.image),
    url: v._path, 
    title: v.title, 
    alt: v.alt || v.title
  }))
})

const similarGalleryVariants = computed(() =>
  galleryVariants.value.filter(v => v.url !== currentPath).slice(0, 8))
// Ile kolorowanek zużywają galerie wplecione w sekcje H2. Liczymy to z FAKTYCZNEJ
// liczby sekcji danej kategorii, bo wcześniej stała była wpisana na sztywno (56)
// i zgadzała się tylko przy dokładnie 7 sekcjach. Kategorie z 6 sekcjami gubiły
// 8 kolorowanek (nikt ich nie widział), a z 9 pokazywały 16 dwa razy.
// Skrajny przypadek: /myszki/ nie ma ani jednej sekcji H2 i nie wyświetlało NICZEGO.
const wpleceione = computed(() => h2Blocks.value.length * KAFLI_NA_SEKCJE)

// Ogon zaczyna się dokładnie tam, gdzie skończył się przeplot — bez luk i bez dubli.
// Renderujemy CAŁĄ resztę, bez doładowywania na klik. Powód: doładowywanie powstało, gdy
// każdy kafelek ciągnął pełny SVG (do 9,6 MB) — po przejściu na WebP + `loading="lazy"`
// przeglądarka i tak nie pobiera nic spoza ekranu, więc jedynym kosztem został HTML.
// Zmierzone na /zwierzeta/koty/ (28 → 84 kafelki): +53 kB surowego HTML-a, ale
// +1,8 kB po gzipie, bo markup kafelków jest skrajnie powtarzalny.
// Zysk: Grafika Google widziała wcześniej tylko `liczba sekcji × 4` kolorowanek z kategorii
// (crawler nie klika „załaduj więcej"), czyli w kategorii z 84 sztukami — 28.
// Kategoria bez sekcji H2 ma `wpleceione === 0`, więc `slice(0)` renderuje jej całą galerię.
const visibleGalleryVariants = computed(() =>
  galleryVariants.value.slice(wpleceione.value))

const currentIndex = computed(() => {
  if (!isLeaf.value) return null
  const i = variantsDirect.value.findIndex(v => v._path === currentPath)
  return i >= 0 ? i + 1 : null
})

const totalCount = computed(() => (isLeaf.value ? variantsDirect.value.length : 0))
const posInd = computed(() =>
  isLeaf.value && totalCount.value > 1 ? ` (${currentIndex.value}/${totalCount.value})` : '')

const clean = t => t?.replace(/^Kolorowanki?\s*/i, '') || ''
const fullTitle = computed(() => {
  const base = isLeaf.value
    ? clean(categoryDoc?.value?.title || slug[slug.length - 2])
    : clean(doc?.value?.title || slug.at(-1))
  return `Kolorowanka ${base}${posInd.value}`
})

// Zastosowanie naprawy ścieżek do obrazka głównego i PDF
const imageUrl        = computed(() => fixImageUrl(doc?.value?.image))
const pdfUrl          = computed(() => fixImageUrl(doc?.value?.pdf))

// Rastrowy podgląd (WebP 800px) zamiast pełnego SVG; fallback do SVG gdy brak pliku
const imageViewUrl = ref('')
watchEffect(() => { imageViewUrl.value = svgPreview(imageUrl.value, 'view') })
const onViewError = () => { if (imageViewUrl.value !== imageUrl.value) imageViewUrl.value = imageUrl.value }

const printPdf        = () => { const u = pdfUrl.value; if (u) window.open(u, '_blank') }
const downloadPdf     = () => { const u = pdfUrl.value; if (!u) return; const a = Object.assign(document.createElement('a'), { href: u, download: u.split('/').pop() }); document.body.appendChild(a); a.click(); document.body.removeChild(a) }

const showPreviewModal = ref(false)
const openPreviewModal = () => { if (doc.value?.image) showPreviewModal.value = true }

useHead(() => {
  const seoObj = doc.value
  const selfPath = withTrailingSlash(currentPath)

  // Liście (4291 podstron wariantów) wykluczamy z indeksu przez `noindex, follow` i dajemy im
  // self-canonical: Google ostrzega przed łączeniem `noindex` z kanonicznym na inny URL,
  // a sam cross-canonical na kategorię był ignorowany jako wskazówka (indeksowało ~4,22 tys. stron).
  // Kategorie, huby i przekroje respektują ewentualne `robots` z frontmattera (domyślnie `index, follow`).
  const isNoindex = isLeaf.value || /noindex/i.test(seoObj?.robots || '')
  const robotsContent = isNoindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  const canonicalPath = isLeaf.value
    ? selfPath
    : withTrailingSlash(seoObj?.canonical || selfPath)
  const canonical = `https://twoja-kolorowanka.pl${canonicalPath}`

  const rawPrimaryImg = fixImageUrl(seoObj?.image || seoObj?.heroImg1) || '/logo-1.webp'
  const viewPrimaryImg = svgPreview(rawPrimaryImg, 'view')
  const fullPrimaryImg = `https://twoja-kolorowanka.pl${viewPrimaryImg}`
  const pageUrl = `https://twoja-kolorowanka.pl${selfPath}`

  return {
    title: seoObj?.title,
    link: [ { rel: 'canonical', href: canonical } ],
    meta: [
      { name: 'description', content: seoObj?.description },
      { name: 'robots', content: robotsContent },
      { name: 'keywords',    content: seoObj?.keywords },
      { property: 'og:type',        content: 'website' },
      { property: 'og:title',       content: seoObj?.title },
      { property: 'og:description', content: seoObj?.description },
      { property: 'og:url',         content: canonical },
      // svgPreview: crawlery social (FB/Twitter) nie renderują SVG — podajemy raster WebP
      { property: 'og:image',       content: fullPrimaryImg },
      { name: 'twitter:card',        content: 'summary_large_image' },
      { name: 'twitter:title',       content: seoObj?.title },
      { name: 'twitter:description', content: seoObj?.description },
      { name: 'twitter:image',       content: fullPrimaryImg },
    ],
    script: [
    {
  type: 'application/ld+json',
  children: JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://twoja-kolorowanka.pl/#website",
        "url": "https://twoja-kolorowanka.pl/",
        "name": "Twoja Kolorowanka",
        "inLanguage": "pl-PL",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://twoja-kolorowanka.pl/search/?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": isLeaf.value ? "WebPage" : ["WebPage", "CollectionPage"],
        "@id": `${pageUrl}#webpage`,
        "url": pageUrl,
        "description": doc.value?.description || 'twoja-kolorowanka.pl',
        "name": doc.value?.title || fullTitle.value,
        "isPartOf": { "@id": "https://twoja-kolorowanka.pl/#website" },
        "headline": doc.value?.title || fullTitle.value,
        "primaryImageOfPage": {
          "@id": fullPrimaryImg
        },
        "datePublished": doc.value?.date || "2024-01-01",
        // Bez daty na sztywno: zmyślona "świeżość" wspólna dla wszystkich stron jest gorsza niż brak pola.
        ...((doc.value?.dateModified || doc.value?.date)
          ? { "dateModified": doc.value.dateModified || doc.value.date }
          : {}),
        "inLanguage": "pl-PL",
         ...(isLeaf.value && doc.value?.image && doc.value?.pdf
        ? {
            mainEntity: [
              {
                "@type": "ImageObject",
                "@id": fullPrimaryImg
              },
              {
                "@type": "CreativeWork",
                "name": doc.value.title,
                "url": `https://twoja-kolorowanka.pl${fixImageUrl(doc.value.pdf)}`
              }
            ]
          }
        : {})
      },
      {
        "@type": "ImageObject",
        "@id": fullPrimaryImg,
        "url": fullPrimaryImg,
        "contentUrl": fullPrimaryImg,
        "caption": doc.value?.alt || doc.value?.title || "Kolorowanki do druku"
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Strona główna",
            "item": "https://twoja-kolorowanka.pl/"
          },
          ...slug.map((segment, index) => {
            const fullPath = '/' + slug.slice(0, index + 1).join('/');
            const isLast = index === slug.length - 1;
            const name = (isLast && !isLeaf.value && doc.value?.categoryName)
              ? doc.value.categoryName
              : formatBreadcrumbName(segment);
            return {
              "@type": "ListItem",
              "position": index + 2,
              "name": name,
              "item": `https://twoja-kolorowanka.pl${fullPath}/`
            };
          })
        ]
      },
      ...(Array.isArray(doc.value?.faqs) && doc.value.faqs.length > 0
          ? [
              {
                "@type": "FAQPage",
                "@id": `${pageUrl}#faq`,
                "mainEntity": doc.value.faqs.map(faq => ({
                  "@type": "Question",
                  "name": faq.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                  }
                }))
              }
            ]
          : [])
          
    ]
  })
}

    ]
  }
    })
</script>

<template>
  <div>
    <div class="flex justify-center mt-4 sm:mt-12 md:mt-20 2xl:mt-8 w-full">
      <UContainer class="w-full">

        <h1
          v-if="doc && isLeaf"
          class=" text-tertiary-500 mt-4 sm:mt-8 md:mt-16 font-modak text-4xl md:text-7xl flex gap-1 flex-wrap"
        >
          {{ doc?.description || fullTitle }}
        </h1>
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between">
          <Breadcrumbs />
          <NuxtLink
            v-if="isLeaf"
            :to="slug.length > 1 ? `/${slug.slice(0, -1).join('/')}/` : '/'"
            class="flex items-center gap-2 mb-6 bg-white border rounded px-4 py-2 hover:bg-gray-100"
          >
            <img src="/vectors/return.svg" class="w-16 h-16" alt="Powrót do kategorii" />
            Powrót
          </NuxtLink>
        </div>

      </UContainer>
    </div>
    <template v-if="!isLeaf">
      <Hero :hero-img1="fixImageUrl(doc?.heroImg1) || undefined" :hero-img2="fixImageUrl(doc?.heroImg2) || undefined" :alt="doc?.alt || doc?.title" :description="doc?.description" :h1="{firstPartTitle: doc?.h1First, seccondPartTitle: doc?.h1Sec}" isCategory />
      <UContainer>
           <CategoryGallery v-if="childrenCategories.length" class="mb-8" :items="childrenCategories" slugHandler/>
<template v-for="(block, i) in h2Blocks" :key="i">
  <Heading
    :text="block.heading"
    as="h2"
    backgroundColor="bg-sec-500"
    fontSize="text-3xl"
  />
<ContentRendererMarkdown :value="{ type: 'root', children: block.nodes }" class="prose mb-12 text-base sm:text-xl  font-light sm:text-center mx-auto px-4 lg:px-8 max-w-full" />

  <VariantsGallery :items="galleryVariants.slice(i * KAFLI_NA_SEKCJE, (i + 1) * KAFLI_NA_SEKCJE)" />
</template>
        <VariantsGallery :items="visibleGalleryVariants" class="mt-6"/>
        <template v-if="sasiednieKategorie.length">
          <Heading text="Zobacz też inne kolorowanki" as="h2" backgroundColor="bg-sec-500" fontSize="text-3xl" />
          <CategoryGallery class="mb-12" :items="sasiednieKategorie" />
        </template>
      </UContainer>
    </template>

    <UContainer v-if="isLeaf" class="mb-6 mt-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <NuxtLink
          :to="`/koloruj/${slug.join('/')}`"
          rel="nofollow"
          class="flex items-center gap-2 bg-white border rounded px-4 py-2 hover:bg-gray-100"
        >
          <img src="/vectors/crayons.svg" class="w-16 h-16" alt="Koloruj online" />
          Koloruj online!
        </NuxtLink>
        <button
          @click="openPreviewModal"
          class="flex items-center gap-2 bg-white border rounded px-4 py-2 hover:bg-gray-100"
        >
          <img src="/vectors/preview.svg" class="w-16 h-16" alt="Podgląd" />
          Podejrzyj kolorowankę
        </button>
        <button
          @click="printPdf"
          class="flex items-center gap-2 bg-white border rounded px-4 py-2 hover:bg-gray-100"
        >
          <img src="/vectors/printer.svg" class="w-16 h-16" alt="Drukuj" />
          Drukuj
        </button>
        <button
          @click="downloadPdf"
          class="flex items-center gap-2 bg-white border rounded px-4 py-2 hover:bg-gray-100"
        >
          <img src="/vectors/download.svg" class="w-16 h-16" alt="Pobierz" />
          Pobierz
        </button>
      </div>
    </UContainer>

    <UContainer v-if="isLeaf" class="mb-6">
      <div class="relative w-full mx-auto">
        <img
          :src="isMobile ? heroMobileImg : heroDesktop"
          :alt="doc?.alt"
          class="w-full h-auto"
        />
        <div
          v-if="imageUrl"
          class="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <img
            :src="imageViewUrl"
            :alt="doc?.alt"
            @error="onViewError"
            class="max-w-[60%] h-auto"
            style="max-height:61%; margin-top:-11%;"
          />
        </div>
      </div>
    </UContainer>
    <UContainer v-if="isLeaf" class="mb-6">
      <Heading text="Podobne kolorowanki" :as="'h2'" :backgroundColor="'bg-sec-500'" fontSize="text-3xl" />
      <VariantsGallery :items="similarGalleryVariants" />
    </UContainer>

    
    <UContainer v-if="doc?.faqs?.length">
      <FaqList :faqs="doc?.faqs" />
    </UContainer>

    <UModal v-model="showPreviewModal" class="max-w-[90vw]">
      <div class="flex justify-center items-center min-h-[80vh] bg-gray-100 p-4">
        <div
          class="bg-white shadow-md relative overflow-hidden"
          style="aspect-ratio: 1 / 1.414; width: min(100%, 600px);"
        >
          <img
            v-if="imageUrl"
            :src="imageViewUrl"
            alt="Podgląd PDF"
            @error="onViewError"
            class="absolute inset-0 m-auto max-w-full max-h-full object-contain p-4"
          />
        </div>
      </div>
    </UModal>
  </div>
</template>