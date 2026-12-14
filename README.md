# CuriousVolt

The source for [curiousvolt.com](https://curiousvolt.com): my portfolio, blog and project notes.

Built with Astro, React, Tailwind CSS and MDX, and served as static files from Cloudflare Workers.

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

To publish a post, add a folder with an `index.mdx` in `src/content/blog/`. The frontmatter fields are defined in `src/content.config.ts`.

## License

[MIT](LICENSE)
