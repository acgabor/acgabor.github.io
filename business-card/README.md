# Névjegykártya

Kétoldalas, 90×50 mm-es névjegykártya (3 mm kifutóval, azaz oldalanként 96×56 mm). Az oldal az `index.html`, a kinézete a `card.css`, a színeket és a betűtípusokat a honlap `../css/theme.css` fájlja adja.

## Szerkesztés

- Szövegek: `index.html`. Az e-mail cím szándékosan nincs beleírva, a honlap JavaScriptje tölti be (`data-mail-text`), így a robotok nem találják meg.
- Kinézet (méretek, betűméretek, színek): `card.css`.
- Előnézet: nyisd meg az `index.html`-t böngészőben. Képernyőn háromszoros nagyításban látszik, nyomtatáskor valódi méretű.

## QR kódok

A kódok a `qr/` mappában vannak (SVG). Újragenerálás (a repo gyökeréből), majd a vonalakból kitöltött alakzatok készítése, mert a vonalas rajz a PDF-ben üresen jelenne meg:

```powershell
npx -y qrcode -t svg -e M -q 0 -d "#173B2C" -l "#FFFFFF" -o business-card/qr/ulti.svg "https://play.google.com/store/apps/details?id=com.acgabor.ulti"
node business-card/strokes-to-fills.mjs business-card/qr/ulti.svg
```

Ha egy cím változik, az `index.html`-ben a megfelelő kép `data-url` értékét is írd át.

## PDF

A repo gyökeréből (az Edge-nek be kell töltenie a lapot, ezért a késleltetés):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 --print-to-pdf="$PWD\business-card\business-card.pdf" "file:///$($PWD.Path.Replace('\','/'))/business-card/index.html"
```

A PDF 2 oldalas. A nyomdának ezt kell mondani: 90×50 mm vágott méret, 3 mm kifutó, 2 oldal.

A PDF szándékosan nincs a repóban (`.gitignore`), mert szövegesen tartalmazza az e-mail címet. Az oldal maga publikus a GitHub Pages-en, de nincs belinkelve és `noindex` jelzést kap.
