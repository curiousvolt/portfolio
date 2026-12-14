// Link-preview cards for every page: the site's dark theme, one card on a grid, ViVi puzzling over three loose parts.
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'
import fs from 'fs'
import path from 'path'
import { getRects, W, H, type FrameSpec } from '@/components/react/vivi/sprites'

const font = (file: string) => fs.readFileSync(path.resolve('./public/fonts', file))
const clash = font('ClashDisplay/ClashDisplay-Semibold.woff')
const lexend = font('Lexend/Lexend-Regular.woff')
const CV_PATH_1 = 'M1010.76 1139.13L1010.96 1139.83L1011.12 1140.37L1010.27 1140.37L1010.76 1139.13Z'
const CV_PATH_2 = 'M1057.11 1139.83L1010.96 1139.83L1011.12 1140.37L1010.27 1140.37L1010.76 1139.13L991.302 1073.59L988.056 1062.66L944.655 916.437L929.006 863.715L925.566 852.124L884.468 713.665L841.722 569.653L736.681 215.765L728.367 187.754L671.987 187.748L632.24 187.752L629.999 187.747L629.958 187.747L625.36 187.752L585.611 187.75L698.967 569.649L741.713 713.661L824.003 990.9L836.928 1034.45L844.335 1059.4L868.367 1140.36L868.999 1142.49L885.234 1197.2L911.112 1284.38L953.833 1284.38L957.74 1284.37L1000.46 1284.37L1098.83 1284.38L1100.5 1284.38L1145.46 1284.38L1201.89 1140.37L1369.11 713.676L1425.55 569.666L1378.92 569.669L1280.55 569.662L1233.93 569.665L1227.88 569.661L1377.55 187.769L1394.69 144.033L1451.12 0.0241415L1404.5 0.0270533L1306.13 0.0198286L1259.5 0.022735L719.266 0.00236896L672.639 0.00531131L638.883 -1.88257e-05L638.194 0.000339819L637.604 0.00124786L636.95 0.00312714L636.636 0.00420658C616.72 0.0797668 596.982 1.1677 577.467 3.22208C577.054 3.26569 576.64 3.30973 576.226 3.35409L576.182 3.35905L575.87 3.39265L575.827 3.39719L575.297 3.45472C561.824 4.92372 548.458 6.85327 535.215 9.22819C246.366 61.0281 15.871 324.689 0.780339 642.163C-16.0784 996.83 242.277 1284.35 577.832 1284.36L756.169 1284.37L802.797 1284.37L867.076 1284.37L841.2 1197.2L824.58 1142.5L812.57 1142.5L781.182 1142.5L779.869 1142.49L733.242 1142.49L731.929 1142.49L685.302 1142.49L636.049 1142.49L628.479 1142.49L589.421 1142.49L584.576 1142.48C323.155 1142.48 121.878 918.477 135.012 642.167C147.188 386.008 339.367 174.819 575.628 145.383C589.105 143.704 602.725 142.616 616.463 142.145L616.826 142.133L616.936 142.129L616.991 142.128L617.017 142.127L617.036 142.126L617.303 142.117L617.581 142.109L618.016 142.095L618.247 142.088L618.682 142.075C622.251 141.97 625.829 141.903 629.415 141.881L629.55 141.881L629.804 141.881L629.861 141.881L630.155 141.881L630.549 141.88L630.622 141.88L631.013 141.878L631.027 141.878L631.441 141.878L631.618 141.877L631.876 141.877L632.139 141.877L676.042 141.878L715.202 141.884L761.829 141.881L969.032 141.892L1015.66 141.889L1086.11 141.895L1132.73 141.892L1144.64 141.897L1191.27 141.894L1203.18 141.898L1249.81 141.896L1232.55 187.765L1166.33 356.744L1082.89 569.656L1080.69 575.279L1035.7 690.068L1026.45 713.666L1026.88 713.67L1031.66 713.666L1073.51 713.667L1124.82 713.673L1162.19 713.674L1171.45 713.67L1177.49 713.674L1208.82 713.671L1224.12 713.671L1189.02 803.216L1143.85 918.494L1057.38 1139.13L1057.11 1139.83Z'

const c = {
  bg: '#161616',
  fg: '#f1f1f1',
  muted: '#a6a6a6',
  cream: '#f5ddc8',
  line: 'rgba(255,255,255,0.12)',
  panel: '#1b1b1b',
}

interface Props {
  kind: 'home' | 'section' | 'blog' | 'project'
  title: string
  description: string
  date?: Date
  status?: string
}

type Node = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]): Node => ({
  type,
  props: {
    style: type === 'div' ? { display: 'flex', ...style } : style,
    children: children.length === 1 ? children[0] : children,
  },
})
const img = (src: string, width: number, height: number, style: Record<string, unknown> = {}): Node => ({
  type: 'img',
  props: { src, width, height, style },
})
const dataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`

const logo = dataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1452 1285" fill="${c.fg}"><path d="${CV_PATH_1}"/><path fill-rule="evenodd" d="${CV_PATH_2}"/></svg>`,
)

// ViVi comes straight from the site's sprite data, so the card always matches the pet.
const vivi = (spec: FrameSpec, scale: number, style: Record<string, unknown>) => {
  const rects = getRects(spec)
    .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`)
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * scale}" height="${H * scale}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges">${rects}</svg>`
  return img(dataUri(svg), W * scale, H * scale, { position: 'absolute', ...style })
}

const clip = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')}…` : text

const grid = dataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#fff" stroke-opacity="0.13" stroke-width="1.5"/></pattern></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`,
)

// Three unlabelled things adrift around ViVi: a neural net, a chip and a gadget lid. Keep it this sparse.
const PARTS = `<g transform="translate(112 166) rotate(-8)"><line x1="-46" y1="-18" x2="0" y2="-36" stroke="#8f8f8f" stroke-width="2.5"/><line x1="-46" y1="-18" x2="0" y2="0" stroke="#8f8f8f" stroke-width="2.5"/><line x1="-46" y1="-18" x2="0" y2="36" stroke="#8f8f8f" stroke-width="2.5"/><line x1="-46" y1="18" x2="0" y2="-36" stroke="#8f8f8f" stroke-width="2.5"/><line x1="-46" y1="18" x2="0" y2="0" stroke="#8f8f8f" stroke-width="2.5"/><line x1="-46" y1="18" x2="0" y2="36" stroke="#8f8f8f" stroke-width="2.5"/><line x1="0" y1="-36" x2="46" y2="0" stroke="#8f8f8f" stroke-width="2.5"/><line x1="0" y1="0" x2="46" y2="0" stroke="#8f8f8f" stroke-width="2.5"/><line x1="0" y1="36" x2="46" y2="0" stroke="#8f8f8f" stroke-width="2.5"/><circle cx="-46" cy="-18" r="10" fill="#f5ddc8" stroke="#121212" stroke-width="3"/><circle cx="-46" cy="18" r="10" fill="#f5ddc8" stroke="#121212" stroke-width="3"/><circle cx="0" cy="-36" r="10" fill="#ffd23f" stroke="#121212" stroke-width="3"/><circle cx="0" cy="0" r="10" fill="#ffd23f" stroke="#121212" stroke-width="3"/><circle cx="0" cy="36" r="10" fill="#ffd23f" stroke="#121212" stroke-width="3"/><circle cx="46" cy="0" r="10" fill="#f38f9a" stroke="#121212" stroke-width="3"/></g><g transform="translate(282 104) rotate(-7) scale(0.72)"><line x1="-42" y1="-76" x2="-42" y2="-62" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-42" y1="62" x2="-42" y2="76" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-76" y1="-42" x2="-62" y2="-42" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="62" y1="-42" x2="76" y2="-42" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-21" y1="-76" x2="-21" y2="-62" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-21" y1="62" x2="-21" y2="76" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-76" y1="-21" x2="-62" y2="-21" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="62" y1="-21" x2="76" y2="-21" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="0" y1="-76" x2="0" y2="-62" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="0" y1="62" x2="0" y2="76" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-76" y1="0" x2="-62" y2="0" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="62" y1="0" x2="76" y2="0" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="21" y1="-76" x2="21" y2="-62" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="21" y1="62" x2="21" y2="76" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-76" y1="21" x2="-62" y2="21" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="62" y1="21" x2="76" y2="21" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="42" y1="-76" x2="42" y2="-62" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="42" y1="62" x2="42" y2="76" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="-76" y1="42" x2="-62" y2="42" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="62" y1="42" x2="76" y2="42" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><rect x="-64" y="-64" width="128" height="128" rx="18" fill="#9ee0b8" stroke="#121212" stroke-width="3.5"/><rect x="-48" y="-48" width="96" height="96" rx="12" fill="#2e2d34" stroke="#121212" stroke-width="3"/><path d="M7 -34 L-22 6 H-3 L-8 34 L22 -8 H3 Z" fill="#ffd23f" stroke="#ffd23f" stroke-width="3" stroke-linejoin="round"/></g><g transform="translate(454 166) rotate(10) scale(0.82)"><rect x="-58" y="-27" width="116" height="62" rx="15" fill="#cfae91" stroke="#121212" stroke-width="3"/><rect x="-58" y="-38" width="116" height="62" rx="15" fill="#f5ddc8" stroke="#121212" stroke-width="3"/><rect x="-42" y="-25" width="52" height="34" rx="7" fill="#2e2d34" stroke="#121212" stroke-width="3"/><line x1="-32" y1="-13" x2="-14" y2="-13" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/><line x1="-32" y1="-3" x2="0" y2="-3" stroke="#f5ddc8" stroke-width="4" stroke-linecap="round"/><circle cx="33" cy="-7" r="12" fill="#ffd23f" stroke="#121212" stroke-width="3"/><circle cx="33" cy="-7" r="4" fill="#f7f1ea"/></g>`

const scene = (scale: number, style: Record<string, unknown>) =>
  h(
    'div',
    { position: 'absolute', width: 544 * scale, height: 448 * scale, ...style },
    img(
      dataUri(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${544 * scale}" height="${448 * scale}" viewBox="0 0 544 448" fill="none">${PARTS}</svg>`,
      ),
      544 * scale,
      448 * scale,
      { position: 'absolute', left: 0, top: 0 },
    ),
    vivi({ pose: 'think', expr: 'think', fx: 'question' }, 4 * scale, { left: 108 * scale, top: 196 * scale }),
  )

const pill = (label: string, style: Record<string, unknown> = {}) =>
  h(
    'div',
    { padding: '8px 20px', borderRadius: 999, backgroundColor: c.cream, color: c.bg, fontSize: 22, ...style },
    label,
  )

const brand = (label: string) =>
  h('div', { alignItems: 'center', gap: 16 }, img(logo, 56, 50), pill(label))

const domain = pill('curiousvolt.com', { marginTop: 'auto', alignSelf: 'flex-start' })

// Home and section pages: identity on the left, three floating parts on the right.
const cover = (p: Props) => {
  const isHome = p.kind === 'home'
  return [
    h(
      'div',
      { flexDirection: 'column', width: 470, height: '100%' },
      brand(isHome ? p.title : 'Aman Kumar'),
      h(
        'div',
        { marginTop: 34, fontFamily: 'Clash Display', fontSize: isHome ? 74 : 104, lineHeight: 1.05, color: c.fg },
        isHome ? 'CuriousVolt' : p.title,
      ),
      h('div', { marginTop: 20, fontSize: 28, lineHeight: 1.45, color: c.muted, width: 390 }, p.description),
      domain,
    ),
    scene(1, { right: -16, top: 0 }),
  ]
}

// Posts and projects: same style, with the page's own title as the headline and nothing else to read.
const entry = (p: Props) => {
  const date = p.date?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  const meta = [p.status ?? (p.kind === 'project' ? 'Project' : 'Blog'), date].filter(Boolean).join(' · ')
  const fontSize = p.title.length <= 12 ? 112 : p.title.length <= 30 ? 76 : 58
  return [
    h(
      'div',
      { flexDirection: 'column', width: 600, height: '100%' },
      brand(meta),
      h(
        'div',
        { flex: 1, alignItems: 'center', fontFamily: 'Clash Display', fontSize, lineHeight: 1.12, color: c.fg },
        clip(p.title, 80),
      ),
      domain,
    ),
    scene(0.75, { right: -8, top: 56 }),
  ]
}

export async function GET(context: APIContext) {
  const p = context.props as Props

  const card = h(
    'div',
    { position: 'relative', width: 1200, height: 630, backgroundColor: c.bg, fontFamily: 'Lexend' },
    img(grid, 1200, 630, { position: 'absolute', left: 0, top: 0 }),
    h(
      'div',
      {
        position: 'absolute',
        left: 48,
        top: 48,
        width: 1104,
        height: 534,
        padding: 40,
        borderRadius: 28,
        border: `3px solid ${c.cream}`,
        backgroundColor: c.panel,
      },
      h(
        'div',
        { position: 'relative', width: '100%', height: '100%' },
        ...(p.kind === 'blog' || p.kind === 'project' ? entry(p) : cover(p)),
      ),
    ),
  )

  const svg = await satori(card as unknown as React.ReactNode, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Clash Display', data: clash, weight: 600, style: 'normal' },
      { name: 'Lexend', data: lexend, weight: 400, style: 'normal' },
    ],
  })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()

  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}

const pages: Record<string, Props> = {
  home: { kind: 'home', title: 'Aman Kumar', description: 'AI agents, LLM tools, and the odd gadget teardown.' },
  about: { kind: 'section', title: 'About', description: 'AI agents, LLM tools, and the odd gadget teardown.' },
  blog: { kind: 'section', title: 'Blog', description: "Long-winded notes on AI, products, and whatever I couldn't stop thinking about." },
  projects: { kind: 'section', title: 'Projects', description: "Things I built to find out if they'd work. Some did." },
  now: { kind: 'section', title: 'Now', description: "What's on my plate at the moment. Roughly half of it works." },
  tags: { kind: 'section', title: 'Tags', description: 'Everything I have written and built, by topic.' },
}

export async function getStaticPaths() {
  const posts = await getCollection('blog')
  const projects = await getCollection('projects')

  return [
    ...Object.entries(pages).map(([name, props]) => ({ params: { id: `page/${name}` }, props })),
    ...posts.map((post) => ({
      params: { id: post.id },
      props: {
        kind: 'blog' as const,
        title: post.data.title,
        description: post.data.description,
        date: post.data.date,
      },
    })),
    ...projects.map((project) => ({
      params: { id: project.id },
      props: {
        kind: 'project' as const,
        status: project.data.status,
        title: project.data.name,
        description: project.data.description,
        date: project.data.startDate ? new Date(project.data.startDate) : undefined,
      },
    })),
  ]
}
