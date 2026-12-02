# acgabor.github.io

Personal site of Gabor Vajda, published with GitHub Pages. It is split into three static pages:

| URL | File | What it is |
|-----|------|------------|
| `/` | `index.html` | Short home page (photo, name, welcome, two doors, HU/EN switch) |
| `/programming/` | `programming/index.html` | The portfolio (formerly the home page) |
| `/penzugyi-mentor/` | `penzugyi-mentor/index.html` | Hungarian financial mentoring page |

* `css/theme.css` is the single place for the palette, the self-hosted fonts (`fonts/`) and the overrides of the Freelancer colours. `scss/` is the original Freelancer source and is not used for these changes.
* `js/site.js` holds the testable logic (mailto link, offer expiry, language, old-link redirects); `contact.js`, `mentor.js` and `home.js` wire it into the pages.
* Contact is a plain `mailto:` link, the address is assembled by JavaScript.
* Tests: `node --test` (Node's built-in runner, no dependencies). Preview locally with any static server, e.g. `npx http-server . -p 8080`.

## Credits and license

The programming page is based on the [Freelancer](https://startbootstrap.com/theme/freelancer) theme by [Start Bootstrap](https://startbootstrap.com), copyright 2013-2019 Blackrock Digital LLC, released under the [MIT](LICENSE) license. It also uses [Bootstrap](https://getbootstrap.com), [jQuery](https://jquery.com), [Font Awesome Free](https://fontawesome.com) and [Magnific Popup](https://dimsemenov.com/plugins/magnific-popup/); the fonts Lora and Nunito Sans are used under the SIL Open Font License (see `fonts/`).
