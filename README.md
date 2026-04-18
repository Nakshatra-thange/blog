# _null.eth — Blog

Minimal black & white blog for Solana / tech writing.
Built with zero dependencies — pure HTML, CSS, JS.

---

## Project structure

```
blog/
├── index.html          ← single page app shell
├── vercel.json         ← Vercel deploy config
├── _redirects          ← Netlify deploy config
├── css/
│   ├── reset.css       ← box-sizing, base reset
│   ├── tokens.css      ← CSS variables (colors, fonts, breakpoints)
│   ├── layout.css      ← nav, container, footer, page routing
│   ├── components.css  ← hero, cards, blog body, about, topics
│   └── animations.css  ← keyframes and transitions
└── js/
    ├── posts.js        ← ✏️  YOUR POSTS LIVE HERE
    └── app.js          ← routing, rendering, cursor, theme, scroll
```

---

## Adding a blog post

Open `js/posts.js` and add an object to the `POSTS` array.
**Most recent post goes first (index 0).**

```js
const POSTS = [
  {
    id:       "turbine-block-propagation",       // URL-safe slug (no spaces)
    title:    "How Turbine Propagates Blocks",
    excerpt:  "One or two sentence teaser shown in post listings.",
    tag:      "Solana",                          // see valid tags below
    author:   "null.eth",
    date:     "Jan 14, 2025",
    readtime: "12 min read",
    body: `
      <p>Your post content here...</p>

      <h2>Section heading</h2>
      <p>More paragraphs...</p>

      <h3>Sub-section</h3>
      <pre><code>// code block
const x = 1;</code></pre>

      <blockquote><p>A pull quote goes here.</p></blockquote>
    `
  },
];
```

### Valid tags
`Solana` · `DeFi` · `Systems` · `Cryptography` · `Infrastructure` · `Research`

---

## Customisation

| What                  | Where                        |
|-----------------------|------------------------------|
| Site name / handle    | `index.html` → nav logo + footer |
| Social links          | `index.html` → all `<a>` footer/about links |
| Your stack tags       | `index.html` → `.stack-list` section |
| About text            | `index.html` → `page-about` div |
| Filter categories     | `index.html` → `.filter-row` + `js/app.js` TAGS array |
| Colors                | `css/tokens.css` → `[data-theme="light"]` / `[data-theme="dark"]` |
| Fonts                 | `css/tokens.css` → `:root` font variables + Google Fonts link in `index.html` |

---

## Deploy

### Vercel (recommended — zero config)
```bash
# Install Vercel CLI once
npm i -g vercel

# From the blog/ directory
vercel
```

Or drag-and-drop the `blog/` folder at vercel.com/new.

### Netlify
```bash
# Install Netlify CLI once
npm i -g netlify-cli

# From the blog/ directory
netlify deploy --prod --dir .
```

Or drag-and-drop the `blog/` folder at app.netlify.com/drop.

### GitHub Pages
Push to a repo, go to Settings → Pages → set source to the root of your branch.
No extra config needed — `index.html` is the entry point.

---

## Local development

No build step needed. Just open `index.html` in a browser, or run any static server:

```bash
# Python
python3 -m http.server 3000

# Node (npx)
npx serve .

# VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

---

## Features

- Dark / light mode with system preference detection + `localStorage` persistence
- Custom lagging cursor with ring
- Scroll progress bar
- Staggered fade-up animations on page transitions
- Filter posts by category
- Next post preview at the bottom of each article
- Fully responsive down to 375px
- Zero JS frameworks, zero build tools, zero dependencies
