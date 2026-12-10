// Generuje public/_redirects: nieistniejący adres wewnątrz kategorii → 301 na kategorię.
//
// Po co: przy wymianie grafik kategoria często się kurczy (np. pociągi z 80 do 45 liści).
// Usunięte liście były w indeksie Google i zostawały po nich błędy 404 (226 sztuk
// w Search Console, 12.2026). Przekierowanie na kategorię zachowuje ruch i linki.
//
// Jak to działa: reguła Netlify BEZ `force` nie przesłania istniejących plików, więc
// `/pojazdy/pociagi/*` łapie wyłącznie adresy, których już nie ma — istniejące liście
// serwują się normalnie. Dzięki temu nie trzeba prowadzić listy usuniętych numerów:
// wystarczy jedna reguła na kategorię, a plik odtwarza się z `content/` przy każdym buildzie.
//
// Plik `_redirects` jest czytany PRZED regułami z netlify.toml, więc te reguły wyprzedzają
// końcowe `/* -> /404.html`. Reguły z `force` w netlify.toml (host netlify.app, /myszki/)
// i tak wygrywają tam, gdzie plik istnieje.
import { readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const CONTENT = join(ROOT, 'content')

// /myszki/ ma własne przekierowanie 301 w netlify.toml — druga reguła dałaby łańcuch.
const POMIN = new Set(['/myszki'])

const kategorie = []
const walk = (dir, url) => {
  const sub = readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory())
  if (url && sub.some(e => /^\d+$/.test(e.name)) && !POMIN.has(url)) kategorie.push(url)
  for (const e of sub) if (!/^\d+$/.test(e.name)) walk(join(dir, e.name), `${url}/${e.name}`)
}
walk(CONTENT, '')
kategorie.sort()

const linie = [
  '# WYGENEROWANE przez scripts/redirects-lisci.mjs przy buildzie — nie edytować ręcznie.',
  '# Nieistniejący adres w kategorii (usunięty liść, stary PDF) -> 301 na kategorię.',
  ...kategorie.map(k => `${k}/*  ${k}/  301`),
  '',
]
writeFileSync(join(ROOT, 'public', '_redirects'), linie.join('\n'))
console.error(`[redirects] ${kategorie.length} kategorii -> public/_redirects`)
