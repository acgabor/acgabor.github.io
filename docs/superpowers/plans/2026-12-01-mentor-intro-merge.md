# Pénzügyi mentor: intro beolvasztása Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Az `intro` szakasz megszűnik, a tartalma a "Miben segítek?" szakaszba (új címe: "Amiben támogatlak") olvad.

**Architecture:** Egyetlen statikus oldal (`penzugyi-mentor/index.html`) szerkesztése, a stílus a meglévő `css/mentor.css`-ben marad. A szerző döntése: szöveget ellenőrző teszt nem marad (a szövegek bármikor változhatnak), új teszt sem készül. Csak a szerkezeti tesztek maradnak.

**Tech Stack:** Statikus HTML, Bootstrap, Node beépített tesztfuttató (`node --test`).

**Spec:** `docs/superpowers/specs/2026-12-01-mentor-intro-merge-design.md`

## Global Constraints

- Magyar, tegező, rövid szövegek, a meglévő hangnemben.
- Csak a `#miben-segitek` szakasz és a törölt `intro` szakasz változik. A hero, az akciósáv, a "Hogyan működik?", a Rólam és a Kapcsolat érintetlen.
- A `#miben-segitek` horgony és a `<!-- TODO tartalom: Gábor átírja -->` megjegyzések maradnak.
- A kártyák száma és az ikonjaik nem változnak.
- Az erős mondat pontosan: `A pénzügyi tudatosság tanulható, a változás pedig a saját döntéseiddel kezdődik.` (`<strong>`-ban, "Mert" nélkül).
- Az új cím pontosan: `Amiben támogatlak`.

## Review Focus

- A navigáció "Konzultáció tartalma" linkje (`href="#miben-segitek"`) továbbra is létező id-ra mutat (a meglévő "every local reference and #fragment resolves" teszt fedi).
- A törölt `.intro` osztályra nem marad hivatkozás sem az HTML-ben, sem a CSS-ben (a `p` stílusa a bevezető sorra kell, hogy átkerüljön). Ellenőrzés kézzel, `grep`-pel.
- A régi "Miben segítek?" cím sehol nem marad.

## File Structure

- Modify: `penzugyi-mentor/index.html`: a szakasz átírása.
- Modify: `css/mentor.css`: a `.intro p` szabály helyett a bevezető sor szabálya.
- Modify: `tests/pages.test.mjs`: a szöveget ellenőrző tesztek és állítások törlése.

---

### Task 1: Intro beolvasztása a "Amiben támogatlak" szakaszba

**Files:**
- Modify: `penzugyi-mentor/index.html` (a `<section class="intro">` blokk és a `#miben-segitek` fejléce, kb. 58-69. sor; a "Családi költségvetés" és "Célok átbeszélése" kártya)
- Modify: `css/mentor.css:185-190` (`.intro p`)
- Test: `tests/pages.test.mjs`

**Interfaces:**
- Consumes: semmi.
- Produces: bevezető sor a szakasz címe alatt: `<p class="section-lead"><strong>…</strong></p>`. Az osztály csak ebben a szakaszban használt.

- [ ] **Step 1: Szöveget ellenőrző tesztek törlése a `tests/pages.test.mjs`-ből**

A szerző döntése szerint a szövegek bármikor változhatnak, ezért töröld:
- a `'mentor page: fixed copy is present'` és a `'home page: Hungarian default and bilingual welcome'` tesztet teljesen;
- a `'programming page: About Me is gone'` tesztből az `assert.ok(!html.includes('About Me'));` sort;
- a `'mentor page: offer blocks and CTAs are wired'` tesztből a két `data-label-active` / `data-label-after` állítást (a `for` ciklussal együtt).

Új teszt nem készül. A szerkezeti tesztek (hivatkozások, id-k, scriptek sorrendje, `<form` hiánya) maradnak.

- [ ] **Step 2: Run tests to verify the baseline**

Run: `node --test`
Expected: minden teszt PASS (a törölt "fixed copy" teszt volt az egyetlen, ami már bukott).

- [ ] **Step 3: Átírás `penzugyi-mentor/index.html`-ben**

- Töröld a teljes `<section class="intro">…</section>` blokkot.
- A `#miben-segitek` szakaszban a `<h2>Miben segítek?</h2>` legyen `<h2>Amiben támogatlak</h2>`. Alatta, a `.row` előtt: `<p class="section-lead"><strong>A pénzügyi tudatosság tanulható, a változás pedig a saját döntéseiddel kezdődik.</strong></p>`.
- Családi költségvetés kártya: a meglévő szöveg maradjon, egészüljön ki azzal, hogy rendszerezed a bevételeidet és kiadásaidat (pontos szavak: `rendszerezed a bevételeidet és kiadásaidat`).
- Célok átbeszélése kártya: egészüljön ki a `tudatosabban tervezd a jövődet` kifejezéssel és a `Nem gyors csodákat ígérek: a mostani helyzetedből, céljaidból és lehetőségeidből indulunk ki.` mondattal. A kártya maradjon rövid, kb. 2-3 mondat.

- [ ] **Step 4: CSS `css/mentor.css`-ben**

A `.intro p` szabály selectorát cseréld `.section-lead`-re. A tulajdonságok (max-width, margin, text-align, font-size) maradnak. Ellenőrizd, hogy a `margin-bottom` elég térközt ad a kártyasor előtt (a `h2` alatti `1.6rem` miatt a lead és a sor között legalább ~1.5rem legyen).

- [ ] **Step 5: Run tests to verify**

Run: `node --test`
Expected: minden PASS. Run: `grep -rn "intro\|Miben segítek" penzugyi-mentor css js tests`
Expected: nincs találat.

- [ ] **Step 6: Szemrevételezés**

Nyisd meg a `penzugyi-mentor/index.html`-t böngészőben (pl. `npx http-server . -p 8080`, majd `/penzugyi-mentor/`). Ellenőrizd, hogy a cím, a kiemelt mondat és a kártyák rendben vannak asztali és mobil szélességen, és a navigáció "Konzultáció tartalma" linkje a szakaszra ugrik.

- [ ] **Step 7: Commit**

```bash
git add penzugyi-mentor/index.html css/mentor.css tests/pages.test.mjs
git commit -m "Merge mentor intro into topics section"
```
