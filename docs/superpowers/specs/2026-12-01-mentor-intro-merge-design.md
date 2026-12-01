# Pénzügyi mentor: intro szakasz beolvasztása a "Miben segítek?" részbe

Fájl: `penzugyi-mentor/index.html`. Jóváhagyva a beszélgetésben (2026-12-01).

## Cél és ok
Az oldal háromszor mondja ugyanazt: a hero "Ebben segítek." mondata, az intro szakasz és a "Miben segítek?" szakasz. Az intro első bekezdése szinte szó szerint ismétli a kártyákat. Egy szakaszra kell összevonni, ami rövidebb és nem ismétlődik.

## Nem cél
- A kártyák számának vagy ikonjainak változtatása.
- A hero, az akciósáv, a "Hogyan működik?", a Rólam és a Kapcsolat szakasz módosítása.
- Új stílus: a meglévő osztályokat használjuk.

## Változtatások
1. **Az `intro` szakasz törlése**, a címével együtt ("Pénzügyi mentor - Segítség, hogy jobban érezd magad a pénzügyeidben.").
2. **Új cím** a `#miben-segitek` szakaszban: "Amiben támogatlak" (a "Miben segítek?" helyett).
3. **Az erős mondat** a cím alatti bevezető sor lesz, a "Mert" nélkül: *"A pénzügyi tudatosság tanulható, a változás pedig a saját döntéseiddel kezdődik."* Kiemelt (`<strong>`) marad.
4. **Az intro első bekezdése a kártyákba olvad:**
   - Családi költségvetés: kerüljön bele a bevételek és kiadások rendszerezése.
   - Célok átbeszélése: kerüljön bele a jövő tudatosabb tervezése.
   - A megtakarítási lehetőségek már a Spórolási tippek kártyában benne vannak, ott nincs teendő.
5. **A második bekezdés** ("Nem kínálok gyors csodamegoldásokat…") a "Célok átbeszélése" kártyába kerül, nagyjából így: *"Nem gyors csodákat ígérek: a mostani helyzetedből, céljaidból és lehetőségeidből indulunk ki."* A pontos megfogalmazás az építőé, a jelentés maradjon meg.

## Approaches
- **A (választott):** a két bekezdés a kártyákba olvad, az erős mondat a cím alatt áll. Rövid és nem ismétlődik.
- B: a második bekezdés a "Hogyan működik?" Ismerkedés lépésébe kerül. A hozzáállás oda is illik, de a felhasználó a kártyákról beszélt, ezért elvetettük.
- C: az erős mondat a hero-ba kerül az "Ebben segítek." helyére. Elvetettük, mert a hero jelenleg a kérdésekre ad rövid választ.

## Építőre hagyva
- A kártyaszövegek pontos megfogalmazása (magyar, tegező, rövid, a meglévő hangnemben).
- A bevezető sor jelölése. Ha nincs hozzá megfelelő meglévő osztály, sima `<p>` legyen.
- A `#miben-segitek` horgony és a `TODO tartalom` megjegyzések maradjanak. Ellenőrizni kell, hogy semmi nem hivatkozik a törölt `.intro` osztályra (`css/mentor.css`, `js/mentor.js`, `tests/`).
