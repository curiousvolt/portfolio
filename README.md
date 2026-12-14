<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
    <img alt="CuriousVolt: AI agents, LLM tools, and the odd gadget teardown" src=".github/assets/banner-light.svg" width="560">
  </picture>
</p>

<p align="center">
  <img alt="Astro 5" src="https://img.shields.io/badge/astro-5-ff5d01">
  <img alt="React 19" src="https://img.shields.io/badge/react-19-149eca">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/tailwind-4-38bdf8">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2ea44f"></a>
  <a href="https://curiousvolt.com"><img alt="Website" src="https://img.shields.io/badge/website-curiousvolt.com-f2a541"></a>
</p>

<p align="center">
  <a href="https://curiousvolt.com"><b>Website</b></a> ·
  <a href="https://curiousvolt.com/blog"><b>Blog</b></a> ·
  <a href="https://curiousvolt.com/projects"><b>Projects</b></a> ·
  <a href="https://curiousvolt.com/about"><b>About</b></a> ·
  <a href="#run-it-locally"><b>Run it locally</b></a> ·
  <a href="#contributing"><b>Contributing</b></a>
</p>

---

**CuriousVolt** is my portfolio, blog and project notes. It is built with Astro, React, Tailwind CSS and MDX, and
served as static files from Cloudflare Workers.

<p align="center">
  <a href="https://curiousvolt.com">
    <img alt="The CuriousVolt home page" src=".github/assets/preview.png" width="820">
  </a>
</p>

## Run it locally

Needs Node.js 22 or newer.

```bash
git clone https://github.com/curiousvolt/portfolio.git
cd portfolio
npm install
npm run dev      # http://localhost:3010
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the built site |

Deploy with `npm run build && npx wrangler deploy`.

## Where things live

```
src/
  content/       blog, projects, side-projects, media (MD and MDX)
  pages/         routes
  components/    Astro and React components
  layouts/       page shell
  styles/        global CSS
  consts.ts      site text, navigation and links
public/          files served as they are
```

To publish a post, add a folder with an `index.mdx` in `src/content/blog/`. The frontmatter fields are defined in
`src/content.config.ts`.

## Contributing

Spotted a typo, a broken link or a bug? [Open an issue](https://github.com/curiousvolt/portfolio/issues) or send a
pull request:

1. Fork the repository and create a branch.
2. Make your change and check that `npm run build` passes.
3. Open a pull request that says what changed and why.

## License

[MIT](LICENSE)
