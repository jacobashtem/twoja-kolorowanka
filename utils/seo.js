// Pomocnicze funkcje SEO współdzielone między stronami i komponentami (auto-importowane przez Nuxt).

export function withTrailingSlash (path) {
  if (!path || path === '/') return '/'
  const [cleanPath, rest] = String(path).split(/(?=[?#])/)
  const normalized = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`
  return rest ? `${normalized}${rest}` : normalized
}

const SEGMENT_LABELS = {
  'zwierzeta': 'Zwierzęta',
  'pojazdy': 'Pojazdy',
  'rosliny': 'Rośliny',
  'pory-roku': 'Pory roku',
  'okolicznosciowe': 'Okolicznościowe',
  'dla-doroslych': 'Dla dorosłych',
  'dla-dziewczynek': 'Dla dziewczynek',
  'dla-chlopcow': 'Dla chłopców',
  'wedlug-kodu': 'Według kodu',
  'znaki-drogowe': 'Znaki drogowe',
  'ksiezniczki': 'Księżniczki',
  'jednorozce': 'Jednorożce',
  'wrozki': 'Wróżki',
  'kroliczki': 'Króliczki',
  'pszczoly': 'Pszczoły',
  'swinki': 'Świnki',
  'zajace': 'Zające',
  'zabki': 'Żabki',
  'niedzwiedzie': 'Niedźwiedzie',
  'pociagi': 'Pociągi',
  'ciagniki': 'Ciągniki',
  'czolgi': 'Czołgi',
  'jablka': 'Jabłka',
  'jesien': 'Jesień',
  'wszystkich-swietych': 'Wszystkich Świętych',
  'po-numerach': 'Po numerach',
  'latwe-kolorowanki': 'Łatwe kolorowanki',
  'pierwszy-dzien-szkoly': 'Pierwszy dzień szkoły',
  'kolorowanki-do-wydruku-a4': 'Kolorowanki do druku A4',
  'kolorowanki-dla-dziewczyn-od-12-lat': 'Dla dziewczyn od 12 lat',
}

export function formatBreadcrumbName (segment) {
  const decoded = decodeURIComponent(String(segment || ''))
  if (SEGMENT_LABELS[decoded]) return SEGMENT_LABELS[decoded]
  if (/^\d+$/.test(decoded)) return `Wzór ${decoded}`
  const spaced = decoded.replace(/-/g, ' ')
  return spaced.charAt(0).toUpperCase() + spaced.slice(1)
}
