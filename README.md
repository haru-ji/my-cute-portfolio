# Rizalyn Garcia — Portfolio

Hey! This is the source for my personal portfolio. I'm Rizalyn, a graphic
designer and calligraphy artist based in Parañaque City. The site is where I
keep a few of my projects, a short bio, and my contact details.

## What's in here

- `index.html` — the page itself
- `style.css` — the purple and gray theme, dark/light mode, and responsive layout
- `script.js` — theme toggle, mobile menu, typing text, and the contact form
- `images/` — project shots and photos
- `assets/` — older setup notes I still keep around

No frameworks and no build step. Open `index.html` in a browser and it runs.

## Running it

1. Download or clone this repo.
2. Open `index.html` in your browser.
3. That's it.

If you're editing, a small local server is nicer than double-clicking the file:

```bash
python -m http.server 8000
```

Then go to `http://localhost:8000`.

## Editing notes

- Colors, fonts, and spacing are at the top of `style.css` under `:root` and
  `body.light-theme`.
- The contact form uses [Web3Forms](https://web3forms.com/). The access key in
  `index.html` is meant to be public — it can only send mail to my address.
- The project strip is a CSS marquee. The second set of cards in `index.html`
  is a duplicate so the loop doesn't show a gap.
- The theme choice is saved in `localStorage`.
- The old `light-mode-fixes.css` is gone; light mode now lives in `style.css`.

## Notes I left in the code

I marked the fragile bits with `/fix` comments, and the parts that look odd but
are doing a job with `/dont touch this` — the duplicated project cards, the
Web3Forms honeypot field, the carousel math, and the name-letter hover.

## Contact

- Email: rizalyngarcia93@gmail.com
- Facebook: https://www.facebook.com/share/18MTjNXgWJ/
- Instagram: https://www.instagram.com/rzln.dg
