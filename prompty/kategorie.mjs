// KSIĘGA PROMPTÓW — rejestr wszystkich 75 kategorii z kolorowankami.
//
// Zasady i metoda pracy: docs/ksiega-promptow.md
// Pule scen: prompty/sceny.mjs
//
// Każda kategoria tematyczna ma dwie osie, które generator krzyżuje automatycznie:
//   warianty — 12 pozycji, CO to jest. Musi zmieniać KONTUR, nie umaszczenie.
//   sceny    — 6 pozycji, GDZIE i CO robi. Brane z puli wspólnej dla grupy.
//
// `warianty: []` znaczy "jeszcze nieopracowana" — generator odmówi z czytelnym błędem
// zamiast wyprodukować śmieci. To celowe: pusta kategoria ma boleć na wejściu, a nie
// po wydaniu kredytów.

import { SCENY, UKLADY, STRUKTURY } from './sceny.mjs'

// Domyślne grubości kreski wg odbiorcy — nie powtarzać ich w opisie wariantu.
const DLA_MALUCHA = 'very thick outlines, simple shapes, few details'
const DLA_DZIECKA = 'thick outlines, clear shapes'
const DEKORACYJNE = 'thick outlines, decorative but clear shapes'
const DLA_DOROSLEGO = 'fine even outlines, highly detailed, intricate symmetry'

export const KATEGORIE = {

  // ══ ZWIERZĘTA DOMOWE ═══════════════════════════════════════════════════════
  // Wariant różnicujemy SYLWETKĄ i rekwizytem. Rasa wchodzi tylko wtedy, gdy zmienia
  // obrys (jamnik kontra buldog) — rasy różniące się wyłącznie umaszczeniem
  // (pers kontra syjam) ciągną model w realizm, a stamtąd w czarne łaty.
  'zwierzeta/koty': {
    warianty: [
      'a fluffy long-haired cat with a plumed tail',
      'a slender short-haired cat with tall pointed ears',
      'a round chubby cat with very short legs',
      'a kitten with an oversized head and big round eyes',
      'a cat with a folded-over ear and a small bell collar',
      'a curled-up cat sleeping in a perfect circle',
      'a cat wearing a bow on its collar',
      'a cat with a bushy tail held straight up',
      'a mother cat with a tiny kitten beside her',
      'a cat with tufted lynx-like ear tips',
      'a cat stretching with its back arched high',
      'a cat with one paw raised mid-step'
    ],
    biale: 'white ears, white paws, white tail',
    sceny: SCENY.dom, grubosc: DLA_DZIECKA, format: 'pion'
  },

  // Psy: dwanaście SYLWETEK, każda rozpoznawalna z samego obrysu. Rasa wchodzi tylko wtedy,
  // gdy zmienia kształt — jamnik kontra buldog tak, labrador kontra golden nie.
  // ŚWIADOMIE NIE MA ras definiowanych umaszczeniem: dalmatyńczyk, doberman, rottweiler
  // i border collie to „biały pies w czarne łaty", a łaty model zamalowuje (tak poległy
  // koty w pierwszym podejściu).
  // Odrzucone jako zbyt subtelne dla whimsy — styl gubi cechy poniżej poziomu sylwetki
  // (jaszczurki: „fringed eyebrows" i „smooth glossy" dały tego samego gadzika):
  // jedno ucho w górę drugie w dół, chusta na szyi, „pies z długim pyskiem".
  // Husky ODPADŁ z innego powodu — to pułapka sąsiedniego obiektu, model rysuje wilka.
  // Szpic zostaje, bo ogon zwinięty na grzbiecie jest kotwicą, której wilk nie ma.
  'zwierzeta/pieski': {
    warianty: [
      'a long-bodied dachshund with very short legs and a narrow pointed snout',
      'a round fluffy puppy with floppy ears and a soft heavy belly',
      'a tall slender greyhound with a deep chest and a narrow tucked waist',
      'a wrinkly-faced bulldog with a broad head and a wide low stance',
      'a curly-coated poodle with pompom tufts on its legs and the tip of its tail',
      'a shaggy sheepdog with long hair falling right over its eyes',
      'a pointy-eared spitz with a thick tail curled up over its back',
      'a hound with very long silky ears hanging all the way down to the ground',
      // „domed round head" WYLECIAŁO (wersja z 2026-07-31): kopulasta głowa plus wielkie
      // uszy to opis myszy i królika, nie chihuahuy — wszystkie 3 sprawdzone sztuki zgubiły
      // gatunek (dwa króliczki i mysz). Kotwicą psią jest SPICZASTY PYSK, którego nie ma
      // ani królik, ani mysz.
      'a tiny dog with huge upright ears, a sharply pointed muzzle and a thin tail curving upward',
      'a scruffy wire-haired terrier with a square beard and bushy eyebrows',
      'a dog wearing a knitted sweater with a rolled collar',
      'a mother dog with a puppy tucked in beside her'
    ],
    biale: 'white paws, white chest, white tail tip',
    sceny: SCENY.podworko, grubosc: DLA_DZIECKA, format: 'pion'
  },

  // Króliki: cztery RASY, dwie pozy, trzy rekwizyty, trzy sylwetki wieku/rodziny.
  // Rasa wchodzi wyłącznie wtedy, gdy widać ją w obrysie: angora (chmura futra),
  // baran (uszy w dół), lionhead (kryza wokół głowy), karzełek (krótkie uszy, wielka
  // głowa). ŚWIADOMIE NIE MA ras definiowanych umaszczeniem — holenderski, kalifornijski,
  // himalajski i angielski srokacz to „biały królik w czarne łaty", a łaty model
  // zamalowuje (tak poległy koty w pierwszym podejściu).
  // Odrzucone jako zbyt subtelne dla stylu whimsy: długie wąsy, jedno ucho złożone,
  // „okrągły puchaty" (to opis każdego królika, nie wariantu).
  // Ławka rezerwowych, gdyby któryś wariant nie chwycił: olbrzym belgijski (długie
  // ciężkie ciało) i baran angielski (uszy wleczone po ziemi).
  'zwierzeta/kroliczki': {
    warianty: [
      'a rabbit with very long ears standing straight up',
      'a lop-eared rabbit with both ears hanging past its cheeks',
      'an angora rabbit shaped like a cloud of long shaggy fur, face hidden in the fluff',
      'a lionhead rabbit with a thick mane of fur ringing its head',
      'a dwarf rabbit with a tiny round body, short ears and an oversized head',
      'a baby bunny with oversized hind feet',
      'a mother rabbit with a tiny bunny tucked beside her',
      'a rabbit mid-hop with both ears streaming back',
      'a rabbit sitting up on its hind legs with front paws tucked, ears alert',
      'a rabbit with a wide ribbon tied in a bow on one ear',
      'a rabbit wearing a crown of daisies',
      'a rabbit holding a wicker basket in its paws'
    ],
    biale: 'white ears, white paws, white tail',
    sceny: SCENY.zagroda, grubosc: DLA_DZIECKA, format: 'pion',

    // ── Drugi zestaw wariantów: --zestaw=natura ───────────────────────────────
    // Bajkowa dwunastka wyżej ZOSTAJE bez zmian. Ten zestaw stoi obok niej, nie zamiast.
    //
    // Skąd się wziął: w serii `heroic` dwie sztuki (007 i 008) wyszły jako prawdziwe
    // króliki, a nie maskotki. Obie miały wariant opisany POZĄ ze zwierzęcego repertuaru
    // („mid-hop with ears streaming back", „sitting up on hind legs, ears alert") i obie
    // trafiły na scenę przyrodniczą (nora, klatka ze słomą). Kontrdowód z tego samego
    // przebiegu: whimsy-008 dostało ten SAM wariant „mid-hop", ale ze sceną herbatki —
    // i wyszło pełne kawaii. Czyli realizmu nie psuje styl, tylko dwie rzeczy w promptcie:
    // zdrobnienia (oversized, tiny, baby) i rekwizyt w łapkach.
    //
    // Stąd zasady tego zestawu: zero zdrobnień, zero wstążek i koszyków, każdy wariant to
    // poza, którą królik naprawdę przyjmuje. Jedyny „rekwizyt" to liść pod łapami — to
    // zachowanie zwierzęcia, nie antropomorfizm.
    //
    // Warianty różnicuje WYŁĄCZNIE sylwetka, bo whimsy gubi cechy subtelne (jaszczurki:
    // „fringed eyebrows" i „smooth glossy" dały tego samego generycznego gadzika). Bochenek,
    // flop, sploot, słupek i binky mają pięć zupełnie różnych obrysów i to je ratuje.
    //
    // Trzy pozy leżące mają dopisane „body filling the width of the picture", bo whimsy
    // potrafi zrobić zwierzę małe wobec sceny, a w kadrze pionowym rozwalony królik jest
    // na to najbardziej narażony. Pozy pionowe tego nie potrzebują i nie dostają.
    zestawy: {
      natura: {
        warianty: [
          'a rabbit settled into a rounded loaf shape with its feet tucked out of sight',
          'a rabbit flopped over on its side with both hind legs stretched straight out, its body filling the width of the picture',
          'a rabbit lying belly-down with its hind legs splayed out behind it, its body filling the width of the picture',
          'a rabbit sitting back on its haunches with its front paws on the ground and both ears upright',
          'a rabbit stretched out at full length with its front legs reaching forward and its back long and low, its body filling the width of the picture',
          'a rabbit grooming itself with one ear pulled down between its front paws',
          'a rabbit mid-hop with its hind feet off the ground and its ears swept back',
          'a rabbit crouched low with its ears laid flat along its back',
          'a rabbit curled asleep with its nose tucked in against its flank',
          'a rabbit nibbling a leaf held down under both front paws, head lowered',
          'a rabbit standing tall on its hind legs with its nose lifted and its whiskers fanned wide',
          'a rabbit twisting in mid-air with its body kinked and all four feet off the ground'
        ],
        // Z puli `zagroda` wypadają dwie sceny: herbatka i sznurek z praniem. To one
        // najmocniej ciągną do antropomorfizmu — na herbatce poległ nawet wariant,
        // który w innej scenie dał realistycznego królika. Reszta puli zostaje.
        sceny: SCENY.zagroda.filter(s => !/tea party|laundry line/.test(s))
      }
    }
  },

  // Koniki mają WŁASNĄ pulę scen, nie `las` ani `dom` — stajnia, płot i pastwisko
  // nie pasują do żadnej grupy, a to one dają tej kategorii charakter.
  'zwierzeta/koniki': {
    warianty: [
      'a shaggy pony with a thick fringe falling over its eyes',
      'a wobbly-legged foal with an oversized head',
      'a horse with a long braided mane and ribbons',
      'a heavy draft horse with feathered hooves',
      'a slender horse with a very long flowing tail',
      'a chubby round pony with short sturdy legs',
      'a carousel horse on a spiral pole with a fancy saddle',
      'a horse wearing a wreath of daisies around its neck',
      'a mare with her small foal tucked beside her',
      'a saddled horse with a bridle and dangling reins',
      'a proud horse rearing up on its hind legs',
      'a pony wearing a knitted winter hat and scarf'
    ],
    biale: 'white mane, white tail, white hooves',
    sceny: [
      'grazing in a meadow full of tall flowers',
      'jumping over a wooden fence with hills behind',
      'drinking from a stream among reeds and pebbles',
      'standing under a big leafy tree',
      'galloping across an open field with clouds above',
      'looking out of a stable door over stacked hay bales'
    ],
    grubosc: DLA_DZIECKA, format: 'pion'
  },

  // CHOMIKI (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 13 z 49). Tam dominuje okrągły, pucołowaty chomik siedzący przodem na białej
  // kartce; obok chomik jedzący ziarno przy słoneczniku, chomik w domku, chomik śpiący
  // i kilka bardziej „przyrodniczych" z gęstym futrem. FAQ obiecuje: „biegające
  // w kołowrotku, jedzące nasiona, odpoczywające w domkach, sceny z klatką i zabawkami" —
  // kołowrotka w obejrzanej części galerii nie było, więc tu jest (3), podobnie kula (7)
  // i tunel (8).
  //
  // Chomik ma jedną sylwetkę — kulkę — więc oś wariantu to CZYNNOŚĆ i REKWIZYT.
  // KOTWICA: `chubby` + `puffy cheeks` + `tiny round ears`. Kuzyni stoją w rejestrze tuż
  // obok: mysz (`zwierzeta/myszki`, `myszki`) i świnka — stąd nigdzie nie ma „big ears"
  // ani „long tail"; ogonek pada raz i jako „tiny stub tail". Królik: bez „long ears".
  // `dom` odpadł: kłębek wełny, miska i koszyk to rekwizyty kota i psa (84 liście kotów).
  'zwierzeta/chomiki': {
    warianty: [
      'a chubby round hamster with tiny round ears, puffy cheeks and a tiny stub tail, sitting upright with its front paws together',
      'a chubby hamster with tiny round ears and cheeks stuffed full, holding a sunflower seed in both front paws',
      'a chubby hamster with tiny round ears and puffy cheeks running inside a round exercise wheel',
      'a chubby hamster with tiny round ears and puffy cheeks peeking out of a small wooden house with a round doorway',
      'a chubby hamster with tiny round ears sleeping curled up into a ball with its eyes closed',
      'a chubby hamster with tiny round ears and puffy cheeks standing up tall on its hind legs with its nose in the air',
      'a chubby hamster with tiny round ears and puffy cheeks inside a big round see-through exercise ball',
      'a chubby hamster with tiny round ears and puffy cheeks crawling out of a round tube tunnel, its front half sticking out',
      'two chubby hamsters with tiny round ears and puffy cheeks sitting side by side, sharing one big carrot',
      'a chubby hamster with tiny round ears and puffy cheeks hugging a strawberry as big as its head',
      'a chubby hamster with tiny round ears and very stuffed cheeks sitting in a round food bowl full of seeds',
      'a friendly cartoon hamster with tiny round ears and puffy cheeks wearing a little bow tie and waving one paw'
    ],
    sceny: SCENY.chomicze, grubosc: DLA_MALUCHA, format: 'pion'
  },
  'zwierzeta/myszki': { warianty: [], sceny: SCENY.dom, grubosc: DLA_MALUCHA, format: 'pion' },
  'zwierzeta/swinki': { warianty: [], sceny: SCENY.dom, grubosc: DLA_MALUCHA, format: 'pion' },
  'myszki':           { warianty: [], sceny: SCENY.dom, grubosc: DLA_MALUCHA, format: 'pion' },

  // ══ ZWIERZĘTA LEŚNE ════════════════════════════════════════════════════════
  // PRZEPISANE 2026-11-11 (Delfina, przegląd przed serią). W pierwszej wersji połowa
  // wariantów była POZĄ (śpi w kłębek, skacze, siedzi, przeciąga się, wygląda zza czegoś),
  // a pula `las` ma własne czasowniki — wychodziło „lis zwinięty w kłębek idzie przez
  // trawę". Poza należy do sceny, wariant ma zmieniać OBRYS: wielkość uszu, masa, długość
  // nóg, futro, liczba ogonów, rekwizyt. „Tufted cheeks and long whiskers" wyleciało, bo to
  // cecha poniżej poziomu sylwetki i whimsy by ją zgubił.
  // Kuzyni lisa: pies, wilk, kot, wiewiórka (puszysty ogon!), a przy wielkich uszach królik
  // i mysz (lekcja chihuahuy u piesków). Kotwica to SPICZASTY PYSK + PUSZYSTY OGON —
  // każdy wariant zmieniający proporcje ciała wymienia jedno i drugie.
  'zwierzeta/lisy': {
    warianty: [
      'a fox with a huge bushy tail as big as its whole body',
      'a fox cub with oversized ears and round cheeks',
      'a fox with a pointed narrow snout and alert ears',
      'a fennec fox with enormous pointed ears, a small pointed muzzle and a bushy tail',
      'a fox wearing a scarf around its neck',
      'a chubby round fox with short legs, a pointed muzzle and a fat fluffy tail',
      'a fox with a flower tucked behind one ear',
      'a tall slim fox with long thin legs, a narrow pointed muzzle and a long bushy tail',
      'a fluffy fox in a thick winter coat with a wide ruff of fur around its neck and a bushy tail',
      'a fox with a tiny cub tucked beside it',
      'a magical fox with nine bushy tails fanned out behind it',
      'a fox wearing a crown of autumn leaves'
    ],
    biale: 'white tail tip, white chest, white paws',
    sceny: SCENY.las, grubosc: DLA_DZIECKA, format: 'pion'
  },

  'zwierzeta/wilki':       { warianty: [], sceny: SCENY.las, grubosc: DLA_DZIECKA, format: 'pion' },
  // MIŚ (Delfina, 2026-11-27).
  //
  // „Miś" to PLUSZAK i miś bajkowy, nie zwierzę z lasu — strona mówi o „cieple ulubionego
  // pluszaka", a dzikie niedźwiedzie mają własną kategorię tuż obok (`niedzwiedzie`),
  // tak samo pandy. Stąd dziewięć wariantów to „teddy bear" (pojęcie wysycone, kotwicy
  // nie trzeba), a trzy to bajkowe niedźwiadki, które strona obiecuje wprost: miś
  // z miodem (6), polarny w szaliku (7) i miś z plecakiem z mikroopowieści o Brunie (11).
  // Pandy NIE MA — ma swoje 45 liści w `zwierzeta/pandy`.
  //
  // Sylwetka pluszaka jest jedna, więc oś wariantu to REKWIZYT I STRÓJ zmieniający
  // obrys: kokarda, serce w objęciach, balony, szlafmyca z poduszką, czapka z pomponem,
  // ogrodniczki, czapeczka urodzinowa z prezentem, plecak, spódniczka baletnicy.
  // Wszystkie pozy siedzące albo stojące (whimsy nie zna leżących).
  //
  // CUDZE POSTACIE — strona obiecuje „znane misie z bajek", a tego nie robimy. Omijane
  // świadomie: krótka koszulka + garnek miodu (miś z miodem jest tu GOŁY i ma słoik
  // z drewnianą łyżką), kapelusz + płaszczyk + walizka, jedno oklapnięte ucho, znaczek
  // na brzuszku. Obietnicę z FAQ warto kiedyś przeredagować na „misie bajkowe".
  //
  // Wariant 8 to dwie buzie (mama i maluch) — kosztuje, ale to obrazek obowiązkowy.
  //
  // Ławka rezerwowych: miś z latawcem, miś z książką (ryzyko liter na stronach), dwa
  // misie trzymające się za łapki, miś w koronie.
  'zwierzeta/mis': {
    warianty: [
      'a classic teddy bear with round ears and a big ribbon bow around its neck, sitting with its legs spread out',
      'a baby teddy bear with an oversized head wearing a bib, sitting and holding a rattle',
      'a teddy bear hugging a big heart with both arms',
      'a teddy bear standing and holding three round balloons on strings',
      'a sleepy teddy bear wearing a long nightcap with a pompom, holding a small pillow',
      'a round bear cub sitting and hugging a big honey jar with a wooden honey dipper in one paw',
      'a polar bear cub wearing a knitted scarf and a bobble hat, standing on its back legs',
      'a big mother bear sitting and hugging a small bear cub on her lap',
      'a teddy bear wearing dungarees and holding one big flower',
      'a teddy bear wearing a cone party hat and holding a wrapped present with a bow',
      'a bear cub walking upright with a backpack on its back and a walking stick in one paw',
      'a teddy bear in a ballerina tutu standing on its toes with both arms raised'
    ],
    sceny: SCENY.misiowe, grubosc: DLA_MALUCHA, format: 'pion'
  },
  'zwierzeta/niedzwiedzie':{ warianty: [], sceny: SCENY.las, grubosc: DLA_DZIECKA, format: 'pion' },
  // ZAJĄCE (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 13 z 49). Uczciwie: obecna galeria to w większości bajkowe ZAJĄCZKI nie do
  // odróżnienia od królików — stojące na tylnych łapach, z marchewką, na łące, jeden
  // wielkanocny z pędzlem i jajkami. Kilka sztuk jest „przyrodniczych" (słupek, profil).
  // FAQ: „skaczące po łące, chowające się w trawie, w bajkowych scenkach".
  //
  // SĄSIAD NR 1 to `zwierzeta/kroliczki` (87 liści, już nasze). Żeby zające nie były ich
  // drugą kopią, oś wariantu to to, co zając ma, a królik nie: BARDZO DŁUGIE USZY,
  // DŁUGIE TYLNE NOGI, smukłe ciało i RUCH — bieg, sus, słupek, „boks" dwóch zajęcy.
  // Każdy wariant ma słowo `hare` i przynajmniej jedną z tych cech; nigdzie nie ma
  // „fluffy", „round", „lop-eared", „bunny" (to słownik królika).
  // Wielkanoc (11, 12) wchodzi świadomie: „zajączek" to po polsku przede wszystkim
  // zajączek wielkanocny, a obecna galeria też go ma. Koszyk jest NA PLECACH, nie
  // w łapkach — w łapkach trzyma go królik z wariantu 12 króliczków.
  // Kuzyn nr 2 przy pozach pionowych: kangur. Odsiać w selekcji, jeśli wyjdzie.
  'zwierzeta/zajace': {
    warianty: [
      'a hare with very long upright ears and long hind legs, sitting up tall on its haunches with its front paws hanging',
      'a slim hare running at full stretch, its front legs reaching forward, its long hind legs kicking back and its long ears laid flat',
      'two hares standing up on their long hind legs facing each other with their front paws raised, as if boxing',
      'a small baby hare with big eyes and long ears crouching low in a hollow in the grass',
      'a hare standing upright on its long hind legs, stretching up tall with one long ear bent at the tip',
      'a hare with very long ears sitting and nibbling a carrot held in its front paws',
      'a hare peeking out from behind a tuft of tall grass, only its head and very long ears showing',
      'a friendly cartoon hare with very long ears and big long feet, standing on its hind legs and waving one paw',
      'a mother hare with very long ears sitting with two small baby hares beside her',
      'a hare walking on its long hind legs carrying a huge carrot over its shoulder',
      'an Easter hare with very long ears holding a paintbrush beside a big egg decorated with big simple patterns',
      'an Easter hare with very long ears walking on its hind legs with a wicker basket of eggs strapped on its back'
    ],
    sceny: SCENY.polne, grubosc: DLA_DZIECKA, format: 'pion'
  },
  // Sowa przysiada, nie brodzi w trawie — pula ptasia pasuje lepiej niż leśna.
  // SOWY (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 13 z 50). Tam dominuje pucołowata sówka na gałęzi, często z księżycem
  // i gwiazdkami; poza tym sowa w locie, sowa wśród jesiennych liści i żołędzi, sowa
  // „przyrodnicza" na konarze i jedna sowa wypełniona wzorem (mandala). Strona obiecuje
  // „realistyczne i bajkowe", „różne gatunki" i ma sekcję „Sowy jako symbol mądrości" —
  // stąd sowa w okularach z książką (6) i w birecie (7).
  //
  // Oś sylwetki: pióropusze na głowie albo ich brak (puchacz 3 / płomykówka 2 / sowa
  // śnieżna 11), wielkość (pisklę 5), poza (lot 4, dziupla 8, sen 9), rodzina (10).
  // KOTWICA: słowo `owl` + dziób/szpony/skrzydła w opisie. Okrągła głowa z „uszami"
  // i wielkimi oczami to dla stylów zabawkowych KOT — dlatego przy wariantach
  // z pióropuszami stoi `hooked beak`, a nigdzie nie ma słów „ears" ani „whiskers".
  // Wariant 10 ma trzy buzie (ryzyko), wariant 12 jest dla starszych — wzór „big simple",
  // nie drobna mandala jak na obecnym liściu 45 (ta wychodzi gęstym sztrychem).
  'zwierzeta/sowy': {
    warianty: [
      'a round chubby owl with big round eyes, two small feather tufts on its head, a small hooked beak and scalloped feathers on its chest, perched on a branch',
      'a barn owl with a heart-shaped face, a smooth round head and long legs, standing upright on a wooden post',
      'a great horned owl with two tall pointed feather tufts, a hooked beak and big talons, perched on a thick branch with its wings folded',
      'an owl in flight with its broad wings spread wide and its talons stretched forward',
      'a tiny fluffy baby owl with a big round head, huge eyes and a small hooked beak, sitting on a twig',
      'a wise owl wearing round glasses, holding an open book in its wings',
      'an owl in a square graduation cap with a tassel, holding a rolled scroll under one wing',
      'an owl peeking out of a round hollow in a tree trunk',
      'a sleeping owl with closed eyes and its head tucked down, perched on a branch',
      'a mother owl with two small owlets huddled beside her on one branch',
      'a snowy owl with a smooth round head, a small hooked beak and thick feathered feet, standing on a rock',
      'a decorative owl with big simple patterns of petals, dots and teardrops on its chest and wings, perched on a branch'
    ],
    sceny: SCENY.sowie, grubosc: DEKORACYJNE, format: 'pion'
  },

  // ══ ZWIERZĘTA EGZOTYCZNE ═══════════════════════════════════════════════════
  // LWY (Delfina, 2026-11-14). Strona obiecuje „edukacyjne i bajkowe" oraz ma sekcję
  // „Lew w kulturze i bajkach" — stąd obok lwów przyrodniczych jest król w koronie (5)
  // i lew bajkowy z lokami (12).
  //
  // Oś sylwetki u lwa ISTNIEJE, inaczej niż u pandy: GRZYWA. Wielka okrągła, krótka
  // i nastroszona u młodego, promienie wokół samej głowy, loki — oraz jej brak u lwicy
  // i lwiątka. Do tego pozy: siedzi, ryczy, idzie, ziewa, przyczajony do zabawy.
  // Jedna poza leżąca (7) jest „na brzuchu z głową w górze" — to profil z głową wysoko,
  // czyli ten rodzaj, który przechodził; lew na boku albo na plecach odpada jak zawsze.
  //
  // KOTWICA: `mane` u samców, `tufted tail` u lwicy i lwiątek (bez grzywy lwica to dla
  // modelu duży kot, a `zwierzeta/koty` to 84 liście w serwisie). Kuzyn nr 2 to tygrys
  // (`zwierzeta/tygrysy`, ta sama pula w rejestrze) — nigdzie nie ma słowa „stripes".
  //
  // CUDZA POSTAĆ: lwiątko uniesione nad skalną półką i lew na wysuniętym urwisku to kadry
  // z bardzo znanego filmu. Żaden wariant ani scena nie stawia lwa na „ledge"/„cliff",
  // nikt nikogo nie podnosi, a skała w puli `sawanna` jest płaska i niska.
  //
  // Grzywa to partia z natury ciemna (jak u konia) — pod whimsy wychodziła konturem.
  'zwierzeta/lwy': {
    warianty: [
      'a proud male lion with a huge round mane, sitting upright with its tufted tail curled around its paws',
      'a male lion with a thick shaggy mane roaring with its mouth wide open and its head thrown back',
      'a lioness with a sleek body, round ears and a long tufted tail, walking with one front paw lifted',
      'a lion cub with oversized paws, round ears and a short tufted tail, sitting with its head tilted',
      'a lion king with a big wavy mane wearing a crown, sitting proudly with its chest out',
      'a lioness with a long tufted tail nuzzling a small cub that sits between her front paws',
      'a male lion with a full mane resting on its belly with its front paws crossed and its head held high',
      'a young lion with a short spiky mane crouching to play, front paws stretched forward and tail up in the air',
      'a lion head with a mane spreading out all around it like the rays of a sun, with a calm friendly face',
      'a sitting male lion with a big mane yawning widely with its eyes closed',
      'two lion cubs with tufted tails playing, one pouncing on the tail of the other',
      'a friendly cartoon lion with a mane of big round curls, standing on its back legs and waving one paw'
    ],
    sceny: SCENY.sawanna, grubosc: DLA_DZIECKA, format: 'pion'
  },
  // TYGRYSY (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 13 z 50). Strona celuje w „tygryska" (H2 i FAQ mówią o małym tygrysku),
  // a galeria to głównie słodki tygrysek siedzący albo stojący, rzadziej dorosły tygrys
  // w marszu, sama głowa, tygrysek w dżungli albo na łące. Stąd 7 z 12 wariantów to
  // młode, a strona obiecuje „realistyczne i słodkie" — dorosłe są w 3, 4, 6, 9.
  //
  // Tygrys ma jedną sylwetkę, więc oś wariantu to WIEK i POZA (jak u pandy i lwa).
  // Poz leżących na boku nie ma; jedyna leżąca (9) jest „na brzuchu z głową w górze".
  //
  // KOTWICA: PASKI — bez nich tygrys to lew bez grzywy albo kot, a obie kategorie są
  // w serwisie. RYZYKO CZERNI: paski to jedyna cecha, a model lubi je zalewać (obecne
  // liście 21 i 45 mają lite czarne pręgi). Dlatego wszędzie stoi `outlined stripes` —
  // twierdzenie, nie zakaz. Jeśli seria wyjdzie czarna, winny będzie ten wybór słowa,
  // nie styl. Nigdzie nie ma „mane" (lew) ani „spots" (lampart; obecny liść 1 to
  // w rzeczywistości lampart z lodem).
  'zwierzeta/tygrysy': {
    warianty: [
      'a baby tiger cub with a big round head, round ears, oversized paws and outlined stripes, sitting with its head tilted',
      'a tiger cub with outlined stripes walking with one front paw lifted and its long tail curled up',
      'a big adult tiger with outlined stripes and thick cheek fur, walking in profile with its long tail curved behind',
      'a tiger with outlined stripes roaring with its mouth wide open and its head raised',
      'a tiger head seen from the front with round ears, fluffy cheek fur, long whiskers and outlined stripes on its forehead',
      'a mother tiger with outlined stripes nuzzling a small cub that sits between her front paws',
      'two tiger cubs with outlined stripes playing, one pouncing on the tail of the other',
      'a tiger cub with outlined stripes crouching to play, front paws stretched forward and tail up in the air',
      'a tiger with outlined stripes resting on its belly with its front paws crossed and its head held high',
      'a friendly cartoon tiger with outlined stripes standing on its back legs and waving one paw',
      'a tiger cub with outlined stripes sitting and licking an ice cream cone held in its front paws',
      'a tiger cub with outlined stripes reaching up with one paw toward a butterfly'
    ],
    sceny: SCENY.dzungla, grubosc: DLA_DZIECKA, format: 'pion'
  },
  // PANDY (Delfina, 2026-11-14).
  //
  // Panda to jedno ciało i jedna sylwetka — rasą ani budową się jej nie zróżnicuje.
  // Oś wariantu to POZA I CZYNNOŚĆ, czyli to, z czego panda jest znana: siedzi i je
  // bambus, obejmuje pień, trzyma się za stopy, wygląda zza kłody. Wszystkie pozy są
  // SIEDZĄCE, STOJĄCE albo WSPINAJĄCE — leżących nie ma świadomie (króliczki: flop
  // i sploot wyszły do góry nogami; whimsy ich nie zna), choć panda na plecach sama się
  // prosi. Dwa warianty mają drugą pandę (4 i 9) — to kosztuje, ale mama z maluchem
  // to obrazek, którego w tej kategorii nie może zabraknąć.
  //
  // KOTWICA: `eye patches` w każdym wariancie. To jedyna cecha, której nie ma żaden
  // kuzyn — a kuzyni czekają w rejestrze tuż obok: `zwierzeta/mis`, `niedzwiedzie`.
  // Panda bez łat wokół oczu to po prostu miś.
  //
  // RYZYKO CZERNI — największe w dotychczasowych kategoriach. Łaty, uszy i łapy pandy
  // są czarne Z DEFINICJI, a nie z umaszczenia jak u kota. Pod whimsy i V4 precise
  // ciemne partie wychodziły dotąd konturem (koty, kot halloweenowy), ale „Line art"
  // i minimalist zaleją je na pewno. Nie walczę z tym w prompcie (zasada: walka z czernią
  // = walka z jakością); jeśli trzon wyjdzie czarny, dogrywka dostanie twierdzenie
  // w stylu pola `biale`: „white ears, white eye patches drawn as outlines".
  //
  // Tytuł strony celuje w „kolorowanki pandy" (zmierzone 0), a ruch niesie „kolorowanka
  // panda" (745) — patrz Faza 0 w skillu. To sprawa tytułu, nie promptów.
  'zwierzeta/pandy': {
    warianty: [
      'a sitting panda with big round eye patches, holding a bamboo stalk in both paws and chewing it',
      'a baby panda with big round eye patches, an oversized head and short legs spread out in front',
      'a panda with big round eye patches hugging a thick tree trunk with all four legs, halfway up',
      'a mother panda with big round eye patches sitting with a tiny cub on her lap',
      'a panda with big round eye patches standing upright on its back legs and waving one paw',
      'a panda with big round eye patches wearing a wide cone-shaped straw hat and carrying a basket of bamboo shoots',
      'a panda with big round eye patches peeking over a fallen log with both front paws resting on it',
      'a sleepy panda with big round eye patches sitting with its back against a rock, yawning with its eyes closed',
      'two panda cubs with big round eye patches playing, one climbing onto the back of the other',
      'a panda with big round eye patches walking on all fours with a leafy bamboo twig in its mouth',
      'a panda with big round eye patches sitting and holding one huge leaf over its head like an umbrella',
      'a plump panda with big round eye patches sitting and holding both of its back feet in its front paws'
    ],
    sceny: SCENY.bambusowe, grubosc: DLA_MALUCHA, format: 'pion'
  },

  // ══ PTAKI ══════════════════════════════════════════════════════════════════
  // PTAKI (Delfina, 2026-11-27).
  //
  // Kategoria zbiorcza, więc oś wariantu to GATUNEK — i tu gatunek naprawdę zmienia
  // obrys, inaczej niż rasy kota: bocian to nogi i dziób, jaskółka to widlasty ogon,
  // łabędź to szyja w „S", tukan to dziób wielkości ciała. Dwanaście sylwetek, żadnej
  // pary do pomylenia. Każdy wariant wymienia cechę, po której poznaje się ptaka
  // w samym konturze (dziób / nogi / ogon / szyja), a nie upierzenie.
  //
  // ŚWIADOMIE NIE MA sowy, papugi, flaminga, pingwina ani pawia — każde ma własną
  // kategorię w serwisie (`zwierzeta/sowy`, `papugi`, `flamingi`, `pingwiny`, `pawie`).
  // Opis strony je wymienia („wróble, sowy, flamingi i papugi"), ale tu weszły ptaki,
  // które nie mają gdzie indziej domu: wróbel, bocian, orzeł, koliber, dzięcioł,
  // jaskółka, gołąb, łabędź, tukan, kaczka. Strona obiecuje też bociana, orła
  // z herbu, gołębia pokoju (gałązka w dziobie) i „własne, bajkowe gatunki" (12).
  //
  // KUZYNI: bocian → flaming i czapla (kotwica: PROSTY dziób, flaming ma zagięty);
  // orzeł → papuga, też ma haczykowaty dziób (kotwica: szpony i szerokie skrzydła);
  // tukan → papuga (kotwica: dziób długi jak całe ciało); bajkowy ptak → paw i feniks
  // (stąd trzy pióra w ogonie, nie wachlarz, i ani słowa o ogniu).
  //
  // Wariant 11 to trzy pisklęta, czyli trzy twarze — kosztuje, ale gniazdo z otwartymi
  // dziobami to obrazek, którego w tej kategorii nie może zabraknąć.
  //
  // Czerń: tukan, jaskółka i końce skrzydeł bociana są ciemne z natury. Nie walczę
  // z tym w prompcie (jak przy pandach); jeśli trzon wyjdzie zalany, dogrywka dostanie
  // pole `biale`.
  //
  // Ławka rezerwowych: pelikan (worek pod dziobem), dudek (czub-wachlarz), mewa, czapla.
  'zwierzeta/ptaki': {
    warianty: [
      'a small round sparrow with a short pointed beak and a little tail tilted up, standing on thin legs',
      'a stork with very long thin legs, a long neck and a long straight beak, standing on one leg',
      'an eagle with a hooked beak and big talons, standing with its broad wings spread wide',
      'a tiny hummingbird with a long needle-thin beak, hovering with its wings raised beside one big trumpet flower',
      'a woodpecker with a pointed crest and a long chisel beak, clinging upright to the side of a tree trunk',
      'a swallow in flight with long pointed wings and a deeply forked tail',
      'a plump dove with a small round head and a fan-shaped tail, carrying a leafy olive twig in its beak',
      'a swan with a long S-curved neck and its wings raised high over its back, floating on rippling water',
      'a toucan with a huge curved beak as long as its body, perched on a short branch',
      'a duck with a flat rounded bill and wide webbed feet, waddling with its tail tilted up',
      'three baby birds with wide open beaks sitting together in a round nest of woven twigs',
      'a fairytale songbird with a tiny crown, a curled crest and three long curling tail feathers'
    ],
    sceny: SCENY.ptasie, grubosc: DLA_DZIECKA, format: 'pion'
  },
  'zwierzeta/papugi':    { warianty: [], sceny: SCENY.niebo, grubosc: DEKORACYJNE, format: 'pion' },
  // PAWIE (Delfina, 2026-11-28: „możesz się sugerować grafikami, które są już na stronie").
  //
  // Jeden gatunek, więc oś wariantu to STAN OGONA i POZA — u pawia one zmieniają obrys
  // bardziej niż cokolwiek innego. Dwunastka jest spisana z 49 liści ze stocka:
  //   WACHLARZ OD FRONTU (1, 10, 12) — najczęstszy motyw na stronie;
  //   PROFIL (2, 8, 11) — tren po ziemi, ogon w łuku, szyja w „S" ze spojrzeniem w tył;
  //   INNE POZY (3, 9) — na gałęzi z trenem w dół, w locie;
  //   DLA MALUCHA (4, 5) — pisklę i pękaty paw z pięcioma piórami;
  //   DWA PAWIE W SERCE (6) i SAMO PIÓRO (7) — oba są dziś na stronie.
  //
  // KUZYNI: INDYK (wachlarz od frontu + pękate ciało to dokładnie indyk — słowa
  // „wattle", „plump", „farmyard" nie padają), BAŻANT (długi ogon w profilu), FENIKS
  // (ptak w locie z długim ogonem — ani słowa o ogniu) i KURA. Kotwice pawia, których
  // nie ma żaden z nich: CZUBEK z piórek zakończonych kulkami na głowie i OCZKA na
  // piórach ogona. Każdy wariant z ptakiem wymienia przynajmniej jedną z nich.
  //
  // ŚWIADOME RYZYKO: (5) pękaty paw jest najbliżej indyka — odsiać w selekcji. (6) to dwie
  // twarze. (7) pióro to rzecz, nie ptak: promienie mogą wyjść gęstym sztrychem (tak
  // wygląda liść 48 ze stocka), stąd „smooth curved strands". Oczka na piórach model
  // może zalać czernią — nie walczę z tym w prompcie, odsiew robi selekcja.
  // Pawica z pisklętami wypadła: bez trenu to w obrysie kura.
  'zwierzeta/pawie': {
    warianty: [
      'a peacock facing forward with its tail spread into a huge half-circle fan, every feather ending in a round eye spot, and a little crest of ball-tipped feathers on its head',
      'a peacock in profile with a long slender neck, a little crest on its head and a very long train of eye-spot feathers trailing on the ground behind it',
      'a peacock perched on a tree branch with its long train of eye-spot feathers hanging straight down',
      'a fluffy baby peacock chick with big eyes, a tiny crest of ball-tipped feathers and a small fan of short tail feathers',
      'a cute round cartoon peacock with a little crest and a small fan of five big feathers, each with one large eye spot',
      'two peacocks facing each other with their long necks curved so that together they form a heart shape, their trains sweeping down on both sides',
      'one big peacock feather with a large eye-shaped spot at its tip and smooth curved strands along its stem',
      'a peacock walking in profile with a little crest and its tail raised into a tall arch of eye-spot feathers behind its back',
      'a peacock in flight with its wings spread wide, a little crest on its head and its long train of eye-spot feathers streaming behind',
      'a peacock facing forward with its spread tail shaped like one big heart, every feather ending in a small heart, and a little crest on its head',
      'a peacock standing with its neck in an S curve, looking back over its shoulder, its long train of eye-spot feathers sweeping round in a big curl',
      'a royal peacock wearing a tiny crown, its tail spread into a fan of big teardrop feathers with a flower at the tip of each one'
    ],
    sceny: SCENY.pawie, grubosc: DEKORACYJNE, format: 'pion',
    zestawy: {
      // DLA DOROSŁYCH — ta sama formuła co przy samolotach (styl `doroslyV4`): wariant =
      // sylwetka + RODZAJ WZORU wewnątrz obiektu, scena = ozdobna rama. Paw to jeden
      // z głównych motywów kolorowanek dla dorosłych i na stronie jest ich dziś około
      // dwunastu (zentangle, mandala z wachlarza, pawie w sercu, pióro, witraż).
      // `tagi` jadą przez _manifest.json do frontmattera liścia.
      dorosli: {
        tagi: ['dla-doroslych'],
        warianty: [
          'a peacock facing forward with its tail spread into a huge round fan like a mandala, every feather filled with intricate rosettes, dots and eye spots',
          'a peacock in profile with its body and long trailing train covered in zentangle patterns of scales, waves and spirals',
          'a peacock perched on a branch, its long hanging train filled with paisley shapes and curling floral ornaments',
          'two peacocks facing each other with their necks forming a heart, their feathers filled with lace patterns and tiny flowers',
          'one big peacock feather with a large eye-shaped spot, filled with layered teardrops, dots and fine ornamental bands',
          'a peacock with its neck in an S curve and its train sweeping round in a big curl, covered in art nouveau leaves and curling vines'
        ],
        sceny: [
          'framed by an oval border of roses and curling leaves',
          'inside a tall arched stained glass window with ornamental panes',
          'surrounded by a wreath of stylized flowers, each petal filled with a different pattern',
          'in front of a large sun made of layered petals and rays',
          'on a background of decorative swirls, dots and tiny flowers',
          'under a garden arch of climbing roses with lace patterns in the leaves'
        ]
      }
    }
  },
  // FLAMINGI (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 12 z 48). Tam są: flaming na jednej nodze w wodzie z palmami w tle (FAQ
  // mówi to samo: „stojące w wodzie, odpoczywające na jednej nodze, w egzotycznym
  // otoczeniu"), słodki bajkowy flaming z wielkim okiem, flaming wśród tropikalnych
  // drobiazgów (ananas, monstera, kwiaty), flaming ze wzorem na skrzydle (dla starszych)
  // i kilka arkuszy, gdzie flaming jest jednym z pięciu zwierzaków (tych nie odtwarzam).
  //
  // Flaming ma jedną sylwetkę, więc oś wariantu to POZA: jedna noga, rozłożone skrzydła,
  // szyja w dół do wody, lot, sen z głową na grzbiecie, para z szyjami w serce, gniazdo.
  // KOTWICA: `long S-curved neck` albo `bent beak` w każdym wariancie — bez tego flaming
  // to bocian albo czapla (`zwierzeta/ptaki` ma bociana na jednej nodze).
  // Dmuchane koło-flaming (12) to motyw wakacyjny, którego w galerii nie widziałam —
  // dodany świadomie, bo „flaming" to dla dzieci także basenowa zabawka.
  // `brzeg` odpadł: jego sceny mają czasowniki („wading", „standing on one leg").
  'zwierzeta/flamingi': {
    warianty: [
      'a flamingo with a long S-curved neck and a thick bent beak, standing on one long thin leg with the other leg folded up',
      'a baby flamingo chick with a round fluffy body, a short bent beak, big eyes and short legs',
      'a flamingo with a long S-curved neck and a bent beak, standing with both wings spread wide open',
      'a flamingo on long thin legs bending its long neck all the way down, its bent beak touching the water',
      'two flamingos facing each other with their bent beaks touching, their long curved necks forming a heart shape',
      'a sleeping flamingo standing on one leg with its long neck curled back and its head resting on its feathers',
      'a mother flamingo with a long S-curved neck leaning down to a small fluffy chick standing beside her legs',
      'a flamingo in flight with its wings spread, its long neck stretched forward and its long legs trailing straight behind',
      'a friendly cartoon flamingo with a long S-curved neck wearing round sunglasses and a flower garland',
      'a flamingo with a long curved neck and a bent beak sitting on a round mound nest with one egg beside it',
      'a decorative flamingo with a long S-curved neck and big simple patterns of petals, scallops and dots on its wing and body',
      'an inflatable flamingo swim ring with a round ring body, a tall curved neck and a bent beak'
    ],
    sceny: SCENY.flamingowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // PINGWINY (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 12 z 48). Tam króluje pucołowaty bajkowy pingwinek: w czapce z pomponem,
  // w szaliku, w czapce Mikołaja, z sercem, z rozłożonymi skrzydełkami na krze, przy
  // bałwanku. Obok kilka pingwinów „przyrodniczych" i rodzina pingwinów cesarskich
  // z czarnymi głowami. Strona mówi „edukacyjne", „poznaj gatunki", „proste wzory od
  // 3. roku życia" — stąd cesarski z pisklęciem (4) i skalny z czubem (10).
  //
  // Pingwin ma jedną sylwetkę, więc oś wariantu to STRÓJ/REKWIZYT i POZA.
  // KOTWICA: `penguin` + `flippers` + `outlined belly patch`.
  // RYZYKO CZERNI — jak u pandy: grzbiet i głowa pingwina są czarne Z DEFINICJI (obecny
  // liść 45 ma lite czarne głowy). Przy tygrysach „outlined stripes" zadziałało (5/5
  // obejrzanych czystych), więc tu analogicznie stoi „outlined belly patch": model
  // dostaje granicę brzucha do narysowania kreską zamiast pleców do zalania.
  // Wariant 3 (ślizg na brzuchu) to poza leżąca — whimsy ich nie lubi, ale to obrazek,
  // z którego pingwin jest znany; odsiać w selekcji, jeśli wyjdzie do góry nogami.
  // `brzeg` odpadł: trzciny, lilie wodne i „standing on one leg" to świat czapli.
  'zwierzeta/pingwiny': {
    warianty: [
      'a chubby baby penguin with a big round head, a small beak, short flippers and a round outlined belly patch, standing with its flippers out',
      'a penguin with a round outlined belly patch wearing a knitted hat with a pompom and a long scarf',
      'a penguin sliding on its belly across the ice with its flippers stretched back and its feet up behind',
      'a tall emperor penguin with a long slim beak and an outlined belly patch, standing upright with a small fluffy chick resting on its feet',
      'a penguin with a round outlined belly patch waddling with its flippers spread wide and one foot lifted',
      'two penguins facing each other with their beaks touching and a small heart above them',
      'a penguin with a round outlined belly patch holding a fish in its beak',
      'a penguin on ice skates with its flippers out for balance and a scarf flying behind',
      'a penguin with a round outlined belly patch standing beside a small snowman with a carrot nose',
      'a rockhopper penguin with a tuft of spiky feathers on its head, hopping with both feet off the ground',
      'a penguin with a round outlined belly patch hugging a big heart with both flippers',
      'a penguin with a round outlined belly patch wearing a Santa hat and holding a wrapped gift box with a bow'
    ],
    sceny: SCENY.polarne, grubosc: DLA_MALUCHA, format: 'pion'
  },

  // ══ WODNE ══════════════════════════════════════════════════════════════════
  'zwierzeta/ryby': {
    warianty: [
      'a fish with wide flowing fan-shaped fins',
      'a round pufferfish with short spines',
      'a flat angelfish with tall pointed fins',
      'a long slender eel-like fish with a wavy body',
      'a fish with a forked tail and large round eye',
      'a seahorse with a curled tail and ridged back',
      'a clownfish with broad banded stripes drawn as outlines',
      'a fish with trailing whisker-like barbels',
      'a fish with a tall spiny dorsal fin',
      'a tiny fish with an oversized head',
      // Dwa ostatnie wymienione 2026-11-11 (Delfina, przegląd przed serią). Wypadły:
      // „overlapping scales drawn as thin outlines" — łuska to deseń, nie obrys, więc whimsy
      // dałby generyczną rybę, a gęsta łuska to setka drobnych pól; oraz „a pair of fish" —
      // to poza, nie wariant, i druga twarz do zepsucia. Weszły dwie rzeczy, które strona
      // obiecuje w opisie („rekiny, błazenki i bajkowe rybki"), a których w dwunastce nie
      // było: złota rybka z bajki i mały rekin. Rekin celowo „small friendly" i bez zębów
      // w opisie — pełne rekiny mają własną kategorię `zwierzeta/rekiny`.
      'a fairytale goldfish with a tiny crown and a long flowing veil tail',
      'a small friendly shark with a pointed dorsal fin and a crescent tail'
    ],
    sceny: SCENY.woda, grubosc: DLA_DZIECKA, format: 'poziom'
  },

  'zwierzeta/rekiny': { warianty: [], sceny: SCENY.woda, grubosc: DLA_DZIECKA, format: 'poziom' },
  'zwierzeta/zabki':  { warianty: [], sceny: SCENY.woda, grubosc: DLA_MALUCHA, format: 'pion' },

  // ══ OWADY ══════════════════════════════════════════════════════════════════
  // Motyle: oś wariantu to KSZTAŁT SKRZYDŁA, nie deseń na nim. Style zabawkowe gubią wszystko
  // poniżej poziomu sylwetki (jaszczurki: „fringed eyebrows" i „smooth glossy" dały tego samego
  // generycznego gadzika), a deseń jest właśnie tam. Zaokrąglone, jaskółczy ogon, wąskie
  // szpiczaste, ząbkowane, złożone pionowo, malutkie przy grubym odwłoku — to sześć różnych
  // obrysów. Gąsienica, poczwarka i para motyli dokładają trzy kolejne.
  //
  // Trzy warianty przepisane 2026-08-02, każdy z innego powodu:
  //  1 i 4 — WYLECIAŁY dopiski „patterned in thin outlines" i „drawn as outlines". To resztki
  //    po walce z czernią wbudowanego stylu „Line art". Przy stylach panelowych ta pułapka NIE
  //    wraca (koty na whimsy: pręgi i łaty rysowane konturem, nie zamalowywane), a zasada brzmi
  //    „walka z czernią = walka z jakością" — te słowa nie robią już nic poza zjadaniem promptu.
  //  8 — „a lacy see-through wing pattern" to deseń, czyli dokładnie ta oś, której whimsy nie
  //    utrzyma. Zastąpione PODZIAŁEM skrzydła grubymi żyłkami: to struktura widoczna w obrysie,
  //    a przy okazji duże zamknięte pola, czyli lepszy materiał i do kredki, i do flood filla.
  'zwierzeta/motyle': {
    warianty: [
      'a butterfly with very broad rounded wings and a small narrow body',
      'a butterfly with long trailing swallowtail points',
      'a butterfly with narrow pointed wings and long antennae',
      'a butterfly with one large round eyespot on each wing',
      'a butterfly with scalloped wing edges',
      'a moth with feathery comb-like antennae',
      'a butterfly with its wings folded upright together',
      'a butterfly with wings divided into large open panes by thick veins',
      'a butterfly with tiny wings and a plump body',
      'a caterpillar with a segmented ringed body',
      'a butterfly emerging beside an open chrysalis',
      'two butterflies with wings overlapping'
    ],
    // `laka`, nie `ogrod`: sześć scen ogrodu na serię 48 sztuk dałoby osiem powtórzeń każdej,
    // a `ogrod` ma w dodatku ul, który przy motylu przywołuje pszczołę.
    sceny: SCENY.laka, grubosc: DEKORACYJNE, format: 'pion'
  },

  // PSZCZOŁY (Delfina, 2026-11-14).
  //
  // Pszczoła to jedno małe ciało — sylwetką gatunku się jej nie zróżnicuje (inaczej niż
  // psa czy dinozaura). Oś wariantu to więc ROLA I REKWIZYT widoczny w obrysie: korona
  // królowej, wiaderko, kwiat na ramieniu, łyżka, kulki pyłku, para, trójka w locie.
  // Dwa warianty różnią się samą budową (pękaty trzmiel, maluch z wielką głową), a jeden
  // (11) jest przyrodniczy — rozłożone skrzydła i sześć nóg — bo strona obiecuje „proste
  // i szczegółowe wzory" oraz naukę przyrody, a jedenaście bajkowych pszczółek tego nie da.
  //
  // SĄSIEDZI: `zwierzeta/motyle` (ta sama łąka), `zwierzeta/biedronki` (ta sama pula
  // `ogrod` w rejestrze) i OSA, której w serwisie nie ma, ale jest w modelu. Żaden wariant
  // nie ma słów „stinger", „wasp" ani „thin waist"; ciało jest zawsze „round" albo „plump",
  // bo osa jest smukła. Świat pszczoły (ul, plaster, miód) siedzi w puli `pasieka`.
  //
  // NIE MA MISIA. Miś z garnkiem miodu to cudza, bardzo znana postać — ani w wariantach,
  // ani w scenach nie pojawia się niedźwiedź, a miód stoi w beczce i w plastrze, nie
  // w garnku z napisem.
  //
  // RYZYKO CZERNI: paski pszczoły to dla modelu partia z natury ciemna, jak grzywa konia.
  // Pod stylami panelowymi wychodziły dotąd konturem (koty: pręgi nie zaczernione), ale
  // w „Line art" i minimalist mogą być lite — widać to od razu w galerii.
  'zwierzeta/pszczoly': {
    warianty: [
      'a plump round honey bee with a striped body, two rounded wings and curly antennae',
      'a bumblebee with a very big fuzzy round body and tiny wings',
      'a queen bee with a long striped body wearing a small crown',
      'a bee with a round striped body carrying a little bucket full of honey',
      'a little baby bee with an oversized head, a tiny round body and very small wings',
      'a bee with a round striped body carrying a big flower over its shoulder',
      'two bees with round striped bodies flying side by side',
      'a bee with a round striped body and fat round balls of pollen on its back legs',
      'a sitting bee with a round striped body holding a big spoon dripping with honey',
      'a smiling bee with a round striped body wearing a little bow tie and waving',
      'a honey bee with its four wings spread flat, a body in three clear segments and all six legs showing',
      'three little bees flying in a row and leaving a looping dotted trail'
    ],
    sceny: SCENY.pasieka, grubosc: DLA_MALUCHA, format: 'pion'
  },
  'zwierzeta/biedronki':  { warianty: [], sceny: SCENY.ogrod, grubosc: DLA_MALUCHA, format: 'pion' },

  // ══ PREHISTORIA ════════════════════════════════════════════════════════════
  // PRZEPISANE ze starego wzorca jednoosiowego — poprzednio warianty były nazwami
  // gatunków wymieszanymi z ujęciami kamery ("stegosaurus side view").
  'zwierzeta/dinozaury': {
    // Dwanaście gatunków dobranych tak, żeby KAŻDY był rozpoznawalny po samym obrysie —
    // to ta sama zasada, która zadziałała przy jaszczurkach. Nie ma tu tyranozaura:
    // ma własną kategorię (zwierzeta/t-rex, 51 liści), więc wpuszczenie go tutaj
    // zjadałoby jej sens i dublowało najbardziej oczywisty kształt.
    warianty: [
      'a long-necked brachiosaurus with a tiny head reaching up high',
      'a stegosaurus with a double row of tall plates and a spiked tail',
      'a triceratops with three horns and a wide bony neck frill',
      'an ankylosaurus with an armoured knobbly back and a heavy club tail',
      'a spinosaurus with a tall sail on its back and a long narrow snout',
      // Grzebień wypadł nieczytelnie we WSZYSTKICH trzech stylach naraz, więc to wada
      // promptu, nie stylu — "tube crest" model rozumiał jako fakturę głowy. Stąd
      // porównanie do rogu: daje kształt, a nie nazwę anatomiczną.
      'a parasaurolophus with a long hollow crest sweeping back from its skull like a curved horn',
      'a pachycephalosaurus with a thick domed skull ringed with knobs',
      'a therizinosaurus with enormous curved claws on its front limbs',
      'a dilophosaurus with two thin crests standing on its head',
      'a pteranodon with wide leathery wings and a long backward crest',
      'a velociraptor with a raised sickle claw and a stiff feathered tail',
      'a round-bellied hatchling climbing out of a cracked egg'
    ],
    sceny: SCENY.prehistoria, grubosc: DLA_DZIECKA, format: 'poziom'
  },

  'zwierzeta/t-rex': { warianty: [], sceny: SCENY.prehistoria, grubosc: DLA_DZIECKA, format: 'poziom' },

  // ══ FANTASY ════════════════════════════════════════════════════════════════
  // PRZEPISANE. Ekosystem tematu wchodzi SCENĄ (tęcza, gwiazdy, zamek), a nie
  // doklejaniem "with stars around" do każdego wariantu — inaczej gwiazdy byłyby
  // na wszystkich dwunastu i przestałyby cokolwiek różnicować.
  // Jednorożce: KAŻDY z dwunastu wariantów wymienia SPIRALNY RÓG. To nie jest powtórka
  // przez nieuwagę, tylko ta sama kotwica, którą przy kombajnach był heder (6/6 poprawnych
  // maszyn po poprawce). Sąsiadem jednorożca jest koń, a koniki to osobna kategoria tego
  // samego serwisu — wariant bez rogu w opisie da po prostu konia. Stara wersja tej listy
  // wymieniała róg tylko w jednej pozycji na dwanaście.
  // Druga oś to `SCENY.tecza`, gdzie każda scena też niesie rekwizyt spoza stajni.
  //
  // Odrzucone jako zbyt subtelne dla stylów zabawkowych — te gubią wszystko poniżej
  // poziomu sylwetki (jaszczurki: „fringed eyebrows" dało generycznego gadzika):
  // gwiazdka na czole (to w dodatku umaszczenie, a plamy model zamalowuje) i „delikatna
  // korona między uszami".
  'fantasy/jednorozce': {
    warianty: [
      'a unicorn with a long spiral horn and a mane flowing in waves down its neck',
      'a chubby baby unicorn with stubby legs, an oversized head and a short blunt horn',
      'a unicorn with a spiral horn and big feathered wings spread wide',
      'a unicorn with a spiral horn and its mane braided into one thick plait with ribbons',
      'a unicorn with a spiral horn rearing up on its hind legs, mane streaming back',
      'a unicorn with a spiral horn and a very long tail sweeping along the ground',
      'a unicorn with a spiral horn lying down with its legs folded under it',
      'a unicorn with a spiral horn and a mane falling in broad rainbow stripes',
      'a unicorn with a spiral horn and a thick garland of flowers round its neck',
      'a unicorn with a spiral horn and a tiny foal with a bud horn beside it',
      'a unicorn with a spiral horn and a short curly mane in tight ringlets',
      'a unicorn with a spiral horn mid-leap with all four hooves off the ground'
    ],
    biale: 'white mane, white tail, white hooves',
    sceny: SCENY.tecza, grubosc: DEKORACYJNE, format: 'pion'
  },

  // Smoki: KAŻDY wariant wymienia ROGI. Ta sama kotwica co heder przy kombajnach i róg
  // przy jednorożcach, ale tu sąsiad jest najgroźniejszy z dotychczasowych, bo są to DWIE
  // istniejące kategorie serwisu: `zwierzeta/dinozaury` i `zwierzeta/jaszczurki`.
  //
  // Stara lista zderzała się z dinozaurami w czterech miejscach na dwanaście:
  //   „a row of ridged spines down its back"  → stegozaur ma podwójny rząd płyt
  //   „wide bat-like wings spread out"        → pteranodon ma błoniaste skrzydła
  //   „a fan-shaped crest behind its head"    → dilofozaur i parazaurolof mają grzebienie
  //   „a horned dragon"                       → triceratops ma trzy rogi
  // Sama cecha nie wystarczała, bo każdą z nich dinozaur też ma. Dopiero POŁĄCZENIE
  // rogów ze skrzydłami błoniastymi jest wyłącznie smocze — żaden dinozaur nie jest
  // skrzydlatym czworonogiem. Wariant 2 nie ma skrzydeł, więc niesie drugą wyłączność:
  // wąsy i rogi jak poroże, czyli smok wschodni, którego z gadem nie da się pomylić.
  //
  // Warianty różnicuje wyłącznie SYLWETKA — style zabawkowe gubią wszystko poniżej niej.
  'fantasy/smoki': {
    warianty: [
      'a plump baby dragon with a big round head, tiny horn buds and oversized membrane wings',
      'a long serpentine dragon with no wings, a whiskered snout and antler-like horns',
      'a four-legged dragon with curled ram-like horns and wide membrane wings spread out',
      'a dragon with swept-back horns and a very long neck held in a high curve',
      'a dragon hatchling with soft nubbin horns climbing out of a cracked egg',
      'a horned dragon curled into a tight spiral with its tail resting over its snout',
      'a dragon with two curved horns and a wide fan of skin framing its head',
      'a stocky dragon with short horns, a round belly and stubby wings too small to fly',
      'a dragon with tall straight horns and a long tail ending in an arrow-shaped tip',
      'a dragon with two slim horns, a slender neck and broad feathered wings',
      'a dragon with horns lowered, rearing on its hind legs with membrane wings raised high',
      'a two-headed dragon with a pair of horns on each head and one set of membrane wings'
    ],
    sceny: SCENY.smocze, grubosc: DEKORACYJNE, format: 'pion'
  },

  // Wróżki: PIERWSZA kategoria z postacią ludzką. Dwie rzeczy działają tu inaczej niż
  // przy zwierzętach i maszynach.
  //
  // 1. WŁOSY TO NOWE CZARNE ŁATY. Długa rozpuszczona fryzura to dla modelu jedna wielka
  //    ciemna plama — ten sam mechanizm, przez który poległy koty w pierwszym podejściu.
  //    Dlatego dziesięć z dwunastu wariantów ma włosy zamknięte w OKREŚLONYM KSZTAŁCIE:
  //    bob, warkocz, kucyki, upięte loki, krótkie, pod czapką albo kapturem. To nie jest
  //    ubóstwo pomysłu, tylko ta sama zasada co „white mane" przy koniach — dać modelowi
  //    kontur do narysowania zamiast masy do wypełnienia.
  //
  // 2. SĄSIADEM JEST MOTYL, nie inna wróżka. `zwierzeta/motyle` ma 91 liści w serwisie,
  //    a same skrzydła to opis motyla. Wyłączna jest dopiero POSTAĆ ze skrzydłami, dlatego
  //    każdy wariant zaczyna się od „a tiny fairy" — i słowo „tiny" niesie drugą robotę:
  //    trzyma skalę, bez której wyjdzie zwykła dziewczynka z doczepionymi skrzydłami.
  //
  // Oś sylwetki to KSZTAŁT SKRZYDEŁ (ważka, ćma, płatki, liść, wachlarz) plus jeden
  // element ubioru. Wariant 10 to chłopiec — kategoria nie ma być wyłącznie dziewczęca.
  //
  // 3. `full body fills the frame` W KAŻDYM WARIANCIE — dopisane po pilocie (12 szt.).
  //    Diagnoza z materiału: im mniejsza postać w kadrze, tym gorsza twarz. Przy dużej
  //    figurze oczy wychodziły ze źrenicami i rzęsami, przy małej jako puste owale,
  //    a ramiona kończyły się bez dłoni. To nie jest instrukcja dla operatora kamery,
  //    tylko fraza, której generator używa od zawsze w stałej KONTUR — tu musi stać
  //    w wariancie, bo `--goly` nie wysyła KONTUR w ogóle.
  //    UWAGA na napięcie z „tiny": „tiny" opisuje skalę W ŚWIECIE, „fills the frame"
  //    kadrowanie. Skalę trzymają dodatkowo sceny, gdzie rekwizyt jest większy od postaci.
  'fantasy/wrozki': {
    warianty: [
      'a tiny fairy with four long narrow dragonfly wings and short bobbed hair, full body fills the frame',
      'a tiny fairy with two broad rounded wings and a dress made of flower petals, full body fills the frame',
      'a tiny fairy with leaf-shaped wings and one long thick braid down her back, full body fills the frame',
      'a tiny fairy with soft rounded moth wings and a fluffy collar round her neck, full body fills the frame',
      'a tiny fairy with pointed leaf wings, a pointed hood and curled-toe shoes, full body fills the frame',
      'a tiny fairy with wings like a fanned-out flower and a very long trailing skirt, full body fills the frame',
      'a tiny fairy with small round wings, a round face and pigtails standing out sideways, full body fills the frame',
      'a tiny fairy with tall narrow wings held upright and a wand with a star on the tip, full body fills the frame',
      'a tiny fairy with wings and curly hair piled high, sitting with her knees drawn up, full body fills the frame',
      'a tiny fairy boy with pointed wings, cropped hair and a belted tunic, full body fills the frame',
      'a tiny fairy with wings and a hat made from an upturned flower, full body fills the frame',
      'a tiny fairy with wings and a hooded cloak, carrying a small round lantern, full body fills the frame'
    ],
    sceny: SCENY.wrozkowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // Syrenki: druga kategoria z postacią LUDZKĄ, więc obowiązują obie lekcje z wróżek —
  // włosy zamknięte w kształcie i `full body fills the frame` w każdym wariancie.
  //
  // SĄSIAD JEST TU POTRÓJNY i wszyscy trzej istnieją w serwisie albo czekają w rejestrze:
  //   `zwierzeta/ryby`   — sam ogon z płetwą to opis ryby
  //   `fantasy/wrozki`   — drobna postać z ozdobami; słowo „wings" przywołałoby ją wprost
  //   `ksiezniczki`      — dziewczynka w stroju; „gown", „crown" i „shoes" należą do niej
  // Kotwicą jest samo słowo `mermaid` i NIC PONADTO. Pierwsza wersja tej listy powtarzała
  // `fish tail` we wszystkich dwunastu wariantach, przez analogię do hedera przy kombajnach.
  // Jakub to zakwestionował i miał rację — analogia nie trzyma w obie strony:
  //   • heder był potrzebny, bo słowo „kombajn" NIE wystarczało, model i tak dawał traktory.
  //     Tymczasem „mermaid" to jedno z najlepiej wyuczonych pojęć w modelach graficznych,
  //     a rybi ogon należy do DEFINICJI tego słowa, nie jest jego detalem.
  //   • „fish" to słowo należące do SĄSIADA. Odganialiśmy rybę, wstawiając token „ryba"
  //     do każdego promptu — dokładnie ten mechanizm, przed którym ostrzega rozdział 4.
  // Ogon jest nadal opisany w każdym wariancie, ale wyłącznie jako KSZTAŁT (oś sylwetki),
  // nigdy jako gatunek. Z tego samego powodu wypadł „seahorse tip" — konik morski jest
  // wariantem w `zwierzeta/ryby`, więc przywoływałby tamtą kategorię.
  //
  // Korony nie ma nigdzie: syrenka w koronie to księżniczka z ogonem, a to osobna
  // kategoria. Zamiast niej opaska z muszli, spinka i sznur pereł.
  //
  // Oś sylwetki to KSZTAŁT OGONA (wachlarz, welon, spirala, widelec, czubek jak u konika
  // morskiego, krótki dziecięcy) plus fryzura o określonym obrysie. Whimsy gubi wszystko
  // poniżej poziomu sylwetki — przy jaszczurkach „fringed eyebrows" dało generycznego gadzika
  // — więc żaden wariant nie różnicuje się fakturą łusek ani wzorem na płetwie.
  //
  // POZY LEŻĄCE ODPADŁY ŚWIADOMIE. Przy króliczkach flop i sploot wyszły jako zwierzę do góry
  // nogami albo od tyłu; whimsy ich nie zna. Ogon układa się więc w spiralę i w łuk (warianty
  // 4 i 12), czyli pionowo, bo takie pozy przechodziły.
  //
  // Wariant 5 to chłopiec, tak samo jak dziesiąty u wróżek — kategoria nie ma być wyłącznie
  // dziewczęca. Stąd też sceny w `morskie` są bez zaimków.
  //
  // ── WNIOSKI Z SELEKCJI 48/72 (2026-08-04) — do przepisania przed następną serią ──
  //
  // 1. MASA CIAŁA NIE JEST OSIĄ SYLWETKI PRZY POSTACI LUDZKIEJ. Wariant 9 („a plump
  //    mermaid… a round face") i 2 („a chubby little mermaid child") wzięły się stąd,
  //    że u jednorożców i smoków tusza świetnie różnicuje obrys — „a chubby baby unicorn",
  //    „a stocky dragon with a round belly". Przeniesione na człowieka czyta się zupełnie
  //    inaczej i Jakub zgłosił to sam. Przy dziecku (wariant 2) jeszcze uchodzi, bo to
  //    trop bobasa; przy dorosłej postaci nie. Whimsy dodatkowo zaokrągla wszystko,
  //    czego nie musi. Różnicować włosami, kształtem ogona, strojem i rekwizytem.
  //
  // 2. RYBICH CECH NIE DOKLEJAĆ DO LUDZKIEJ POŁOWY. Najsłabszy wariant (11, 2/6) miał
  //    „a tall ridged fin down her back", czyli płetwę grzbietową na ludzkich plecach.
  //    Ogon jest miejscem na wariacje płetw — tors nie jest.
  //
  // 3. DRUGA POSTAĆ W KADRZE KOSZTUJE. Wariant 10 (syrenka z bobasem) i scena z delfinem
  //    poszły po 50%, przy średniej 67%. Każda dodatkowa istota to druga twarz do
  //    zepsucia, a twarze są tu najtrudniejsze — to ta sama lekcja co przy wróżkach.
  //
  // 4. Najlepszy wariant (4, 6/6) to ogon zwinięty w spiralę plus bob. Zwarta sylwetka
  //    i włosy o zamkniętym kształcie — dokładnie to, co miało działać.
  //
  // `biale` wypełnione zgodnie z checklistą: włosy i łuski to dla modelu partie z natury
  // ciemne, dokładnie jak grzywa u koni. Uwaga — `--goly` tego pola NIE wysyła, a przy kotach
  // okazało się, że pod stylami panelowymi problem i tak nie wraca (to była właściwość
  // wbudowanego „Line art"). Pole jest tu na wypadek serii bez `--goly`.
  'fantasy/syrenki': {
    warianty: [
      'a mermaid with a long tail ending in a wide fan-shaped fluke, a shell top and one thick braid, full body fills the frame',
      'a chubby little mermaid child with a short stubby tail, an oversized head and two bunches of hair, full body fills the frame',
      'a mermaid with a long tail trailing veil-like fins, a shell top and hair in a high bun, full body fills the frame',
      'a mermaid with a tail curled into a spiral, a shell top and short bobbed hair, full body fills the frame',
      'a merman boy with a broad strong tail, cropped hair and a belt of shells, full body fills the frame',
      'a mermaid with a tail edged with scalloped frills, a shell top and a wide shell headband, full body fills the frame',
      'a mermaid with a long tail ending in a deeply forked fluke and two long braids, full body fills the frame',
      'a mermaid with a slender tail tapering to a tightly curled tip and hair in a topknot, full body fills the frame',
      'a plump mermaid with a short broad tail, a round face, short curly hair and a small round hand mirror, full body fills the frame',
      'a mermaid with a long tail and a tiny merbaby with a stubby tail beside her, full body fills the frame',
      'a mermaid with a tail and a tall ridged fin down her back, a shell top and a long plait bound with ribbon, full body fills the frame',
      'a mermaid with a long tail curved in a high arc, a strand of pearls and a long ponytail, full body fills the frame'
    ],
    biale: 'white hair, white scales, white tail fin',
    sceny: SCENY.morskie, grubosc: DEKORACYJNE, format: 'pion'
  },
  // ── Trzy kategorie z postacią LUDZKĄ, rozpisane 2026-08-11 pod pakiet powitalny
  // newslettera (nie pod migrację kategorii — materiał ma być EKSKLUZYWNY dla zapisanych,
  // więc do serwisu nie trafia). Obowiązują obie lekcje z wróżek i syrenek: włosy
  // o zamkniętym kształcie, `full body fills the frame` w każdym wariancie, jedna postać
  // w kadrze, i ANI RAZU masa ciała jako oś sylwetki (rozdział 2, wyjątek dla postaci).
  //
  // KSIĘŻNICZKI — sąsiedzi są trzej i wszyscy istnieją w rejestrze:
  //   `fantasy/wrozki`   — słowo „wings" przywołałoby ją wprost
  //   `fantasy/syrenki`  — dlatego tam świadomie NIE ma korony; tu jest jej miejsce
  //   `fantasy/elfy`     — „pointed ears" należą do nich
  // Kotwicą jest `princess` + suknia + korona. Oś sylwetki to KSZTAŁT SUKNI (dzwon,
  // tren, klosz, wąska prosta, falbany) plus fryzura o zamkniętym obrysie.
  // Wariant 4 to chłopiec, tak samo jak u wróżek i syrenek.
  //
  // ── PRZEPISANE 2026-11-14 pod migrację kategorii (Delfina: „dokładne, ciekawe") ──
  // Pierwsza dwunastka (pakiet newslettera, w historii gita) to było dwanaście razy
  // „księżniczka STOI w sukni" — różniły je kołnierz, rąbek i guziki, czyli detale
  // poniżej poziomu sylwetki, które whimsy gubi (jaszczurki: 12 wariantów → 5
  // rozróżnialnych). Do tego „lace collar" (koronka = gęsty sztrych) i „velvet cloak"
  // (aksamit = token ciemnej tkaniny).
  //
  // Wzorzec wzięty z `fantasy/elfy` → zestaw `szczegolowe`: w selekcji elfów poszło z niego
  // 11 sztuk na 12, więc długi, warstwowy opis się broni. Każdy wariant to ROLA rozpisana
  // na cztery warstwy: fryzura o zamkniętym obrysie + korona, krój sukni, rekwizyt,
  // CZYNNOŚĆ. To czynność robi tu różnicę — dyga, wiruje, czyta, trzyma żabę — bo daje
  // inną pozę, a nie tylko inną sukienkę.
  //
  // Trzy księżniczki są z innych stron świata i pór roku (zimowa w futrze, w kimonie,
  // w sari): krój stroju zmienia obrys mocniej niż jakikolwiek kołnierz.
  // Baśnie są tu tylko jako TROP z domeny publicznej (żaba w koronie, bardzo długi
  // warkocz) i nigdy w zestawie cech, który składałby się na cudzą filmową postać:
  // żadnego pantofelka, lodowej magii ani róży pod kloszem.
  //
  // Druga istota w kadrze kosztuje (syrenki: 50% przy średniej 67%), więc są tylko dwie
  // i obie bez ludzkiej twarzy: miś (3) i żaba (7). Bez masy ciała, bez „wings", „tiny",
  // „wand" (wróżka) i „pointed ears" (elf).
  'ksiezniczki': {
    warianty: [
      'a princess with hair in a high bun under a small pointed crown, wearing a wide bell-shaped ball gown with puffed sleeves, long gloves and a big bow at the back, holding the skirt out with both hands in a curtsey, full body fills the frame',
      'a princess with one long thick braid over her shoulder and a narrow tiara with a heart-shaped gem, wearing a gown with a long trailing train and a row of bows down the front, twirling with one arm raised, full body fills the frame',
      'a little girl princess with hair in two coiled buns and a crown slightly too big for her head, wearing a short flared dress with puffed sleeves and a wide sash, hugging a teddy bear that wears a small crown, full body fills the frame',
      'a young prince with short cropped hair under a slim crown, wearing a short cape clasped with a round brooch, a belted tunic with a row of buttons and tall boots, bowing with one hand on his chest, full body fills the frame',
      'a princess with a short bob under a crown of flowers, wearing a dress with a layered ruffled skirt and a ribbon belt, sitting on a big tasselled cushion with an open storybook on her lap, full body fills the frame',
      'a brave princess with hair in a tight bun under a small crown, wearing a riding dress with a short cape and tall boots, holding up a wooden sword and a round shield with a heart on it, full body fills the frame',
      'a princess with a crown braid wound around her head and a small crown on top, wearing a gown with a wide round collar and a scalloped hem, kneeling and holding a frog with a small crown on her open palms, full body fills the frame',
      'a winter princess with a long ponytail under a tall pointed crown, wearing a long cape with fur trim over a gown with a high collar, both hands tucked into a round fur muff, full body fills the frame',
      'a princess with hair pinned up in a round knot with two long hairpins and a flower, wearing a long kimono with wide hanging sleeves and a broad sash tied in a big bow at the back, holding an open folding fan, full body fills the frame',
      'a princess with two long braids and a crown of roses, wearing a gown with a skirt of overlapping petals and short puffed sleeves, carrying a basket full of roses, full body fills the frame',
      'a princess with one enormously long braid tied with bows trailing on the ground and a small tiara, wearing a simple gown with a ribbon-laced bodice and bell sleeves, holding a hairbrush, full body fills the frame',
      'a princess with a long plait and a jewelled headpiece with a drop on the forehead, wearing a sari draped over one shoulder with a patterned border and a row of bangles on each arm, holding a lotus flower, full body fills the frame'
    ],
    biale: 'white hair, white gown, white crown',
    sceny: SCENY.palacowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // ELFY — najtrudniejszy z trójki, bo sąsiedzi są dwaj i obaj groźni:
  //   `fantasy/wrozki`   — drobna magiczna postać; stąd ZAKAZ słów „wings" i „tiny",
  //                        które w tamtej kategorii są kotwicą
  //   elf Mikołaja       — nie ma go w rejestrze, ale jest w modelu; odganiany przez
  //                        `woodland` / `archer` i kontekst leśno-łuczniczy
  // Kotwicą są `pointed ears` plus rekwizyt z tamtego świata (łuk, kołczan, laska).
  'fantasy/elfy': {
    warianty: [
      'a woodland elf with long pointed ears and a hooded cloak, holding a curved bow, full body fills the frame',
      'an elf archer with pointed ears and a quiver on the back, hair in a long single braid, full body fills the frame',
      'an elf with pointed ears and a circlet of leaves, hair in a high ponytail, holding a wooden staff, full body fills the frame',
      'an elf boy with pointed ears, cropped hair and a belted tunic with a rope belt, full body fills the frame',
      'an elf with pointed ears and a long layered robe with wide sleeves, hands folded, full body fills the frame',
      'an elf with pointed ears and hair in two braids, carrying a round woven basket, full body fills the frame',
      'an elf with pointed ears and a fur-trimmed collar, hair in a short bob, holding a lantern on a chain, full body fills the frame',
      'an elf with pointed ears in a long coat with a wide buckled belt, hair in a topknot, full body fills the frame',
      'an elf with pointed ears and a cape fastened with a round brooch, hair in a crown braid, full body fills the frame',
      'an elf girl with pointed ears in a tunic and leggings, hair in two buns, holding a small harp, full body fills the frame',
      'an elf with pointed ears and a tall collared robe, both hands resting on a long wooden staff, full body fills the frame',
      'an elf with pointed ears in a short cloak with the hood down, hair in a low ponytail, carrying a bundle of arrows, full body fills the frame'
    ],
    biale: 'white hair, white cloak, white tunic',
    sceny: SCENY.magia, grubosc: DEKORACYJNE, format: 'pion',
    // ── Drugi zestaw: --zestaw=szczegolowe (Delfina, 2026-11-11) ──────────────
    // Zamówienie wprost: prompty DŁUŻSZE i bardziej szczegółowe, z dokładnym opisem
    // wyglądu elfa i elfickimi atrybutami. To świadome odejście od zasady „prompt
    // minimalny" z księgi (rozdz. 1) — zakład do sprawdzenia w galerii, nie nowa reguła;
    // dwunastka wyżej zostaje bez zmian.
    // Każdy wariant to ROLA (łuczniczka, mag, królowa…) rozpisana na cztery warstwy:
    // uszy + włosy, ozdoba głowy, strój z motywem liścia, rekwizyt w dłoniach.
    // Zakazy z nagłówka kategorii obowiązują dalej: żadnych „wings" ani „tiny" (wróżka),
    // żadnych czapek ze szpicem, dzwonków i pasiastych rajstop (elf Mikołaja), żadnej
    // czapki z piórkiem (Robin Hood / Piotruś Pan). Bez masy ciała (postać ludzka) i bez
    // drugiej istoty w kadrze. Sceny własne, leśno-elfickie; bez słów „night"/„moonlit",
    // które model zamienia w czarne niebo.
    zestawy: {
      szczegolowe: {
        warianty: [
          'a graceful woodland elf archer with very long pointed ears and long straight hair down to the waist, wearing a leaf-shaped circlet on the forehead, a hooded cloak with the hood down fastened by a leaf brooch, a belted tunic with leaf embroidery along the hem and tall soft boots, drawing a long curved bow, a quiver of arrows on the back, full body fills the frame',
          'an elf maiden with long pointed ears and wavy hair woven with small flowers and thin braids, wearing a slim tiara with a teardrop gem, a long flowing gown with wide bell sleeves and a belt of twisted vines, playing a small curved harp, full body fills the frame',
          'a young elf prince with long pointed ears and shoulder-length hair tucked behind them, wearing a crown of woven branches and leaves, a long cape with a high collar clasped by a star brooch and an embroidered tunic with a wide belt, resting both hands on a slender sword pointing down, full body fills the frame',
          'an elf mage with long pointed ears and a very long braid over one shoulder, wearing a long layered robe with wide sleeves embroidered with stars and crescent moons and a pendant on a chain, holding a tall wooden staff topped with a large crystal wrapped in roots, full body fills the frame',
          'an elf boy with long pointed ears and short tousled hair, wearing a short cloak made of overlapping leaves, a tunic with a rope belt and small pouches and soft boots with folded cuffs, playing a wooden flute, full body fills the frame',
          'an elf girl with long pointed ears and hair in two long braids tied with ribbons, wearing a crown of leaves and berries, a knee-length dress with a scalloped leaf hem and a small satchel across the shoulder, holding up a round lantern shaped like an acorn, full body fills the frame',
          'an elf ranger with long pointed ears and hair in a high ponytail, wearing a feathered shoulder mantle, arm bracers engraved with swirling vines, a wide belt with a leaf buckle, leggings and tall laced boots, holding a tall longbow upright with a quiver at the hip, full body fills the frame',
          'an elf queen with long pointed ears and very long hair flowing almost to the ground, wearing a tall delicate crown with a central gem, a gown with a long train and trailing sleeves and a necklace of leaves, holding a slender sceptre topped with a star, full body fills the frame',
          'an elf herbalist with long pointed ears and hair in a loose bun pinned with a twig, wearing a long dress with an apron, a shawl fastened by a leaf brooch and a belt hung with small bottles, carrying a woven basket full of herbs and mushrooms, full body fills the frame',
          'an elf minstrel with long pointed ears and curly hair held by a thin headband, wearing a short cape over one shoulder, a tunic with slashed sleeves, a belt with a small pouch and soft ankle boots, strumming a round-bodied lute, full body fills the frame',
          'an elf guardian with long pointed ears and long hair in a single warrior braid, wearing light armour of overlapping leaf-shaped plates, an open helmet with a leaf crest that leaves the ears showing and a long cloak, holding a tall leaf-shaped shield and a spear, full body fills the frame',
          'an elf scholar with long pointed ears and hair in a topknot held by a long pin, wearing a long coat with a high collar and leaf-shaped buttons and a scroll case on the belt, holding an open book in one hand and a feather quill in the other, full body fills the frame'
        ],
        sceny: [
          'standing among giant ancient trees with twisting roots and hanging lanterns',
          'on a wooden rope bridge between treehouses high in the forest',
          'beside a sparkling waterfall with ferns and round stones',
          'in a forest glade ringed with toadstools, with fireflies and a crescent moon above',
          'in front of an elven tree palace with spiral stairs and arched windows',
          'on a hilltop overlooking a valley with a winding river and distant towers'
        ]
      }
    }
  },
  // RYCERZE — kategorii o tej nazwie NIE MA w serwisie; klucz istnieje wyłącznie po to,
  // by generator miał z czego wziąć warianty dla pakietu. Kotwicą jest `plate armour`
  // + hełm, czyli cecha, której nie ma żaden sąsiad (wojownik, książę, wiking).
  // Odrzucony świadomie hełm z rogami — przywołuje wikinga (rozdział 4).
  // Konia nie ma ani w wariantach, ani w scenach: przejąłby sylwetkę i zrobiłby
  // z tego `zwierzeta/koniki`. Wariant 5 to dziewczyna w zbroi.
  // UWAGA na czerń: zbroja to duża powierzchnia metalu, czyli partia, którą model
  // uznaje za z natury ciemną — dokładnie jak grzywa u koni. Stąd `biale`.
  'rycerze': {
    warianty: [
      'a knight in plate armour with a tall plumed helmet, holding a triangular shield, full body fills the frame',
      'a knight in plate armour with a visored helmet tucked under one arm, short cropped hair, full body fills the frame',
      'a young knight in plate armour with a round shield and a short cloak, kneeling on one knee, full body fills the frame',
      'a knight in plate armour with a wide-brimmed helmet and a long banner on a pole, full body fills the frame',
      'a girl knight in plate armour with a long braid falling over the breastplate, holding a sword upright, full body fills the frame',
      'a knight in plate armour with a helmet with a narrow eye slit and a kite-shaped shield, standing with hands on hips, full body fills the frame',
      'a knight in plate armour with a rounded helmet and a long surcoat over the breastplate, full body fills the frame',
      'a knight in plate armour with a crested helmet, holding a long spear upright, full body fills the frame',
      'a knight in plate armour with a helmet under one arm and a heavy cloak over both shoulders, full body fills the frame',
      'a knight in plate armour kneeling with a sword laid flat across both palms, full body fills the frame',
      'a knight in plate armour with a rectangular tower shield planted on the ground, full body fills the frame',
      'a knight in plate armour with a plumed helmet and one hand raised in greeting, full body fills the frame'
    ],
    biale: 'white armour, white plume, white shield',
    sceny: SCENY.rycerskie, grubosc: DEKORACYJNE, format: 'pion'
  },
  // ZAWODY — pakiet powitalny newslettera, wersja druga (2026-08-11). Pierwsza próba
  // (księżniczki + rycerze + elfy) została odrzucona z powodu PRODUKTOWEGO, nie jakościowego:
  // rodzic drukuje paczkę dla JEDNEGO dziecka, więc zestaw mieszający zamki z sukniami
  // oznacza, że połowa kartek idzie do kosza. „Kim chcę zostać" jest spójne tematycznie
  // i działa na oba dziecięce światy naraz. Klucza nie ma w serwisie jako kategorii.
  //
  // ZASADA BEZ STEREOTYPU (wymóg Jakuba): płeć jest przypisana JAWNIE w każdym wariancie,
  // bo opis neutralny („a child in a police uniform") oddaje decyzję modelowi, a ten
  // sięga po stereotyp. Rozkład to 7 dziewczynek i 5 chłopców, przy czym odwrócone są
  // wszystkie zawody tradycyjnie męskie (astronautka, strażaczka, policjantka, piłkarka,
  // pilotka, naukowczyni, archeolożka) oraz jeden tradycyjnie żeński (tancerz baletowy).
  //
  // Obowiązują lekcje z wróżek i syrenek: `full body fills the frame` wszędzie, włosy
  // o zamkniętym kształcie albo schowane pod nakryciem głowy, zero masy ciała jako osi.
  // Wariant 11 (weterynarz z kotkiem) łamie świadomie zasadę „jedna postać w kadrze" —
  // weterynarz bez zwierzęcia jest nieodróżnialny od lekarza. Spodziewam się tam
  // niższej skuteczności, dlatego to jedyny taki przypadek w zestawie.
  'zawody': {
    warianty: [
      'a girl astronaut in a padded space suit holding a round helmet under one arm, hair in a bun, full body fills the frame',
      'a girl firefighter in a helmet and a jacket with reflective bands, holding a coiled hose, full body fills the frame',
      'a girl police officer in a uniform with a peaked cap and a badge, hands behind her back, full body fills the frame',
      'a girl footballer in a striped shirt and long socks, one foot resting on a ball, hair in a high ponytail, full body fills the frame',
      'a girl pilot in a uniform jacket with a peaked cap and goggles pushed up on the brim, full body fills the frame',
      'a girl scientist in a lab coat and round safety glasses holding a conical flask, hair in a short bob, full body fills the frame',
      // POPRAWKA 2026-08-11: pierwsza wersja („a boy ballet dancer in a fitted top and
      // tights") dała w 2 z 3 sztuk dziewczynkę w tutu — słowo „ballet" przywołuje
      // baletnicę silniej, niż „boy" ją odgania. Dołożone `short cropped hair` (sygnał
      // sylwetki, którego brakowało tylko w tym wariancie) oraz `full-length tights`,
      // czyli strój męski opisany TWIERDZĄCO. Zakaz w promptcie pozytywnym („no skirt")
      // działałby przeciw sobie, karmiąc model tokenem „skirt".
      'a boy ballet dancer with short cropped hair in a fitted top and full-length tights, standing on tiptoe with both arms curved overhead, full body fills the frame',
      'a boy doctor in a white coat with a stethoscope round his neck, holding a clipboard, short cropped hair, full body fills the frame',
      'a boy chef in a tall pleated hat and a double-breasted jacket, holding a big ladle, full body fills the frame',
      'a boy singer in a jacket with a wide collar, singing into a microphone on a stand, short cropped hair, full body fills the frame',
      'a boy vet in a coat with rolled sleeves, holding a small kitten in both hands, short cropped hair, full body fills the frame',
      'a girl archaeologist in a wide-brimmed hat and a vest with many pockets, holding a brush and a fossil, full body fills the frame'
    ],
    sceny: SCENY.zawodowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // ZAWODY, DRUGA DWUNASTKA (2026-08-11). Osobny klucz, a nie rozszerzenie `zawody`,
  // z powodu czysto mechanicznego: przy 24 wariantach i kroku 13 generator zawinąłby się
  // z powrotem na pierwszą dwunastkę już przy drugiej sztuce (25 % 24 = 1), więc nowych
  // zawodów nie dałoby się wygenerować w izolacji.
  //
  // Powód powstania: pierwsza dwunastka wyszła 7 dziewczynek na 5 chłopców i ciążyła ku
  // zawodom mundurowo-scenicznym. Tu proporcja jest odwrócona (8 chłopców, 4 dziewczynki),
  // co domyka cały zestaw na 24 zawodach: 11 dziewczynek i 13 chłopców. Stereotypy nadal
  // łamane, ale w drugą stronę — pszczelarka, twórczyni filmów, listonoszka i mechaniczka.
  //
  // DWA ZNANE RYZYKA, przyjęte świadomie:
  //  • ciężarówka (3) i lokomotywa (10) to duże obiekty w kadrze — mogą zdominować postać
  //    tak, jak zamek zdominował rycerza. Bez nich zawód jest jednak nierozpoznawalny.
  //  • ksiądz (2) opisany jako dziecko w sutannie może wyjść jak ministrant. To najbliższy
  //    sąsiad tego zawodu i nie da się go odgonić bez wyjścia poza konwencję „dziecko
  //    w stroju zawodu", na której stoi cały zestaw.
  'zawody-2': {
    warianty: [
      'a boy teacher in a shirt and a cardigan, holding an open book and pointing at a blackboard, short cropped hair, full body fills the frame',
      'a boy priest in a long black cassock with a white collar, holding a small book in both hands, short cropped hair, full body fills the frame',
      'a boy lorry driver in a checked shirt and a peaked cap, standing in front of the tall cab of a truck, full body fills the frame',
      'a boy farmer in dungarees and a straw hat, holding a pitchfork, full body fills the frame',
      'a boy rally driver in a padded racing suit holding a helmet with a visor under one arm, short cropped hair, full body fills the frame',
      'a boy diver in a wetsuit with a mask pushed up on his forehead and a tank on his back, full body fills the frame',
      'a girl beekeeper in a hooded suit with a mesh veil, holding a smoker beside a stacked hive, full body fills the frame',
      'a boy magician in a tall top hat and a cape, one wand raised in his hand, short cropped hair, full body fills the frame',
      'a girl video creator in a hoodie speaking to a camera on a tripod with a ring light behind, hair in a high bun, full body fills the frame',
      'a boy train driver in overalls and a peaked cap, standing beside the front of a locomotive, full body fills the frame',
      'a girl postal worker in a uniform with a shoulder bag full of letters, hair in a short bob, full body fills the frame',
      'a girl mechanic in overalls with rolled sleeves, holding a large spanner, hair in two braids, full body fills the frame',
      // Strażak W AKCJI. W pierwszej dwunastce strażaczka tylko trzyma zwinięty wąż —
      // brakowało pożaru, czyli tego, co dziecko rysuje sobie pod słowem „strażak".
      // Płomienie to ryzyko czerni (model lubi wypełniać ogień), ale w line arcie
      // wychodzą jako kontur; jeśli poczernieją, widać to od razu w galerii.
      'a boy firefighter in a helmet and a coat with reflective bands, aiming a hose at flames coming out of a window, full body fills the frame',
      'a boy actor holding a clapperboard, with a large film camera on a tripod beside him and a tall studio light, short cropped hair, full body fills the frame'
    ],
    sceny: SCENY.zawodowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // MAGICZNE KRAINY — jedyny temat w pakiecie BEZ postaci, i stąd jego wartość:
  // daje dziecku duże, spokojne obszary do zamalowania zamiast twarzy i dłoni, które
  // są najtrudniejsze do narysowania i najczęściej psują sztukę. Klucz istnieje
  // wyłącznie pod pakiet powitalny, kategorii o tej nazwie NIE MA w serwisie.
  //
  // ODWRÓCONA RELACJA OSI. Wszędzie indziej wariant to podmiot, a scena to miejsce.
  // Tutaj wariant JEST miejscem, więc scena może być już tylko tłem i pogodą —
  // po to powstała pula `krainy` (patrz komentarz przy niej w sceny.mjs).
  //
  // Sąsiadem jest tu POSTAĆ, nie inna budowla: model chętnie dostawia ludzika przed
  // zamkiem, a wtedy kadr przestaje różnić się od rycerzy i księżniczek. Warianty
  // opisują więc wyłącznie architekturę i teren, bez czasowników należących do ludzi.
  'magiczne-krainy': {
    warianty: [
      'a castle with tall pointed towers on a rocky hilltop, a winding path leading up to the gate',
      'a village of round mushroom houses with doors and windows cut into their stems',
      'a treehouse village linked by rope bridges high in the branches',
      'a stone tower with a spiral stair winding up the outside wall',
      'a floating island with a small cottage and a waterfall spilling off its edge',
      'an ice palace with faceted towers and long icicles hanging along the roofs',
      'a walled garden with an arched gate and clipped topiary shapes',
      'a windmill on a hill with a fenced garden and a cobbled path',
      'a harbour of small sailing boats with a lighthouse out on the point',
      'a bridge of tall arches crossing a river towards a distant town',
      'a cave mouth framed by hanging vines with a lantern hung at the entrance',
      'a hot air balloon tethered beside a hilltop cottage'
    ],
    sceny: SCENY.krainy, grubosc: DEKORACYJNE, format: 'pion'
  },
  'dla-doroslych/jednorozce':{ warianty: [], sceny: SCENY.magia, grubosc: DLA_DOROSLEGO, format: 'pion' },

  // ══ POJAZDY ROLNICZE ═══════════════════════════════════════════════════════
  'pojazdy/kombajny': {
    warianty: [
      'a friendly cartoon combine harvester with a wide cutting header and a tall grain tank',
      'a small vintage combine harvester with a narrow header and a rounded cab',
      'a big modern combine harvester rolling on caterpillar tracks',
      'a combine harvester with a long unloading auger swung out to the side',
      'a combine harvester with a spinning reel of bars above the header',
      'a compact combine harvester with a striped sun canopy over the driver seat',
      'a combine harvester with a corn header of pointed snouts',
      'a combine harvester with a bulging full grain tank and the auger folded back',
      'a combine harvester with round headlights and a beacon lamp on the roof',
      'a combine harvester with a smiling farmer leaning out of the cab window',
      'a chunky toy-like combine harvester with big front drive wheels and a wide header',
      'a combine harvester with its header folded up for transport'
    ],
    sceny: SCENY.pole, grubosc: DLA_MALUCHA, format: 'poziom'
  },

  'pojazdy/traktory': { warianty: [], sceny: SCENY.pole, grubosc: DLA_MALUCHA, format: 'poziom' },
  'pojazdy/ciagniki': { warianty: [], sceny: SCENY.pole, grubosc: DLA_MALUCHA, format: 'poziom' },

  // ══ POJAZDY BUDOWLANE ══════════════════════════════════════════════════════
  // KOPARKI — przepisane drugi raz (2026-11-14, przed pierwszą serią).
  //
  // KOTWICA: RAMIĘ Z NARZĘDZIEM NA KOŃCU. Tego nie ma żaden kuzyn: ładowarka ma łyżkę
  // z przodu na dwóch krótkich wysięgnikach, spychacz lemiesz, dźwig hak na linach.
  // Każdy wariant wymienia więc ramię (`arm`) — poprzednia dwunastka miała cztery pozycje
  // bez niego i każda była zaproszeniem dla kuzyna:
  //   • „wheeled excavator with four chunky tyres"      → ładowarka kołowa albo traktor
  //   • „wide caterpillar tracks and a boxy body"       → spychacz albo czołg
  //   • „lifting its bucket high overhead"              → to jest ruch ŁADOWARKI
  //   • „beacon lamp on the cab roof"                   → nic nie zmienia w obrysie
  // Wypadły też „arm folded down flat" (nudna sylwetka, a czasownik sceny „digging" jej
  // przeczył) i „gripping claw INSTEAD OF a bucket" (zaprzeczenie w prompcie pozytywnym
  // karmi model słowem, którego ma nie być).
  //
  // Dwanaście pozycji to trzy rodziny, żeby seria 48 nie była jedną koparką w 48 miejscach:
  //   TYP MASZYNY (1–3, 6, 7, 11) · OSPRZĘT (4, 5) · CHARAKTER I POZA (8, 9, 10, 12).
  //
  // ŚWIADOME RYZYKO: koparko-ładowarka (6) ma podwozie traktora, a `pojazdy/traktory` to
  // sąsiad. Zostaje, bo dla dziecka i rodzica to jest „koparka" — odsiać w selekcji, jeśli
  // ramię z tyłu zniknie. Gigant kopalniany (11) może wyjść gęsty w stylach dosłownych.
  //
  // Akcja siedzi w WARIANCIE, a sceny (`wykop`) są przyimkowe — młot nie „kopie rowu",
  // a chwytak nie „nabiera piasku", więc czasownik w scenie gryzłby się z osprzętem.
  'pojazdy/koparki': {
    warianty: [
      'a big excavator on caterpillar tracks with a long bent arm, scooping up a bucketful of earth',
      'a tiny mini excavator with a short digging arm and an open canopy roof over the driver seat',
      'a wheeled excavator on four big tyres with a long digging arm and a toothed bucket',
      'an excavator holding a tree log in a grapple claw at the end of its arm',
      'an excavator with a pointed hammer chisel at the end of its arm, cracking a big rock',
      'a backhoe loader with a wide shovel at the front and a digging arm with a bucket at the back',
      'an excavator with a very long thin arm reaching far out, three times as long as its body',
      'a chunky toy-like excavator with a short fat arm, a huge oversized bucket and tiny tracks',
      'an excavator with a smiling driver waving from the open cab door, its arm and bucket resting on the ground',
      'an excavator with its arm stretched straight up, earth tipping out of the bucket',
      'a giant mining excavator with a ladder up to a high cab and an enormous bucket on a thick arm',
      'a friendly cartoon excavator with big round eyes on its cab and its digging arm bent up like a waving hand'
    ],
    sceny: SCENY.wykop, grubosc: DLA_MALUCHA, format: 'poziom'
  },

  'pojazdy/czolgi': { warianty: [], sceny: SCENY.budowa, grubosc: DLA_MALUCHA, format: 'poziom' },

  // ══ POJAZDY DROGOWE ════════════════════════════════════════════════════════
  'pojazdy/samochody': {
    warianty: [
      'a rounded vintage car with big round headlights',
      'a boxy family hatchback with a roof rack',
      'a low sleek sports car with a rear spoiler',
      'a tall off-road car with chunky knobbly tyres',
      'a convertible with the roof folded down',
      'a tiny bubble car with two round windows',
      'a pickup with an open flat cargo bed',
      'a van with sliding side doors and a high roof',
      'a station wagon with a long back and roof bars',
      'a car with a smiling face in the front grille',
      'a car towing a small caravan',
      'a racing car with a low nose and wide wheels'
    ],
    sceny: SCENY.droga, grubosc: DLA_DZIECKA, format: 'poziom',
    // ── Drugi zestaw wariantów: --zestaw=rozne (dogrywka, Delfina 2026-11-11) ──
    // Dwunastka wyżej to NADWOZIA osobówek i po 37 wybranych sztukach była wyczerpana —
    // kolejna seria na niej dałaby te same auta w innych sceneriach. Ten zestaw stoi obok,
    // nie zamiast, i różnicuje FUNKCJĄ pojazdu: strona obiecuje w H2 „samochody wyścigowe"
    // i „pojazdy specjalne", a pierwsza dwunastka miała z tego jedną wyścigówkę.
    // Każdy wariant ma rekwizyt widoczny w obrysie (belka świetlna, hak, rożek na dachu),
    // żaden nie ma napisu w opisie — model i tak może dorysować „POLICE"/„TAXI", odsiać
    // w selekcji. Kuzyni: tir i ciężarówka mają własną kategorię (`pojazdy/tiry`), więc
    // laweta i monster truck są opisane jako małe i krótkie, bez naczepy i bez słowa „lorry".
    // Sceny własne, bo pula `droga` została już przejechana w całości; każda pasuje do
    // każdego wariantu (lodziarnia na mecie wyścigu jest śmieszna, ale nie absurdalna).
    zestawy: {
      rozne: {
        warianty: [
          'a police car with a light bar on the roof and a star badge on the door',
          'an ambulance car with a tall boxy back and a beacon lamp on the roof',
          'a taxi cab with a small roof light and a checkered stripe along its side',
          'a rally car with a roof scoop, extra round lamps on the bonnet and big mud flaps',
          'a formula racing car with open wheels, a front wing and a tall rear wing',
          'a monster truck with a small car body lifted high above four giant wheels',
          'a small tow truck with a hook crane on its short back',
          'an old-fashioned veteran car with a folding canvas roof, spoked wheels and brass lamps',
          'a very long limousine with a long row of side windows',
          'an ice cream van with a giant ice cream cone on its roof and a serving window',
          'a hot rod with a big exposed engine at the front and fat rear tyres',
          'a beach buggy with a roll bar, no doors and chunky tyres'
        ],
        sceny: [
          'parked in front of a garage with an open door and a stack of tyres',
          'driving along a seaside road past a lighthouse and palm trees',
          'stopped at a traffic light beside a zebra crossing',
          'driving down a city avenue past tall buildings and a street lamp',
          'rolling down a country lane past a windmill and a wooden fence',
          'crossing a finish line under a checkered banner with waving flags'
        ]
      }
    }
  },

  'pojazdy/tiry':        { warianty: [], sceny: SCENY.droga, grubosc: DLA_DZIECKA, format: 'poziom' },
  'pojazdy/bmw':         { warianty: [], sceny: SCENY.droga, grubosc: DLA_DZIECKA, format: 'poziom' },
  'pojazdy/bugattii':    { warianty: [], sceny: SCENY.droga, grubosc: DLA_DZIECKA, format: 'poziom' },
  'pojazdy/lamborghini': { warianty: [], sceny: SCENY.droga, grubosc: DLA_DZIECKA, format: 'poziom' },
  // Pociąg jeździ po torach, nie po drodze — w puli `droga` czekałby na przejeździe
  // kolejowym, czyli sam na siebie.
  //
  // POCIĄGI (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 40 z 80). Rodziny motywów, które tam są i które strona obiecuje w opisie/FAQ:
  //   PAROWOZY (1–4) — zdecydowana większość obecnej galerii, najczęściej sam parowóz z boku
  //   NOWOCZESNE (5–7) — szybki ekspres, skład podmiejski, lokomotywa spalinowa
  //   WAGONY I SKŁADY (8, 11, 12) — towarowy, zabawkowy z wagonikami, pojedynczy wagon
  //   BAJKOWE (9, 10) — lokomotywa z buzią, zwierzak-maszynista
  //
  // KOTWICA: słowo `locomotive` albo `train` w każdym wariancie + tory w scenie. Kuzyni:
  //   • tramwaj  → bez „pantograph", „overhead wires", „tram", „street"
  //   • autobus  → bez „double-decker" i „coach" (piętrowy wagon z obecnej galerii wypadł
  //                właśnie dlatego), wagon to zawsze `train car`
  //   • powóz    → bez „carriage"
  //   • wóz strażacki → bez samego „engine"
  // Para jest opisana jako „white", a towar to kłody i beczki, nie węgiel — kopiec węgla
  // w tendrze wychodzi litą czernią (widać to na obecnym liściu 79).
  // Bez nazw własnych i marek (Pendolino z FAQ, bajkowe lokomotywy z imionami).
  'pojazdy/pociagi': {
    warianty: [
      'a steam locomotive with a tall chimney, a round boiler, a driver cab at the back and big spoked wheels joined by a rod, puffing round white clouds of steam',
      'a small chunky toy-like steam locomotive with a short fat boiler, a wide funnel chimney and four big round wheels',
      'a steam locomotive pulling a passenger train car with a row of arched windows, round white puffs of steam rising from its chimney',
      'an old western steam locomotive with a big funnel-shaped chimney, a pointed cowcatcher at the front and a bell on top of its boiler',
      'a sleek high-speed train with a long pointed nose, a slanted windscreen and a long row of windows',
      'a modern commuter train with a rounded front, a wide windscreen, sliding double doors and square windows',
      'a boxy diesel locomotive with a flat front, two square windscreens, round buffers and a row of side vents',
      'a freight train with a small locomotive pulling open wagons piled with logs and big round barrels',
      'a friendly cartoon steam locomotive with big round eyes and a wide smile on the front of its boiler',
      'a little steam locomotive with a happy bear in a driver cap waving from the cab window',
      'a toy train with a small locomotive pulling three open wagons, one carrying building blocks, one a teddy bear and one a stack of gift boxes',
      'a long passenger train car with a curved roof, a row of square windows, a door at each end and small wheels underneath'
    ],
    sceny: SCENY.kolejowe, grubosc: DLA_DZIECKA, format: 'poziom'
  },

  // ══ POWIETRZE I KOSMOS ═════════════════════════════════════════════════════
  // Kuzyni, których trzeba unikać: śmigłowiec (słowo „rotor", śmigło NA GÓRZE), rakieta
  // („flames", „launching", pionowy start) i ptak („feathers"). Kotwica samolotu to
  // SKRZYDŁA PO BOKACH KADŁUBA — każdy wariant różni się ich układem albo napędem.
  // Strona obiecuje samoloty „wojskowe i pasażerskie", ale bez uzbrojenia: myśliwiec
  // i transportowiec opisane wyłącznie kształtem, zero rakiet i bomb pod skrzydłami.
  // Wodnosamolot na pasie startowym (scena 2) wygląda dziwnie, ale nie absurdalnie.
  'pojazdy/samoloty': {
    warianty: [
      'a big passenger airliner with a long row of round windows and two jet engines under its wings',
      'a jumbo jet with a humped upper deck and four engines under its wings',
      'a small private jet with a slim body, two engines at the back and a T-shaped tail',
      'a small propeller plane with one high wing on top of the cabin',
      'a twin-propeller plane with an engine on each wing',
      'a vintage biplane with two stacked wings and a pilot in goggles in the open cockpit',
      'a seaplane with two long floats under its body instead of wheels',
      'a sleek jet fighter with swept-back triangle wings and a pointed nose',
      'a wide cargo plane with a fat belly and its rear ramp open',
      'a glider with very long thin wings and no engine',
      'a little stunt plane with a short round body and a big front propeller',
      'a friendly cartoon airplane with a smiling face on its nose'
    ],
    sceny: SCENY.przestworza, grubosc: DLA_DZIECKA, format: 'poziom'
    ,
    zestawy: {
      // DLA DOROSŁYCH (Delfina, 2026-11-07) — pilot pod styl `doroslyV4`. Pierwsza próba
      // tego stylu na zwykłych promptach dała cienką kreskę, ale pusty, realistyczny
      // rysunek: gęstość robi PROMPT, nie styl. W kolorowankach dla dorosłych ornament
      // siedzi WEWNĄTRZ obiektu, a tło jest ozdobną ramą, więc tu odwrotnie niż przy
      // dzieciach: wariant = sylwetka + rodzaj wzoru (każdy inny), scena = dekoracyjne tło.
      dorosli: {
        // `tagi` jadą przez _manifest.json aż do frontmattera liścia (podmien-kategorie),
        // żeby strona z `tagsFilter: dla-doroslych` mogła później zebrać te kolorowanki
        // ze wszystkich kategorii naraz.
        tagi: ['dla-doroslych'],
        warianty: [
          'a vintage biplane with its wings and body covered in intricate paisley and floral patterns',
          'a passenger airliner with its body filled with mandala rosettes and swirling ornaments',
          'a seaplane on two floats decorated all over with zentangle patterns of scales, waves and dots',
          'a propeller plane with art nouveau leaves and curling vines covering its wings',
          'a jet fighter with swept-back wings covered in geometric patterns of triangles, diamonds and stripes',
          'a sailplane glider with a cockpit canopy and very long wings decorated with feather patterns'
        ],
        sceny: [
          'framed by an oval border of swirling clouds and tiny stars',
          'among stylized spiral clouds filled with lace patterns',
          'above a patchwork of fields, each field filled with a different ornamental pattern',
          'in front of a large sun made of layered petals and rays',
          'through a sky of decorative swirls, dots and tiny flowers',
          'over a sea of stylized curling waves with ornamental crests'
        ]
      }
    }
  },
  // RAKIETY (Delfina, 2026-11-28: „spójrz, jakie rakiety są obecnie na stronie").
  // Dwunastka jest spisana z 50 liści ze stocka. Na stronie są dziś cztery rodziny i każda
  // ma tu swoich przedstawicieli:
  //   KSZTAŁT RAKIETY (1–5, 9, 12) — klasyczna z bulajami, pękata, z boosterami, wahadłowiec,
  //     retro na płetwach, wielostopniowa, lądownik na nogach;
  //   Z ZAŁOGĄ (6, 7, 10) — astronauta w oknie, dziecko okrakiem na rakiecie, kot w hełmie;
  //   CHARAKTER (8, 11) — rakieta z buzią, rakieta-samoróbka z łat i nitów.
  //
  // Kuzyni: SAMOLOT („wings", „jet", „plane"), UFO („saucer", „dome") i POCISK („missile").
  // Kotwica rakiety to SZPICZASTY NOS + STATECZNIKI U DOŁU + słowo „rocket" w każdym
  // wariancie. Rakieta stoi pionowo, samolot leży — stąd format `pion`.
  //
  // ŚWIADOME RYZYKO: wahadłowiec (4) ma skrzydła i jest najbliżej samolotu. Zostaje, bo
  // na stronie to dziś osiem liści (38–45) i dla dziecka to „rakieta" — jest opisany razem
  // ze zbiornikiem i boosterami, których samolot nie ma. Odsiać w selekcji, jeśli wyjdzie
  // sam samolot. Warianty z załogą (6, 7, 10) to dodatkowa twarz do zepsucia.
  //
  // Warianty opisują wyłącznie BUDOWĘ, bez płomieni i bez „stoi/leci" — to niosą sceny
  // (`rakietowe`), więc ta sama rakieta może raz startować, a raz stać na Księżycu.
  // Świadomie nie ma tu marek ani nazw własnych (Saturn, Falcon, Starship).
  'pojazdy/rakiety': {
    warianty: [
      'a classic rocket with a pointed nose cone, three round portholes in a row and curved fins at the bottom',
      'a short chubby rocket with one big round window and three stubby fins',
      'a tall slim rocket with a pointed nose and two smaller booster rockets strapped to its sides',
      'a space shuttle with short triangle wings riding upright on a big rounded fuel tank with two booster rockets',
      'a retro rocket with a bulging round body, a long needle tip on its nose and three long swept fins',
      'a rocket with a smiling astronaut waving from its big round window',
      'a little astronaut in a round helmet sitting astride a rocket and holding on with both hands',
      'a friendly cartoon rocket with big round eyes and a smiling face on its nose cone',
      'a tall rocket built of three stacked sections, each one narrower than the one below, with a tiny capsule on top',
      'a rocket with a happy cat in a space helmet peeking out of its round window',
      'a home-made rocket patched together from panels with big round rivets, a bent antenna on its nose and mismatched fins',
      'a stubby rocket with a rounded nose, four landing legs with round feet and a wide engine bell underneath'
    ],
    sceny: SCENY.rakietowe, grubosc: DLA_MALUCHA, format: 'pion'
  },
  'kosmos':           { warianty: [], sceny: SCENY.kosmos,      grubosc: DLA_DZIECKA, format: 'poziom' },

  // ══ ROŚLINY ════════════════════════════════════════════════════════════════
  // KWIAT (Delfina, 2026-11-14: „różnorodne, w różnych okolicznościach").
  //
  // SĄSIAD NR 1 to `rosliny/bukiet` — osobna kategoria tuż obok. Dlatego każdy wariant
  // zaczyna się od `a single` i opisuje JEDNĄ roślinę na łodydze; nigdzie nie ma słów
  // „bouquet", „bunch", „vase" ani „tied with ribbon" (ta ostatnia fraza siedzi w puli
  // `ogrodek` i sama robi z kwiatu bukiet — jeden z powodów, dla których kwiat dostał
  // własną pulę `kwiatowe`). Dalsi sąsiedzi: `zwierzeta/motyle` i wróżki, więc w kadrze
  // nie ma motyla, pszczoły ani niczego ze skrzydłami.
  //
  // Oś sylwetki to GATUNEK, ale tylko taki, który zmienia obrys (rozdz. 2): kielich
  // tulipana, tarcza słonecznika, trąbka żonkila, dzwonki konwalii na łuku, kolumna
  // malwy, kula dmuchawca. Piwonia, goździk i dalia wypadły — w konturze to „róża".
  // Tytuł strony obiecuje róże, tulipany i słoneczniki, więc te trzy idą pierwsze.
  // Wariant 12 to kwiatek z buzią: pod frazą „kwiatek kolorowanka" szuka się też
  // obrazka dla malucha, a nie atlasu botanicznego.
  //
  // `the flower fills the frame` w każdym wariancie — bez tego whimsy rysuje krajobraz
  // z kwiatkiem wielkości znaczka (ta sama lekcja co „full body" przy postaciach).
  // Środek słonecznika opisany jako „big round centre", bez „seeds" — nasiona to setki
  // kropek albo lita czerń.
  'rosliny/kwiat': {
    warianty: [
      'a single rose with layered spiral petals, a stem with a few thorns and toothed leaves, the flower fills the frame',
      'a single tulip with a cup of smooth pointed petals and two long curving leaves, the flower fills the frame',
      'a single tall sunflower with a big round centre, a ring of pointed petals and broad heart-shaped leaves, the flower fills the frame',
      'a single daisy with long narrow petals around a round centre and a slim leafy stem, the flower fills the frame',
      'a single lily of the valley with a row of small bell flowers hanging from an arched stem between two wide leaves, the flower fills the frame',
      'a single poppy with four wide wavy petals, a round seed pod on a second stem and deeply cut leaves, the flower fills the frame',
      'a single daffodil with a frilled trumpet in the middle of six pointed petals and long strap leaves, the flower fills the frame',
      'a single dandelion with a round puffball seed head, a few seeds drifting away and jagged leaves at the base, the flower fills the frame',
      'a single lily with six long curled-back petals, long stamens and narrow leaves up the stem, the flower fills the frame',
      'a single pansy with five rounded overlapping petals and scalloped leaves, the flower fills the frame',
      'a single tall hollyhock stalk with a column of open round flowers, buds at the top and big lobed leaves, the flower fills the frame',
      'a single happy cartoon flower with a smiling face in its round centre, big rounded petals and two leaves like waving hands, the flower fills the frame'
    ],
    sceny: SCENY.kwiatowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // BUKIET (Delfina, 2026-11-28: „spójrz, jakie kolorowanki już tam są i wzoruj się na tym").
  //
  // SĄSIAD NR 1 to `rosliny/kwiat` (jedna roślina na łodydze). Kotwica bukietu to WIĄZANIE
  // albo NACZYNIE: każdy wariant mówi, czym kwiaty są zebrane — kokarda, papierowy rożek,
  // wazon, słoik, pudło, kosz, konewka — i zaczyna się od „bouquet"/„bunch". Dalsi
  // sąsiedzi: wianek („wreath" nie pada) i roślina doniczkowa („pot", „growing" nie padają).
  //
  // Oś sylwetki to OPAKOWANIE × GATUNEK, spisana z 51 liści ze stocka:
  //   WIĄZANE, ŁODYGI NA WIERZCHU (1, 3) — róże, słoneczniki;
  //   W PAPIERZE Z KOKARDĄ (2, 8) — tulipany w rożku, róże wokół serca;
  //   W NACZYNIU (4, 5, 6, 7, 11) — wazon, pudło na kapelusze, kosz, słoik, konewka;
  //   DLA MALUCHA (9, 10) — kwiatki z buziami, pięć dużych okrągłych kwiatów;
  //   LEŻĄCY NA BOKU (12) — jedyna pozioma sylwetka w serii.
  // Gatunki tylko takie, które różnią się w konturze (lekcja z `kwiat`): róża, tulipan,
  // słonecznik, stokrotka, mak, lawenda, żonkil. Tytuł strony obiecuje róże, tulipany,
  // stokrotki i słoneczniki — wszystkie cztery są.
  //
  // `the bouquet fills the frame` w każdym wariancie — ta sama lekcja co przy kwiecie:
  // bez tego whimsy rysuje stół albo parapet z bukietem wielkości znaczka.
  // Środek słonecznika to „big round centre", bez „seeds" (setki kropek albo lita czerń).
  // Nie ma ręki trzymającej bukiet ani panny młodej — dłonie i twarze to osobne ryzyko.
  'rosliny/bukiet': {
    warianty: [
      'a bouquet of roses with layered spiral petals, tied with a big ribbon bow, the bare stems showing below the bow, the bouquet fills the frame',
      'a bouquet of tulips wrapped in a paper cone with a big bow at the front, the bouquet fills the frame',
      'a bunch of sunflowers with big round centres and broad leaves, tied with string, the stems showing below, the bouquet fills the frame',
      'a mixed bouquet of roses, tulips and daisies standing in a round glass vase, the bouquet fills the frame',
      'a round hat box filled to the top with big open flowers, a ribbon bow on its side, the bouquet fills the frame',
      'a wicker basket with a tall arched handle filled with a bouquet of daisies and tulips, the bouquet fills the frame',
      'a loose wildflower bouquet of poppies, daisies and lavender sprigs standing in a jar with a ribbon tied round its neck, the bouquet fills the frame',
      'a bouquet of roses arranged around one big heart in the middle, wrapped in paper with a long curling ribbon, the bouquet fills the frame',
      'a cheerful bouquet of daisies with smiling faces in their round centres, tied with a bow, the bouquet fills the frame',
      'a simple bouquet of five big round flowers with wide leaves, held together by a short wrap and a bow, the bouquet fills the frame',
      'a bouquet of daffodils and tulips standing in a watering can with a curved spout, the bouquet fills the frame',
      'a long-stemmed bouquet of roses and leaves lying on its side, tied with a wide ribbon bow with trailing ends, the bouquet fills the frame'
    ],
    sceny: SCENY.bukietowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // DYNIE (Delfina, 2026-11-14). Strona obiecuje trzy rzeczy naraz: „jesienne motywy,
  // halloweenowe buźki i urocze wzory" — i dwunastka jest tak podzielona:
  //   KSZTAŁT (1–4):    okrągła, płaska, piżmowa z szyjką, patison. Cztery różne obrysy,
  //                     bo „dynia" to nie tylko pomarańczowa kula.
  //   JESIEŃ I NAUKA (5–7): sterta trzech, dynia na pędzie z liśćmi i kwiatem, przekrój
  //                     z pestkami (sekcja H2 o walorze edukacyjnym).
  //   BUŹKI (8–9):      dwie wycięte, obie WESOŁE.
  //   UROCZE (10–12):   we wzorki, z myszką w dziurce, z buzią i szalikiem.
  //
  // SĄSIAD to `okolicznosciowe/halloween`, gdzie dynia-lampion jest wariantem nr 1,
  // a kotwicą tamtej kategorii jest „wycięta buźka i świeczka". Tu wycięte są tylko dwie
  // na dwanaście, bez świeczki i bez straszenia; pula `dyniowe` ma jedną scenę z księżycem
  // na dwanaście. Reszta to pole, kuchnia, targ i jesienny ogród — dynia jako WARZYWO.
  // Nie ma karocy z dyni: karoca stoi w scenach księżniczek i ciągnie tamten świat.
  // Pestki są „big seeds" — drobne wyszłyby kropkami mniejszymi od kredki.
  'rosliny/dynie': {
    warianty: [
      'a big round pumpkin with deep ribs and a thick curly stem with one leaf, the pumpkin fills the frame',
      'a wide flat pumpkin with deep ribs like a cushion and a short stubby stem, the pumpkin fills the frame',
      'a long pear-shaped squash with a narrow neck, a round bottom and a short stem, the squash fills the frame',
      'a small patty pan squash shaped like a flying saucer with a scalloped edge, the squash fills the frame',
      'a pile of three pumpkins of different sizes and shapes leaning on each other, the pumpkins fill the frame',
      'a pumpkin growing on a vine with big lobed leaves, curling tendrils and one open flower, the pumpkin fills the frame',
      'a pumpkin cut in half showing thick flesh and a hollow full of big seeds, the pumpkin fills the frame',
      'a carved pumpkin with a wide friendly smile, round eyes and a curly stem, the pumpkin fills the frame',
      'a carved pumpkin with a funny surprised face wearing a floppy pointed hat, the pumpkin fills the frame',
      'a round pumpkin decorated all over with big hearts, stars and swirls, the pumpkin fills the frame',
      'a pumpkin with a round hole in its side and a little mouse peeking out, the pumpkin fills the frame',
      'a happy cartoon pumpkin with a smiling face, rosy cheeks, two little arms and a knitted scarf, the pumpkin fills the frame'
    ],
    sceny: SCENY.dyniowe, grubosc: DLA_MALUCHA, format: 'pion'
  },
  // GRZYBY (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 13 z 50). Tam króluje muchomor w kropki — pojedynczy albo w kępce po 3–4 —
  // a obok: domek-grzyb, grzyb z buzią, grzyby na pniu, kępka z liśćmi i paprocią oraz
  // jeden arkusz drobnych grzybków. FAQ obiecuje „borowiki, kurki i maślaki" oraz
  // „bajkowe grzybki z uśmiechniętymi buziami", a strona jest „dla dzieci i dorosłych".
  //
  // Oś sylwetki to KSZTAŁT KAPELUSZA I TRZONU: kopuła w kropki (muchomor), bułka na
  // beczce (borowik), lejek (kurka), płaski parasol na cienkiej nodze (kania), dzwonki
  // w wiązce (opieńki). Maślak wypadł — w konturze to borowik. Do tego układy: kępka,
  // koszyk, domek, postać. Wariant 12 jest dla starszych: wzór „big simple", nie mandala.
  //
  // Kuzyni: parasol i drzewo (stąd `mushroom`/`toadstool` w każdym wariancie).
  // RYZYKO CZERNI: blaszki pod kapeluszem wychodzą gęstym sztrychem (obecne liście 45
  // i 49) — słowo „gills" jest tylko raz i jako „a few long gills". Ślimak (11) to jedyna
  // druga istota w zestawie.
  // `runo` odpadło: jego sceny mają czasownik „growing/sprouting", a domek, koszyk
  // i grzybek-postać nie rosną — stąd własna pula przyimkowa `grzybowe`.
  'rosliny/grzyby': {
    warianty: [
      'a big toadstool mushroom with a wide domed cap covered in round spots, a frilly ring on its thick stem and a bulb at the base',
      'a porcini mushroom with a fat barrel-shaped stem and a smooth rounded bun-shaped cap',
      'two chanterelle mushrooms shaped like funnels with wavy edges and ridges running down their stems',
      'a cluster of three toadstool mushrooms of different heights with round spots on their caps',
      'a tall slender parasol mushroom with a wide flat cap with a bump in the middle and a ring on its long thin stem',
      'a mushroom house with a spotted cap for a roof, a round door, two little windows and a small chimney',
      'a smiling mushroom character with big eyes on its stem, little arms and a spotted cap like a hat, waving one hand',
      'a wicker basket with a handle, full of mushrooms with round caps',
      'a bunch of five small mushrooms with bell-shaped caps growing together on an old tree stump',
      'a mushroom with a wide cap turned up like an umbrella, a few long gills underneath and a slim curved stem',
      'a snail sitting on top of the big round cap of a mushroom',
      'a decorative mushroom with a big cap divided into sections filled with big simple patterns of dots, swirls and petals'
    ],
    sceny: SCENY.grzybowe, grubosc: DLA_DZIECKA, format: 'pion'
  },

  // ══ JEDZENIE ═══════════════════════════════════════════════════════════════
  // TORTY (Delfina, 2026-11-14: „w różnych okolicznościach, o różnych stylach, niektóre
  // minimalistyczne, a inne maksymalistyczne").
  //
  // Oś wariantu to GĘSTOŚĆ DEKORACJI, od gołego tortu z jedną świeczką po pięć pięter
  // obsypanych wszystkim. To nie łamie zasady „trudność jest mierzona, nie deklarowana":
  // prompt opisuje, CO jest na torcie, a `tag-difficulty.mjs` i tak zmierzy wynik —
  // tyle że tym razem korpus dostanie pełny rozrzut od T1 do T9 zamiast samego środka.
  //   MINIMALISTYCZNE (1–4): gładkie boki, JEDNA ozdoba. Słowa „plain", „smooth", „single"
  //                          trzymają model z dala od dorysowywania lukru i posypki.
  //   POŚREDNIE (5–8):       jeden wyraźny pomysł — polewa, rozetki, buzia misia, owoce.
  //   MAKSYMALISTYCZNE (9–12): piętra, każde inaczej zdobione, i góra słodyczy.
  // Obrys też się zmienia: kawałek na talerzyku, serce, dwa/trzy/pięć pięter, zamek.
  //
  // SĄSIAD to `okolicznosciowe/urodziny` (ta sama pula `swieto` w rejestrze). Tort ma być
  // BOHATEREM kadru, bez dzieci i gości przy stole — stąd `the cake fills the frame`
  // i własna pula `cukiernia`, w której urodziny są tylko jedną z okazji.
  // Jednorożca na torcie nie ma (`fantasy/jednorozce`), tortu-cyfry też nie: cyfra to
  // zaproszenie do napisów, a „Happy Birthday" model i tak czasem dorysuje — odsiać.
  // „Sprinkles" pominięte: posypka to setki kresek mniejszych od kredki.
  'jedzenie/torty': {
    warianty: [
      'a simple round one-tier cake with smooth plain sides and a single tall candle on top, the cake fills the frame',
      'a plain tall cake with smooth sides and one big strawberry on top, the cake fills the frame',
      'a single triangular slice of layer cake on a small plate, showing three layers of sponge and cream, with one cherry on top, the slice fills the frame',
      'a small smooth heart-shaped cake with a single ribbon bow on top, the cake fills the frame',
      'a two-tier birthday cake with thick icing dripping down the sides and five candles on top, the cake fills the frame',
      'a round cake topped with a ring of piped cream swirls, a berry on each swirl and a scalloped border round the base, the cake fills the frame',
      'a round cake decorated as a smiling bear face with two round ears and a bow tie, the cake fills the frame',
      'a layer cake with the sponge and cream layers showing at the sides, piled on top with strawberries, blueberries and orange slices, the cake fills the frame',
      'a tall three-tier wedding cake covered with piped roses, strings of pearls and ribbon bands, with a heart on the very top, the cake fills the frame',
      'a towering five-tier cake with every tier decorated differently in stars, stripes, big dots, scallops and swirls, with a big star on the very top, the cake fills the frame',
      'a fairy-tale castle cake with four turret towers made of ice cream cones, an arched door, little flags and sweets all round the base, the cake fills the frame',
      'an overloaded candy cake piled high with lollipops, doughnuts, macarons, wafer rolls and candy canes, with icing dripping down the sides, the cake fills the frame'
    ],
    sceny: SCENY.cukiernia, grubosc: DEKORACYJNE, format: 'pion'
  },
  // LODY (Delfina, 2026-11-14). Strona obiecuje „różne smaki i kształty lodów" — smaku
  // w konturze nie ma (to kolor), więc cała różnorodność idzie w KSZTAŁT: rożek z jedną
  // gałką, wieża z trzech, świderek, lód na patyku, baton, pucharek, banana split,
  // kanapka lodowa, kubeczek. Każdy to inny obrys, czyli test z rozdziału 2 przechodzi
  // sam. Trzy ostatnie warianty są o CHARAKTERZE: topiący się, z buzią, przeładowany.
  //
  // Rozrzut gęstości jak przy tortach: 1, 4 i 9 są proste (maluch), 6, 7 i 12 bogate.
  //
  // Nie ma słowa „chocolate" — to token ciemnego wypełnienia; polewa jest „coating"
  // i „drizzle". Nie ma „sprinkles" (setki kresek mniejszych od kredki), wafel ma
  // „criss-cross pattern", bo krata rożka to duże romby do zamalowania.
  // SĄSIAD: `jedzenie/torty` (stąd lody nigdy nie leżą na torcie ani obok niego)
  // i lodziarka-furgonetka z `pojazdy/samochody` — w puli `lodziarnia` jest wózek
  // i budka, nigdy auto.
  'jedzenie/lody': {
    warianty: [
      'an ice cream cone with one big round scoop in a waffle cone with a criss-cross pattern, the ice cream fills the frame',
      'a tall ice cream cone with three round scoops stacked one on another and a cherry on top, the ice cream fills the frame',
      'a soft-serve ice cream with a tall twisted swirl ending in a curled tip, in a flat-bottomed wafer cup, the ice cream fills the frame',
      'an ice lolly on a wooden stick with a rounded top and a bite taken out of one corner, the ice lolly fills the frame',
      'an ice cream bar on a wooden stick with a thick coating, a zigzag drizzle across it and one corner bitten off, the ice cream fills the frame',
      'an ice cream sundae in a tall footed glass with three scoops, a swirl of whipped cream, a wafer roll and a cherry, the sundae fills the frame',
      'a banana split in a long boat-shaped dish with three scoops between two banana halves, cream swirls and a cherry on each, the dish fills the frame',
      'an ice cream sandwich with a thick slab of ice cream between two round biscuits with small holes, the ice cream fills the frame',
      'a paper cup with two round scoops of ice cream, a small spoon and a triangular wafer stuck in the top, the cup fills the frame',
      'a melting ice cream cone with big drips running down the cone and a small puddle underneath, the ice cream fills the frame',
      'a happy cartoon ice cream cone with a smiling face on its scoop and two little arms waving, the ice cream fills the frame',
      'a giant overloaded ice cream cone with six leaning scoops piled high, topped with wafers, a lollipop, a biscuit and a cherry, the ice cream fills the frame'
    ],
    sceny: SCENY.lodziarnia, grubosc: DLA_MALUCHA, format: 'pion'
  },
  // JABŁKA (Delfina, 2026-11-27).
  //
  // Strona obiecuje „różne odmiany" — odmiana to KOLOR, a koloru w konturze nie ma
  // (jak smaki przy lodach). Różnorodność idzie więc w to, co zmienia obrys: całe
  // jabłko, przekrojone, ogryzek, z robaczkiem, z buzią, na patyku, kosz, gałąź, drzewko,
  // z kwiatami jabłoni, trzy w rzędzie, na stosie książek. Kosz, liście i kwiaty strona
  // wymienia wprost; drzewko i kwiat to „cykl życia roślin", książki to „zajęcia w szkole".
  //
  // CUDZY ZNAK: jabłko z JEDNYM kęsem z boku i listkiem to logo znanej firmy. Dlatego
  // nie ma „apple with a bite taken out" — jest OGRYZEK (zjedzone z obu stron, widać
  // pestki), którego nikt z niczym nie pomyli.
  //
  // „Apple" to pojęcie wysycone, kotwicy nie trzeba. Kuzyni: gruszka, pomidor, dynia —
  // nie ma słów „ribbed", „pear-shaped" ani „vine". Jabłko w polewie jest „glaze",
  // nie „caramel"/„chocolate" (tokeny ciemnego wypełnienia, lekcja z lodów).
  // Pojedyncze jabłka mają „the apple fills the frame" — whimsy robi mały obiekt
  // w wielkiej scenie, a kategoria jest DLA_MALUCHA.
  //
  // Ławka rezerwowych: dzbanek soku ze szklanką, skrzynka jabłek, szarlotka (sąsiad:
  // `jedzenie/torty`, a krata na wierzchu to co drugie pole czarne), jabłko w koronie.
  'jedzenie/jablka': {
    warianty: [
      'a big round apple with a short stem and one leaf, the apple fills the frame',
      'an apple cut in half showing a star-shaped core with five seeds, beside a whole apple with a leaf',
      'an apple core eaten down on both sides with the stem on top and seeds showing in the middle, the apple core fills the frame',
      'a smiling cartoon apple with big eyes, little arms and legs, waving one hand, the apple fills the frame',
      'a big apple with a friendly little worm poking its head out of a round hole, the apple fills the frame',
      'a candy apple on a wooden stick with thick glaze dripping down its sides, the apple fills the frame',
      'a woven basket piled high with round apples and a few leaves',
      'a branch with three round apples hanging among big leaves',
      'a small apple tree with a thick trunk and a round crown full of big apples',
      'a big apple with a sprig of five-petal apple blossom flowers and two leaves on its stem',
      'three apples standing in a row, a big one, a medium one and a small one, each with a stem and a leaf',
      'an apple with a leaf sitting on top of a stack of three thick books with a pencil beside them'
    ],
    sceny: SCENY.sadowe, grubosc: DLA_MALUCHA, format: 'pion'
  },

  // ══ OKAZJE I PRZEDMIOTY ════════════════════════════════════════════════════
  'okolicznosciowe/urodziny':  { warianty: [], sceny: SCENY.swieto, grubosc: DEKORACYJNE, format: 'pion' },
  'okolicznosciowe/andrzejki': { warianty: [], sceny: SCENY.swieto, grubosc: DEKORACYJNE, format: 'pion' },
  // HALLOWEEN — nowa kategoria (2026-10-01), nie było jej w serwisie. Nietypowa, bo oś
  // wariantu to nie dwanaście odmian JEDNEGO obiektu, tylko dwanaście RÓŻNYCH bohaterów
  // święta — każdy z inną sylwetką z definicji, więc test konturu z rozdziału 2 przechodzi
  // sam. Problemem jest co innego:
  //   • CZERŃ Z DEFINICJI TEMATU. Czarny kot, nietoperz, noc, cień — Halloween to katalog
  //     tokenów, którymi model uzasadnia zalewanie czernią. Dlatego nigdzie nie pada słowo
  //     „black" ani „dark": kot jest „with an arched back and a bristled bushy tail",
  //     nietoperz „with wide scalloped wings". Tożsamość niesie sylwetka i rekwizyt.
  //   • SĄSIEDZI: `rosliny/dynie` (gładka dynia) — kotwicą jest WYCIĘTA BUŹKA i świeczka;
  //     `fantasy/wrozki` — wiedźma nie ma skrzydeł ani słowa „tiny"; `fantasy/elfy` —
  //     wampirek ma kołnierz i pelerynę, nie spiczaste uszy.
  //   • POSTACIE LUDZKIE (wiedźma, wampirek, strach na wróble, potworek) dostają
  //     `full body fills the frame` jak u wróżek — bez tego przy małej figurze oczy
  //     wychodzą jako puste owale. Jedna istota w kadrze, bez bobasów i zwierząt obok.
  //   • Pająk na nitce bez pajęczyny: miejsce siedzi w SCENIE, inaczej „pająk na pajęczynie
  //     na schodku werandy" dałby dwa konkurujące miejsca naraz.
  // `biale` tylko na wypadek serii bez `--goly` — pod stylami panelowymi problem
  // umaszczenia nie wracał (koty), więc nie jest potrzebne na co dzień.
  //
  // PILOT 2026-10-01 (12 szt., V4 Styles precise/flexible + whimsy V3) — wnioski Jakuba:
  //   • V4 `flexible` narysował kota CAŁEGO CZARNEGO mimo braku słowa „black" — prior
  //     modelu na „halloweenowy kot" to czerń. Whimsy V3 dał kontur. Zostajemy na V3.
  //   • „Mało różnorodnie" — sowa i strach na wróble wypadły (bardziej jesień niż
  //     Halloween), weszły: stos dyń, dziecko w przebraniu i KOCIOŁ jako wariant (był tylko
  //     w scenie). Mocniej w duszki, kościotrupy i pająki, czyli to, czego Jakub chciał.
  //   • Drugi pomysł na warianty — Dzień Zmarłych w stylu meksykańskim (cukrowe czaszki,
  //     szkielety z gitarą, aksamitki, alebrije) — siedzi w `zestawy.muertos` z WŁASNĄ
  //     pulą scen, bo weranda z dyniami i nawiedzony dom to nie ten świat. Mechanizm
  //     zestawów jak u króliczków: `--zestaw=muertos`, serii nie mieszamy w jednym przebiegu.
  'okolicznosciowe/halloween': {
    warianty: [
      'a carved pumpkin lantern with a wide toothy grin, triangle eyes and a curly stem, a small candle glowing inside',
      'a round friendly ghost with a wavy hem, two stubby arms raised and big round eyes',
      'a little witch in a tall pointed hat with a wide brim, sitting on a broomstick, full body fills the frame',
      'a cat with an arched back and a bristled bushy tail, wearing a tiny pointed hat',
      'a bat with wide scalloped wings spread out, big round ears and a small smiling face',
      'a smiling skeleton with a round skull and bony arms, dancing with its knees bent, full body fills the frame',
      'a mummy wrapped in loose trailing bandages with one eye peeking out, arms stretched forward, full body fills the frame',
      'a little vampire boy with a high stand-up collar, a flowing cape and two small fangs, full body fills the frame',
      'a plump spider with eight bent legs and big round eyes, dangling from a single thread',
      'a tall stack of three carved pumpkins each with a different face, the smallest one on top',
      'a child in a ghost sheet costume with two eye holes, holding a pumpkin-shaped candy bucket, full body fills the frame',
      'a little round monster with one big eye, two curly horns and a wide toothy grin, full body fills the frame'
    ],
    biale: 'white cat, white hat and cape, white sky',
    sceny: SCENY.halloween, grubosc: DLA_DZIECKA, format: 'pion',
    zestawy: {
      // DZIEŃ ZMARŁYCH — świat radosny, nie straszny: kości są ozdobą, nie grozą.
      // Każdy wariant to inna sylwetka (sama czaszka, czaszka w sombrero, szkielet
      // z gitarą, w sukni, z trąbką, na rowerze), więc test konturu przechodzi.
      // Bez nazw własnych i postaci z filmów — pies jest „thin hairless dog with tall ears",
      // nie z imienia. Jedna postać w kadrze: para tańczących szkieletów odpadła, bo to
      // dwie twarze do zepsucia (lekcja z syrenek). Motyl jest tu celowo — w tej tradycji
      // to symbol powracających dusz — ale wzorzysty, żeby nie wpadł w `zwierzeta/motyle`.
      muertos: {
        warianty: [
          'a sugar skull with flower petals drawn around the eyes and swirl patterns on the forehead',
          'a sugar skull wearing a wide-brimmed sombrero decorated with a band of flowers',
          'a smiling skeleton in a wide-brimmed sombrero strumming a guitar, full body fills the frame',
          'a skeleton girl in a long ruffled dress with a crown of round marigold flowers, full body fills the frame',
          'a skeleton boy in a vest and bow tie holding a tall candle, full body fills the frame',
          'a skeleton mariachi with a wide sombrero playing a trumpet, full body fills the frame',
          // Pierwsza wersja „thin hairless dog with tall ears" wyszła jak kot sfinks — ogon
          // i słowo „dog" dwa razy, żeby sylwetka była psia.
          'a slim dog with a long thin curled tail, a narrow dog snout and tall pointed ears, wearing a collar of flowers',
          'a fantastical winged creature with a jaguar body, feathered wings and curled horns, covered in swirl and dot patterns',
          'a skeleton riding a bicycle with a basket full of round marigold flowers, full body fills the frame',
          'a skeleton child in a striped poncho holding a round sweet bread with a bone pattern on top, full body fills the frame',
          'a butterfly with large wings patterned with small skulls and flower shapes',
          'a tiered altar table draped in cloth with tall candles, a vase of marigolds and a framed picture'
        ],
        sceny: SCENY.muertos
      },
      // KLASYKA — prośba Jakuba po drugiej serii: „czarownice, kościotrupy, pająki, dynie".
      // Cztery motywy po trzy odsłony, każda odsłona to inna sylwetka (czarownica przy
      // kotle / z księgą / w locie; szkielet w cylindrze / z bębnem / na dyni; pająk
      // w sieci / w cylindrze / tańczący; dynia w kapeluszu / stos / ze skrzydłami).
      // Pajęczyna wchodzi tu świadomie jako wariant, ale „thick strands", bo cienka
      // siatka to gęsty sztrych. Sceny wspólne z główną pulą `halloween`.
      klasyka: {
        warianty: [
          'a witch in a tall pointed hat stirring a big round cauldron with a long wooden spoon, full body fills the frame',
          'a witch in a tall pointed hat and striped stockings reading a big open spell book, full body fills the frame',
          'a witch flying on a broomstick with a long cloak streaming behind her, full body fills the frame',
          'a little wizard boy in a tall pointed hat holding a wand with a star on the tip, full body fills the frame',
          'a skeleton in a top hat and bow tie tipping its hat with one bony hand, full body fills the frame',
          'a skeleton playing a round drum with two drumsticks, full body fills the frame',
          'a skeleton sitting on top of a big carved pumpkin with its bony legs dangling, full body fills the frame',
          'a round spider with big eyes sitting in the centre of a large cobweb made of thick strands',
          'a spider with eight long bent legs wearing a tiny top hat and holding a lollipop',
          'a carved pumpkin lantern wearing a tall pointed hat, with a wide grin and a candle inside',
          'a pile of round pumpkins of different sizes with one carved grinning face in the middle',
          'a carved pumpkin lantern with scalloped bat wings and a curly stem, flying in the air'
        ]
      }
    }
  },
  // WSZYSTKICH ŚWIĘTYCH — nowa kategoria (2026-10-01), sąsiadka halloween w czasie, ale
  // ODWROTNA w nastroju: zaduma zamiast straszenia. Dlatego osobne pule scen i ani jednego
  // wspólnego rekwizytu z `halloween` (bez dyń, pajęczyn, księżyca „nad nawiedzonym domem").
  // Dwa światy, więc dwa zestawy:
  //   • główny — SYMBOLE i ludzie 1 listopada: aniołki, znicze, chryzantemy, dziecko
  //     z lampionem w procesji, gołąb, przebranie na Bal Wszystkich Świętych
  //   • `zestawy.swieci` — dwunastu świętych, każdy rozpoznawalny po ATRYBUCIE widocznym
  //     w konturze (ptak na dłoni, smok u stóp, wiadro, klucze, wieża, lilia). Aureola
  //     to pierścień nad głową, nie „glowing" — słowo o świetle ciągnie w gradienty.
  // Zasady z wróżek i syrenek: jedna postać, `full body fills the frame`, bez masy ciała.
  // Wyjątki świadome: św. Franciszek ma ptaki (małe, bez twarzy), św. Hubert jelenia
  // (to JEST jego atrybut), św. Krzysztof dziecko na ramieniu (druga twarz, ale bez
  // niego nie da się go rozpoznać — jeśli wyjdzie źle, wypada przy dogrywce).
  // Pominięci celowo: św. Mikołaj biskup (model narysuje Mikołaja z saniami), postacie
  // z żywej pamięci (prawdziwy wizerunek to inna kategoria ryzyka), św. Antoni
  // (Dzieciątko na ręku = druga twarz bez konieczności).
  // Bez kolorów w promptach („brązowy habit", „czerwony płaszcz") — kolor nie istnieje
  // w kolorowance, a „red" to token do zamalowania.
  'okolicznosciowe/wszystkich-swietych': {
    warianty: [
      'a little angel with big rounded feathered wings and a halo ring, hands folded in prayer, full body fills the frame',
      'a kneeling angel with tall narrow wings holding a lit candle in both hands, full body fills the frame',
      'an angel child with small wings playing a long straight trumpet, full body fills the frame',
      'a tall grave lantern with a glass dome, a lit candle inside and a decorative pointed lid',
      'a round glass grave candle shaped like a cup with a flame inside, beside three smaller ones',
      'a big round chrysanthemum bloom with layered curling petals growing in a clay pot',
      'a bouquet of chrysanthemums with a few leaves tied together with a wide ribbon',
      'a girl in a long coat and knitted hat holding a lit lantern on a stick, full body fills the frame',
      'a boy in a coat and scarf carrying a pot of chrysanthemums with both hands, full body fills the frame',
      'a dove with wings spread wide holding an olive twig in its beak',
      'a child dressed as an angel for a saints parade, with cardboard wings and a tinsel halo, holding a paper star, full body fills the frame',
      'a round wreath of chrysanthemums and autumn leaves with a wide ribbon bow at the bottom'
    ],
    biale: 'white robe, white wings, white halo',
    sceny: SCENY.zaduszki, grubosc: DEKORACYJNE, format: 'pion',
    zestawy: {
      swieci: {
        warianty: [
          'a bearded saint in a hooded robe with a rope belt and a halo ring, a small bird perched on his outstretched hand, full body fills the frame',
          'a knight saint in plate armour with a halo ring holding a long lance, a small dragon curled at his feet, full body fills the frame',
          'a saint in a soldier cloak with a halo ring pouring water from a wooden bucket onto a small burning house, full body fills the frame',
          'a saint with a halo ring sitting on a horse, cutting his wide cloak in half with a sword, full body fills the frame',
          'a saint queen with a halo ring and a tall crown, holding a small model of a church in both hands, full body fills the frame',
          'an archangel in armour with large wings and a halo ring, a raised sword and a round shield, full body fills the frame',
          'a saint with a halo ring holding a tall lily, a carpenter saw and a wooden square at his feet, full body fills the frame',
          'a saint with a halo ring and a short beard holding two large crossed keys, full body fills the frame',
          'a saint woman with a halo ring and a long veil playing a small harp, full body fills the frame',
          'a saint woman with a halo ring in a long robe holding a tall tower with three windows, full body fills the frame',
          'a hunter saint with a halo ring kneeling before a deer with a cross standing between its antlers, full body fills the frame',
          'a tall saint with a halo ring and a wooden staff wading through a river with a small child sitting on his shoulder, full body fills the frame'
        ],
        // PODPISY — lista równoległa do `warianty`, ta sama kolejność. Trafiają na biały
        // pasek pod rysunkiem przy wektoryzacji (scripts/lib/podpis.mjs). Forma pełna,
        // z przydomkiem („z Asyżu"), bo imię samo bywa wieloznaczne — decyzja Jakuba.
        // „Królowa z kościołem" to ikonograficznie św. Jadwiga Śląska (model kościoła w dłoniach).
        podpisy: [
          'św. Franciszek z Asyżu',
          'św. Jerzy',
          'św. Florian',
          'św. Marcin z Tours',
          'św. Jadwiga Śląska',
          'św. Michał Archanioł',
          'św. Józef',
          'św. Piotr Apostoł',
          'św. Cecylia',
          'św. Barbara',
          'św. Hubert',
          'św. Krzysztof'
        ],
        sceny: SCENY.sakralne
      },
      // Druga dwunastka świętych (prośba Jakuba o „kolejnych"). Ten sam filtr: atrybut
      // w KONTURZE, nie w kolorze ani w napisie. Narzędzia męczeństwa wchodzą tylko tam,
      // gdzie są ikonograficznym znakiem rozpoznawczym od wieków (koło św. Katarzyny,
      // krzyż św. Andrzeja); ruszt św. Wawrzyńca odpadł jako zbyt dosłowny dla dziecka.
      // Biskupi tylko z atrybutem, którego Mikołaj nie ma (wiosło św. Wojciecha) —
      // sama mitra z pastorałem to dla modelu „bishop", a stamtąd krok do Santa Clausa.
      // Róże są u dwóch (Elżbieta w fartuchu, Teresa z krzyżem) — różni je sylwetka:
      // królowa w koronie kontra zakonnica w welonie.
      swieci2: {
        warianty: [
          'a saint girl with a halo ring wearing a crown of lit candles on her head, holding a small oil lamp, full body fills the frame',
          'a saint woman with a halo ring and a crown standing beside a large spoked wooden wheel, holding a palm branch, full body fills the frame',
          'a saint in a rough fur tunic with a halo ring holding a tall staff topped with a cross, a small lamb at his feet, full body fills the frame',
          'a bearded saint with a halo ring and a long robe holding a sword point down and a thick book, full body fills the frame',
          'a bearded saint with a halo ring standing beside a large X-shaped wooden cross, full body fills the frame',
          'a bishop saint with a tall pointed mitre and a halo ring holding a long wooden oar, full body fills the frame',
          'a saint queen with a halo ring and a small crown holding up her apron full of roses, full body fills the frame',
          'a young saint girl with a halo ring and long hair holding a small lamb in her arms, full body fills the frame',
          'a pilgrim saint with a halo ring in a wide-brimmed hat with a scallop shell, holding a tall staff with a gourd, full body fills the frame',
          'a monk saint with a halo ring in a hooded robe holding an open book, a raven perched on a stump beside him, full body fills the frame',
          'a young nun saint with a halo ring in a long veil holding a crucifix with a bunch of roses, full body fills the frame',
          'an archangel with large wings and a halo ring holding a tall lily and a long straight trumpet, full body fills the frame'
        ],
        podpisy: [
          'św. Łucja',
          'św. Katarzyna Aleksandryjska',
          'św. Jan Chrzciciel',
          'św. Paweł Apostoł',
          'św. Andrzej Apostoł',
          'św. Wojciech',
          'św. Elżbieta Węgierska',
          'św. Agnieszka',
          'św. Jakub Apostoł',
          'św. Benedykt z Nursji',
          'św. Teresa z Lisieux',
          'św. Gabriel Archanioł'
        ],
        sceny: SCENY.sakralne
      },
      // WYNIK PIERWSZEJ SERII (2026-10-01, whimsy 30 + nautical 8): 36/38 rozpoznawalnych.
      // Atrybuty, które model zgubił i które trzeba przepisać PRZED dogrywką:
      //   • św. Piotr: „two large crossed keys" → DWA KRZYŻE. Klucz trzeba opisać
      //     kształtem: „a pair of big old-fashioned door keys with round bows, crossed in an X"
      //   • św. Andrzej: „X-shaped cross" → zwykły krzyż łaciński. Opisać geometrią:
      //     „two long wooden beams crossing diagonally like the letter X"
      //   • św. Wojciech: „oar" → pastorał (bishop ciągnie crozier). „a long boat oar with
      //     a wide flat blade, held like a staff" i mitra dopiero po wiośle
      //   • św. Izydor: „plough" → wiadro. „a wooden plough with a curved iron blade and two handles"
      //   • św. Łukasz: wół → baranek (model ma jedno „zwierzę u stóp świętego"). Dać
      //     „a large ox with wide horns lying beside him"
      // Działa bez poprawek: Franciszek, Jerzy (smok mały, ale jest), Marcin, królowa
      // z kościołem, Michał, Cecylia, Hubert, Krzysztof, Łucja, Katarzyna, Jan Chrzciciel,
      // Paweł, Elżbieta, Agnieszka, Benedykt, Teresa, Kazimierz, Magdalena, Marta, Jacek
      // (monstrancja zasłania mu twarz — i dobrze, jedna twarz mniej do zepsucia).
      // Sześciu dodatkowych — polscy i „zawodowi" patroni, o których pyta się w szkole.
      // Sześć wariantów × sześć scen = 36 par, wystarczy na dogrywkę.
      swieci3: {
        warianty: [
          'a young prince saint with a halo ring and a crown holding a tall lily, full body fills the frame',
          'a farmer saint with a halo ring and a straw hat holding a simple wooden plough, full body fills the frame',
          'a saint with a halo ring painting at a wooden easel, a small ox lying beside him, full body fills the frame',
          'a saint woman with a halo ring and very long loose hair holding a round jar with a lid, full body fills the frame',
          'a saint woman with a halo ring in an apron holding a ladle, a bunch of keys hanging at her belt, full body fills the frame',
          'a monk saint with a halo ring in a hooded robe holding up a tall monstrance with straight rays, full body fills the frame'
        ],
        podpisy: [
          'św. Kazimierz Królewicz',
          'św. Izydor Oracz',
          'św. Łukasz Ewangelista',
          'św. Maria Magdalena',
          'św. Marta z Betanii',
          'św. Jacek Odrowąż'
        ],
        sceny: SCENY.sakralne
      }
    }
  },
  // PREZENTY (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 13 z 50). Rodziny, które tam są: jedno pudełko z kokardą, stos pudełek,
  // pudełka we wzory (serca, gwiazdki), worek prezentów, prezent wśród liści, prezenty pod
  // choinką i przy kominku, zwierzak urodzinowy z paczkami, auto z prezentami na dachu,
  // arkusze drobnych walentynkowych ikon (tych NIE odtwarzam — to nie prezent, tylko
  // zbiór ikonek, a „serce" ma własną kategorię).
  //
  // Pudełko to prostopadłościan, więc oś wariantu to KSZTAŁT OPAKOWANIA i UKŁAD paczek:
  // sześcian, wieża, okrągłe pudło, serce, torba, worek, cukierek. Okazja (urodziny,
  // Boże Narodzenie, walentynki) wchodzi SCENĄ, nie wariantem.
  // Kuzyni: `jedzenie/torty` (bez tortu i świeczek), `serce` (serce tylko jako kształt
  // pudełka, raz), `zwierzeta/mis` (miś raz, wychyla się z pudełka).
  // BEZ NAPISÓW: obecny liść 49 ma „FOR YOU" na paczkach — u nas bilecik jest „blank",
  // żadnych etykiet. Wzór na papierze to „big stars", nie paski ani kratka (czerń).
  'zabawki/prezenty': {
    warianty: [
      'one big gift box with a lid, a wide ribbon around it and a big looped bow on top',
      'a tall tower of four gift boxes of different sizes stacked one on another, with a bow on the top one',
      'a round hat-box gift with a lid, a ribbon around it and a big bow on top',
      'three gift boxes side by side, one tall and narrow, one wide and flat, one small cube, each with a different bow',
      'an open gift box with its lid tilted to one side and a teddy bear peeking out over the edge',
      'a gift bag with two rope handles, a blank tag on a string and tissue paper sticking out of the top',
      'a big sack tied with a cord, full of gift boxes with a few boxes spilling out beside it',
      'a heart-shaped gift box with a lid and a ribbon bow on top',
      'a gift box wrapped in paper with big stars, a wide ribbon and a huge bow with long curly tails',
      'a smiling gift box character with big eyes, little arms and legs and a bow on its head, waving one hand',
      'a gift wrapped like a big candy, twisted at both ends and tied with two ribbon bows',
      'a little toy car carrying three gift boxes tied on its roof'
    ],
    sceny: SCENY.prezentowe, grubosc: DLA_MALUCHA, format: 'pion'
  },
  // SERCE (Delfina, 2026-11-27).
  //
  // Serce to symbol, nie przedmiot — sam obrys jest zawsze ten sam, więc oś wariantu to
  // to, co do serca DOCHODZI i zmienia sylwetkę: kokarda, skrzydła, strzała, korona,
  // sznurek balonu, wianek, dziurka od klucza. Układ jak przy tortach, od prostego do
  // bogatego: gładkie serce dla malucha (1), serca z jednym dodatkiem (2–9, 11) i dwa
  // serca wypełnione wzorem (10, 12) — strona obiecuje „od prostych serduszek dla
  // najmłodszych po bardziej ozdobne wzory i mandale" oraz kwiaty i kokardki.
  //
  // „Heart" to pojęcie wysycone (jak „mermaid"), więc kotwicy nie trzeba. Jedyny kuzyn
  // to serce anatomiczne — nie ma tu słów „beating", „real" ani „human".
  //
  // BEZ NAPISÓW: żadnych wstążek z tekstem, listów ani bilecików — litery w kadrze
  // wychodzą śmieciowe. BEZ DŁONI trzymających serce (pięć palców do zepsucia).
  // Jedyna buzia w kategorii to serduszko-postać (5).
  //
  // Wzór w 10 to „big simple patterns" w kilku polach, nie drobna kratka — co drugie
  // pole kratki wychodzi czarne.
  //
  // Ławka rezerwowych: serce w sercu (trzy obrysy jeden w drugim), bombonierka w kształcie
  // serca, lizak-serce, miś tulący serce (kuzyn: `zwierzeta/mis`, miś przejąłby kadr).
  'serce': {
    warianty: [
      'a big plain heart with a smooth thick outline',
      'a big heart with a wide ribbon bow tied on top',
      'a big heart with a pair of feathered angel wings and a small halo above it',
      'a big heart pierced by an arrow with a feathered tail',
      'a smiling heart character with big eyes, little arms and legs, waving one hand',
      'three heart-shaped balloons on curly strings tied together at the bottom',
      'a heart-shaped wreath made of big roses and leaves',
      'two hearts side by side overlapping, one bigger and one smaller',
      'a big heart wearing a crown with round jewels',
      'a big heart divided into sections, each filled with a different big simple pattern of dots, waves and petals',
      'a heart-shaped padlock with a keyhole and a small key hanging beside it',
      'a big heart filled with a mandala of layered petals and teardrops spreading from its centre'
    ],
    sceny: SCENY.serduszkowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  // Dom to budynek — stoi w krajobrazie, nie rośnie w doniczce.
  'dom':                       { warianty: [], sceny: SCENY.krajobraz,grubosc: DLA_DZIECKA, format: 'poziom' },
  'telefon':                   { warianty: [], sceny: SCENY.przedmiot,grubosc: DLA_DZIECKA, format: 'pion' },
  // MIKOŁAJ (Delfina, 2026-12-11) — NOWA kategoria, bez liści ze stocka. Jeden bohater,
  // więc oś wariantu to POZA I REKWIZYT (jak przy sercu: to, co dochodzi do sylwetki),
  // a choinka, kominek, komin i warsztat siedzą w puli scen `mikolajowe`.
  // SĄSIEDZI: `swiateczne` (Mikołaj trzyma worek oburącz / w fotelu z kubkiem / z dzwonkiem)
  // i `pory-roku/zima` → `swieta` (worek przez ramię / sanie z jednym reniferem) — tych
  // sześciu odsłon tu NIE MA. Strona obiecuje renifery i elfy, więc dwa warianty (3, 4)
  // świadomie mają drugą istotę w kadrze; jeśli wyjdą źle, wypadają w selekcji.
  // Wariant 11 to św. Mikołaj biskup (6 grudnia, ciekawostka na stronie) — kotwicą jest
  // mitra i pastorał, bez słowa „Santa", inaczej model narysuje czapkę z pomponem.
  // Bez kolorów („red suit" to token do zamalowania), bez listów i napisów.
  'mikolaj': {
    warianty: [
      'Santa Claus with a long curly beard pulling a wrapped present out of a big open sack at his feet, full body fills the frame',
      'Santa Claus sitting in a wooden sleigh with curled runners and holding the reins, wrapped presents piled behind him',
      'Santa Claus feeding a carrot to a reindeer with tall branching antlers and a harness with round bells, full body fills the frame',
      'Santa Claus bending down to take a wrapped present from a little elf in a pointed hat and curly-toed shoes, full body fills the frame',
      'Santa Claus carrying a tall wobbling stack of four gift boxes in both arms, full body fills the frame',
      'Santa Claus waving one hand and leaning on a giant candy cane like a walking stick, full body fills the frame',
      'a big smiling Santa Claus face with a fluffy curly beard, round cheeks, small round glasses and a hat with a pompom tipped to one side',
      'Santa Claus tiptoeing with one finger to his lips and a small sack on his back, full body fills the frame',
      'Santa Claus laughing with both hands on his round belly and his head thrown back, full body fills the frame',
      'Santa Claus holding a lantern in one hand and carrying a small fir tree over his shoulder, full body fills the frame',
      'Saint Nicholas as a kind old bishop with a long beard, a tall pointed mitre and a long cloak, holding a curled crosier staff and a small gift box, full body fills the frame',
      'Santa Claus kneeling on one knee and setting a gift box with a big bow down on the ground, full body fills the frame'
    ],
    biale: 'white boots, white belt, white gloves, white sky',
    sceny: SCENY.mikolajowe, grubosc: DLA_DZIECKA, format: 'pion'
  },
  // ŚWIĄTECZNE (Delfina, 2026-12-11) — NOWA kategoria, bez liści ze stocka do wzorowania.
  // Strona obiecuje: Mikołaja z workiem, renifery, elfy, aniołki, sanie, choinki, bombki,
  // wieńce, prezenty, bałwanki i zimowe scenki. Dwa światy, dwa zestawy (jak halloween):
  //   • główny — BOHATEROWIE świąt, każdy z inną sylwetką
  //   • `ozdoby` — choinka, bombki, wieniec, pierniki: rzeczy dla malucha i na wycinanki
  // SĄSIAD to `pory-roku/zima` → zestaw `swieta` (już na produkcji). Te same motywy są tu
  // w INNYCH odsłonach: Mikołaj w fotelu i z dzwonkiem, sanie bez pasażera, renifer
  // w uprzęży, bałwan w czapce Mikołaja — żeby dwie kategorie nie miały bliźniaków.
  // Prezenty wchodzą sceną i saniami; samo pudełko to `zabawki/prezenty`.
  // Mikołaj generyczny, renifer BEZ czerwonego nosa (cudza postać), żadnych napisów
  // (list do Mikołaja odpadł — litery wychodzą śmieciowe). Renifer zakotwiczony jak
  // w zimie: kryza sierści pod szyją i szerokie racice, inaczej wychodzi jeleń.
  // Postacie ludzkie: jedna w kadrze, `full body fills the frame`.
  'swiateczne': {
    warianty: [
      'Santa Claus with a long curly beard and a fur-trimmed hat holding a big sack of presents with both hands, full body fills the frame',
      'Santa Claus with a round belly and a wide belt sitting in a big armchair with a mug in his hand and slippers on his feet, full body fills the frame',
      'Santa Claus with a fluffy beard ringing a big handbell with one arm raised high, full body fills the frame',
      'a reindeer with tall branching antlers, a thick shaggy ruff of fur under its neck and broad round hooves, wearing a harness with round bells',
      'a baby reindeer with small antlers and broad round hooves sitting down, a string of big round lights tangled in its antlers',
      'a little Christmas elf in a pointed hat with a bell and curly-toed shoes painting a wooden toy horse with a brush, full body fills the frame',
      'a little angel with round feathered wings and a halo ring singing from an open songbook, full body fills the frame',
      'a snowman of three stacked snowballs wearing a Santa hat with a pompom and a knitted scarf, holding a wrapped present in its twig arms',
      'a wooden sleigh with curled runners piled high with wrapped presents and a big sack, a row of round bells along its side',
      'a carol singer child in a bobble hat and a long scarf carrying a big star on a pole, full body fills the frame',
      'a teddy bear in a Santa hat and a knitted scarf sitting and hugging a wrapped present',
      'a kitten in a Santa hat sitting inside a big Christmas stocking, with only its head and front paws showing'
    ],
    biale: 'white boots, white belt, white sky',
    sceny: SCENY.wigilijne, grubosc: DLA_DZIECKA, format: 'pion',
    zestawy: {
      ozdoby: {
        warianty: [
          'a Christmas tree with three tiers of branches, round baubles, a zigzag garland and a big star on top',
          'a small Christmas tree in a round pot decorated with ribbon bows and candy canes, a star on top',
          'a big round Christmas bauble hanging from a fir twig, decorated with a band of stars and a ribbon bow on top',
          'three Christmas baubles of different shapes hanging on ribbons in a row, one round, one teardrop and one star-shaped',
          'a round Christmas wreath of fir branches with pine cones, round berries and a wide ribbon bow at the bottom',
          'a Christmas stocking with a fluffy cuff stuffed with a candy cane, a teddy bear and a small gift box',
          'a gingerbread man cookie with icing buttons, wavy icing trim on its arms and legs and a bow tie',
          'a gingerbread house with icing trim along the roof, a candy-cane door frame and round sweets on the walls',
          'two candy canes crossed and tied together with a big ribbon bow and a sprig of holly',
          'a big Christmas bell with a ribbon bow and a sprig of holly leaves with round berries on top',
          'a tall candle in a holder ringed with fir twigs, round baubles and a ribbon bow',
          'a small wooden nativity stable with a thatched roof and an empty manger full of straw, a big star shining above'
        ]
      }
    }
  },
  // KREDKA (Delfina, 2026-12-02) — warianty wzorowane na obecnych liściach ze stocka
  // (obejrzane miniatury 13 z 49). Tam są: pojedyncza kredka świecowa w papierku,
  // pojedynczy ołówek/kredka ołówkowa, kredka albo ołówek z buzią, rząd pięciu kredek,
  // kubek z kredkami, trzy kredki z kwiatami i kilka zestawów przyborów (długopis,
  // pisak). Prawie wszystko na białej kartce. FAQ obiecuje „pojedyncze kredki, pudełka
  // z kredkami, ołówki oraz inne przybory plastyczne".
  //
  // Kredka to walec ze stożkiem, więc oś wariantu to RODZAJ (świecowa w papierku /
  // ołówkowa z zatemperowanym drewnem) i UKŁAD: jedna, rząd, wachlarz, kubek, pudełko,
  // piórnik. Kuzyni: ołówek (tu mile widziany — strona go obiecuje), długopis i pisak
  // (nie ma ich; obecne liście 37 i 45 to długopisy w kategorii o kredkach), szminka
  // (stąd `wax crayon`/`coloured pencil`, nigdy samo „stick").
  // BEZ NAPISÓW: papierek kredki ma „blank oval", bo etykieta kusi model do liter
  // (obecny liść 5 ma napis „crayon"). Kartka w wariancie 12 ma narysowane serce.
  'kredka': {
    warianty: [
      'one big wax crayon with a paper wrapper, a blank oval on its side and a rounded cone tip',
      'one big coloured pencil with a sharpened wooden tip with a zigzag edge and a flat end',
      'a smiling wax crayon character with big eyes, little arms and legs, waving one hand',
      'a row of five wax crayons standing side by side, each with a paper wrapper and a cone tip',
      'a round cup full of coloured pencils and wax crayons of different heights',
      'an open box of wax crayons with its lid flap folded back and eight crayon tips sticking out in a row',
      'three coloured pencils crossed over each other like a fan',
      'a wax crayon drawing a long curly line that ends in a big star',
      'a short stubby coloured pencil beside a pencil sharpener with curly shavings',
      'a half-open pencil case with a zip, with coloured pencils and a wax crayon sticking out',
      'a wax crayon, a coloured pencil and a paintbrush tied together with a ribbon bow',
      'a smiling coloured pencil character with big eyes and little arms, holding a sheet of paper with a heart drawn on it'
    ],
    sceny: SCENY.kredkowe, grubosc: DLA_MALUCHA, format: 'pion'
  },
  // LALKI (2026-12-02) — warianty wzorowane na obecnych liściach ze stocka (obejrzane
  // miniatury 20 z 50). Tam jest prawie wyłącznie JEDNA lalka, stojąca przodem, na białej
  // kartce; rodziny: szmacianka z dłońmi-rękawiczkami, pucołowata lalka-bobas, lalka
  // „modna" z długimi włosami i falbaniastą sukienką, lalka w kapeluszu, lalka w stroju
  // ludowym/kimonie. Strona obiecuje „lalki w różnych strojach, sukienki, akcesoria".
  //
  // To POSTAĆ LUDZKA, więc (księga, rozdz. 2) różnicują ją wyłącznie: włosy o zamkniętym
  // kształcie, strój, rekwizyt i poza. Żadnych słów o masie ciała. Jedyny wyjątek od
  // ludzkiej sylwetki to matrioszka (8) — inny obrys, prosta dla malucha.
  // Każdy wariant zaczyna się od `a ... doll`, bo bez tego wychodzi po prostu dziewczynka.
  //
  // Kuzyni: `fantasy/ksiezniczki` (bez korony, tiary i sukni balowej), `fantasy/wrozki`
  // (bez skrzydeł — obecna galeria ma dwie skrzydlate lalki, świadomie ich nie odtwarzam),
  // `zwierzeta/mis` (miś tylko raz, mały, w rękach lalki — to jedyna druga buzia w zestawie).
  // Bez wzorów typu paski/kratka/grochy na ubraniach: co drugie pole wychodzi czarne.
  // Bez marek i lalek z nazwami własnymi; lalka „modna" jest dziecięca, nie dorosła.
  'zabawki/lalki': {
    warianty: [
      'a rag doll with yarn braids tied with bows, round button eyes, mitten hands and a pinafore dress with a big patch pocket, full body fills the frame',
      'a baby doll with a round head and a single curl on top, wearing a bonnet tied under the chin and a romper with big buttons, sitting with its legs stretched out, full body fills the frame',
      'a doll with two big round hair buns, a dress with a round collar and a wide puffy skirt, and strap shoes, standing with her arms out, full body fills the frame',
      'a doll with long wavy hair down to her waist, a headband with a flower and a dress with three layers of ruffles, holding her skirt out with both hands, full body fills the frame',
      'a doll with a short bob under a wide-brimmed hat with a ribbon, wearing a coat with big round buttons and ankle boots, full body fills the frame',
      'a doll with two high pigtails wearing dungarees with a heart-shaped pocket over a plain T-shirt and sneakers, waving one hand, full body fills the frame',
      'a ballerina doll with her hair in a top bun, a tutu skirt and ribbon-laced ballet shoes, standing on tiptoe with one arm raised, full body fills the frame',
      'a wooden nesting doll with a rounded egg-shaped body, a headscarf tied under the chin and one big flower painted on its front, the doll fills the frame',
      'a doll in a long nightgown and a nightcap with a pompom, hugging a small teddy bear, full body fills the frame',
      'a doll with curly hair and a big bow on top, wearing a party dress with puff sleeves and a wide sash, holding a small handbag, full body fills the frame',
      'a doll in a raincoat with a hood and rubber boots, holding an open umbrella, full body fills the frame',
      'a doll with one long braid over her shoulder and a flower wreath on her head, wearing a folk dress with an apron and laced boots, full body fills the frame'
    ],
    sceny: SCENY.lalkowe, grubosc: DEKORACYJNE, format: 'pion'
  },
  'znaki-drogowe':             { warianty: [], sceny: SCENY.ulica,    grubosc: DLA_MALUCHA, format: 'pion' },

  // ══ PORY ROKU ══════════════════════════════════════════════════════════════
  // Osobliwość: tu TEMATEM jest pora roku, więc oś wariantu to motyw sezonowy,
  // a scena musi być neutralna. Do opracowania własną pulą scen sezonowych.
  // `krajobraz` jest neutralny — nie narzuca własnego bohatera, bo tu bohaterem
  // jest motyw sezonowy z osi wariantów.
  'pory-roku/wiosna': { warianty: [], sceny: SCENY.krajobraz, grubosc: DLA_DZIECKA, format: 'poziom' },
  'pory-roku/lato':   { warianty: [], sceny: SCENY.krajobraz, grubosc: DLA_DZIECKA, format: 'poziom' },
  'pory-roku/jesien': { warianty: [], sceny: SCENY.krajobraz, grubosc: DLA_DZIECKA, format: 'poziom' },
  // ZIMA (2026-11-08) — pierwsza z pór roku. Strona obiecuje bałwany, sanki, śnieżki,
  // igloo, renifery, pingwiny, niedźwiedzie polarne i Mikołaja (serwis nie ma osobnej
  // kategorii świątecznej, więc Mikołaj mieszka tutaj). Trzy światy, trzy zestawy:
  //   • główny — zimowa przyroda i symbole (pula `zima`)
  //   • `zabawy` — dziecko w ruchu na śniegu (pula `zima`)
  //   • `swieta` — Mikołaj, choinka, pierniki (pula `gwiazdka`)
  // Pułapki sąsiedniego obiektu:
  //   • DANIEL → ŁOŚ. Łopatowate poroże to też cecha łosia, więc kotwicą jest DROBNOŚĆ:
  //     wąska główka, cienkie nogi, długi ogon. Bez cętek — łaty model zaczernia.
  //   • DANIEL ↔ RENIFER. Renifer zakotwiczony na kryzie z sierści pod szyją i szerokich
  //     racicach, których daniel nie ma. Bez czerwonego nosa (cudza postać).
  //   • ZAJĄC/LIS — lis polarny zamiast zająca bielaka, bo bielak bez czarnych końcówek
  //     uszu to po prostu królik (`zwierzeta/kroliczki`).
  'pory-roku/zima': {
    warianty: [
      'a snowman made of three stacked snowballs with a carrot nose, a top hat, a knitted scarf and twig arms',
      'a short two-ball snowman wearing fluffy earmuffs and holding a straw broom in one twig arm',
      'a reindeer with tall branching antlers, a thick shaggy ruff of fur under its neck and broad round hooves',
      'a slender fallow deer stag with a small narrow head, thin long legs, a long tail and flat palm-shaped antlers edged with points',
      'a snowy owl with big round eyes and fluffy feathered feet perched on a stump',
      'an igloo built of rounded ice blocks with an arched tunnel entrance',
      'a giant six-armed snowflake with branching crystal arms, each arm ending in a small star shape',
      'a penguin in a knitted bobble hat gliding on ice skates with its flippers spread wide',
      'a round polar bear cub sitting up on its hind legs and holding a snowball in its paws',
      'a wooden bird feeder with a pitched roof on a pole, two small round birds pecking at seeds',
      'a small log cabin with a thick layer of snow on the roof, long icicles along the eaves and a smoking chimney',
      'an arctic fox curled up with its huge bushy tail wrapped around its nose'
    ],
    biale: 'white snow, white sky',
    sceny: SCENY.zima, grubosc: DLA_DZIECKA, format: 'poziom',
    zestawy: {
      // ZABAWY — strona ma sekcję „śnieżne przygody". Jedno dziecko w kadrze (bitwa
      // na śnieżki dwojga = dwie twarze do zepsucia, lekcja z syrenek), więc rzut
      // śnieżką jest solo, a kulig to koń i sanie bez pasażerów.
      // Morsowanie to niespodzianka — polski zimowy fenomen, którego stock nie ma.
      // Ryzyko: przerębel kłóci się z częścią scen (wzgórze, uliczka); jeśli w pilocie
      // wyjdzie bzdura, wariant wylatuje, scen nie ruszamy.
      zabawy: {
        warianty: [
          'a child in a bobble hat and a puffy jacket sliding downhill on a wooden sled with curled runners, full body fills the frame',
          'a child in mittens throwing a snowball with one arm raised high, a small pile of snowballs at its feet, full body fills the frame',
          'a child on skis with two ski poles and goggles pushed up on a bobble hat, full body fills the frame',
          'a girl ice skating with her arms spread out and a long striped scarf flying behind her, full body fills the frame',
          'a child lying on its back in the snow making a snow angel with arms and legs spread wide',
          'a child pushing a huge snowball that is taller than itself, full body fills the frame',
          'a child on a snowboard jumping with knees bent and arms out for balance, full body fills the frame',
          'a child in ice skates and a helmet holding a hockey stick and a puck, full body fills the frame',
          'a snow castle with round towers, crenellated walls, an arched gate and a little flag on top',
          'a wooden sleigh with curled runners pulled by a horse in a harness with round bells',
          'a cheerful ice swimmer in a woolly bobble hat, waist-deep in a round hole cut in the ice, both arms raised',
          'a child in a bobble hat and mittens catching snowflakes on its tongue, full body fills the frame'
        ]
      },
      // ŚWIĘTA — strona obiecuje Mikołaja, choinki i szopki. Mikołaj generyczny (broda,
      // czapka z pomponem, worek), bez renifera z czerwonym nosem. Szopka BEZ postaci
      // ludzkich — stajenka, żłób i gwiazda wystarczą, a każda postać to twarz do zepsucia.
      // Wieniec adwentowy zamiast czwartego renifera — polska tradycja, mocny obrys.
      swieta: {
        warianty: [
          'Santa Claus with a long curly beard and a fur-trimmed hat carrying a big sack of presents over his shoulder, full body fills the frame',
          'Santa Claus in a wooden sleigh piled with presents, pulled by one reindeer with tall branching antlers',
          'a decorated Christmas tree with round baubles, a garland of beads and a big star on top, wrapped presents underneath',
          'a gingerbread house with icing trim along the roof, a candy-cane door frame and round sweets on the walls',
          'a gingerbread man cookie with icing buttons, wavy icing trim on its arms and legs and a bow tie',
          'a little elf in a pointed hat with a bell and curly-toed shoes carrying a wrapped present, full body fills the frame',
          'a little angel with round feathered wings, a halo ring and a long gown holding a star, full body fills the frame',
          'three Christmas stockings with fluffy cuffs hanging in a row, each with a different pattern',
          'a big round Christmas bauble with a ribbon bow on top, decorated with snowflake and star patterns',
          'an Advent wreath of fir branches with four tall candles and ribbon bows',
          'a small wooden nativity stable with a thatched roof and an empty manger full of straw, a big star shining above',
          'a snow globe with a tiny snowman and a fir tree inside, standing on a round carved base'
        ],
        sceny: SCENY.gwiazdka
      }
    }
  },

  // ══ WZORY (nie obiekty) ════════════════════════════════════════════════════
  // Druga oś to UKŁAD, nie scena — ornament nigdzie nie stoi.
  // Mandala: JEDYNA dotąd kategoria bez bohatera. Nie ma sylwetki do trzymania ani sceny,
  // w której coś stoi, więc obie osie znaczą tu co innego niż wszędzie indziej:
  // oś pierwsza to SŁOWNIK ORNAMENTU (z czego zbudowany jest wzór), druga to STRUKTURA
  // (jak gęsto rozłożona jest materia) — patrz `STRUKTURY` w sceny.mjs.
  //
  // GŁÓWNE RYZYKO TEJ KATEGORII TO CZERŃ, i jest inne niż przy zwierzętach. Tam czerń brała
  // się z tła albo z umaszczenia; tutaj bierze się z tego, że PRAWDZIWA sztuka mandalowa ma
  // co drugi segment zamalowany na czarno. Model poproszony o mandalę ma pełne prawo narysować
  // ozdobną grafikę zamiast niepokolorowanej kolorowanki. Dlatego z pilota wykluczone są style,
  // które lite plamy dawały już na zwierzętach (elegant-contemporary 13–15%, rustic-elegance).
  //
  // Motywy dobrane pod POLE DO ZAMALOWANIA, nie pod urodę na ekranie. Wypadły trzy z poprzedniej
  // wersji: „concentric beaded rings" (koraliki to pola wielkości ziarna, a do tego to struktura,
  // nie motyw — należała do drugiej osi), „small stars" (to samo, stąd teraz gwiazdy ośmioramienne)
  // oraz jeden z dwóch bliźniaczych opisów łezek — „lotus petals and teardrops" bił się z „paisley
  // teardrop motifs", a lotos ma własną, mocniejszą cechę: warstwy.
  // Doszły witraże: gruby ołów między szybkami to najlepszy możliwy materiał na kolorowankę,
  // bo daje duże, jednoznacznie zamknięte pola.
  'dla-doroslych/mandala': {
    warianty: [
      'a mandala of layered flower petals',
      'a mandala of interlocking triangles and diamonds',
      'a mandala of pointed star rays',
      'a mandala of curling leaves and vines',
      'a mandala of lotus petals opening in tiers',
      'a mandala of lace-like scalloped arches',
      'a mandala of feathers fanning outward',
      'a mandala of paisley teardrop motifs',
      'a mandala of fish scales and folding fans',
      'a mandala of celtic knotwork loops',
      'a mandala of crescent moons and eight-pointed stars',
      'a mandala of stained-glass panes divided by thick leading'
    ],
    sceny: STRUKTURY, grubosc: DLA_DOROSLEGO, format: 'kwadrat',

    // ── Drugi zestaw: --zestaw=tematyczne ─────────────────────────────────────
    // Dwunastka wyżej jest czysto ornamentalna i to ona odpowiada frazie „mandala".
    // Ten zestaw stoi obok niej, nie zamiast, i jest ZAKŁADEM, nie pewniakiem.
    //
    // Powód biznesowy: w kolorowankach dla dorosłych najlepiej sprzedają się mandale
    // TEMATYCZNE — rozpoznawalny motyw zbudowany z ornamentu (sowa, drzewo życia, słońce
    // i księżyc). Mają własne frazy w wyszukiwarce, których sam ornament nie złapie.
    //
    // Powód ostrożności: to zadanie DWUKROTNIE trudniejsze od zwykłej mandali, bo obraz musi
    // być naraz rozpoznawalnym obiektem i symetrycznym wzorem. Model ma dwa sposoby, żeby to
    // spartaczyć: narysować zwykłe zwierzę z ornamentem w tle albo utopić temat w koronce.
    // Dlatego każdy wariant nazywa wprost, że sylwetka ma być ZBUDOWANA z ornamentu.
    //
    // Sowa i motyl są tu świadomie, mimo że serwis ma `zwierzeta/motyle` — mandala z motyla
    // to inny produkt i inna fraza niż kolorowanka z motylem, a symetria dwuosiowa motyla
    // jest dla tego zadania idealna.
    zestawy: {
      tematyczne: {
        warianty: [
          'a mandala shaped like an owl, its body built from ornamental rings',
          'a mandala shaped like a butterfly, its wings built from ornamental panels',
          'a mandala shaped like a tree of life, its branches curving into a circle',
          'a mandala of a sun and a crescent moon sharing one round frame',
          'a mandala shaped like an elephant head, its ears built from ornamental panels',
          'a mandala of ocean waves, shells and starfish in ornamental rings',
          'a mandala shaped like a rose seen from directly above, petal on petal',
          'a mandala of a horse head built from ornamental scrollwork',
          'a mandala of snowflake arms meeting at a six-sided hub',
          'a mandala shaped like a peacock tail fanned into a full circle',
          'a mandala of hot air balloons and clouds in ornamental rings',
          'a mandala shaped like a cat face, its fur built from ornamental scrolls'
        ]
      }
    }
  },

  'dla-doroslych/antystresowe': { warianty: [], sceny: UKLADY, grubosc: DLA_DOROSLEGO, format: 'kwadrat' },

  // ══ MECHANICZNE ════════════════════════════════════════════════════════════
  // Te kategorie NIE mają własnego tematu — opisują sposób kolorowania. Temat
  // pożyczają z innych kategorii, a różnicuje je naniesiona siatka numerów albo kodów.
  // Wymagają osobnego podejścia; nie da się ich zrobić samym krzyżowaniem osi.
  'dla-doroslych/po-numerach': { warianty: [], sceny: UKLADY, grubosc: DLA_DOROSLEGO, format: 'pion' },
  'wedlug-kodu':               { warianty: [], sceny: UKLADY, grubosc: DLA_DZIECKA,   format: 'pion' },

  // ══ JASZCZURKI ═════════════════════════════════════════════════════════════
  // Była kategorią testową (wzorzec do kalibracji pipeline'u) i przy okazji dorobiła się
  // dość materiału, żeby wejść do serwisu — od 2026-07-30 jest pełnoprawną kategorią
  // pod /zwierzeta/jaszczurki/. Klucz musi być pełną ścieżką contentu jak reszta rejestru,
  // inaczej stat-kategorie raportuje ją jako sierotę „w księdze, ale nie ma w content".
  // Warianty zostają bez zmian: każdy opisuje inną SYLWETKĘ, co jest warunkiem
  // rozróżnialności przy stylach „zabawkowych" pokroju Whimsy Playland.
  'zwierzeta/jaszczurki': {
    warianty: [
      'a chameleon with a curled spiral tail and bulging eyes',
      'a gecko with wide round toe pads',
      'a frilled lizard with a wide neck frill spread out',
      'an iguana with a row of spines along its back',
      'a horned lizard with a flat round body',
      'a slender green lizard with a very long thin tail',
      'a bearded dragon with a spiky throat pouch',
      'a skink with a smooth glossy body and short legs',
      'a monitor lizard with a forked tongue out',
      'a tiny lizard with an oversized head',
      'a crested gecko with fringed eyebrows',
      'a lizard curled around a branch'
    ],
    sceny: SCENY.las, grubosc: DLA_DZIECKA, format: 'pion'
  }
}

// Ile kategorii jest gotowych — używane przez generator i raporty postępu.
export const postep = () => {
  const wszystkie = Object.entries(KATEGORIE)
  const gotowe = wszystkie.filter(([, c]) => c.warianty.length)
  return { gotowe: gotowe.length, wszystkie: wszystkie.length, nazwy: gotowe.map(([n]) => n) }
}
