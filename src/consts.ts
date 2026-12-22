import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'CuriousVolt',
  description:
    "I'm an electrical engineer by degree - or so I'm told. That's the \"Volt.\" The \"Curious\" part is me poking my nose into everything else, building products, experimenting, breaking things, and learning along the way. This is what I've picked up from doing, not just academics.",
  metaDescription:
    "Aman Kumar, Product engineer and EE student at IIT Roorkee. Building AI agents, LLM tools, and the odd gadget teardown.",
  href: 'https://curiousvolt.com',
  author: 'Aman Kumar',
  locale: 'en-US',
  location: 'India',
  email: 'itscuriousvolt@gmail.com'
}

export const NAV_LINKS: SocialLink[] = [
  {
    href: '/about',
    label: 'about',
  },
  {
    href: '/blog',
    label: 'blog',
  },
  {
    href: '/projects',
    label: 'projects',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://github.com/CuriousVolt?ref=personal-website',
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/curiousvolt',
    label: 'LinkedIn',
  },
  {
    href: 'https://x.com/CuriousVolt',
    label: 'X',
  },
  {
    href: 'https://www.instagram.com/curiousvolt?ref=personal-website',
    label: 'Instagram',
  },
  {
    href: 'mailto:itscuriousvolt@gmail.com',
    label: 'Email',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Instagram: 'lucide:instagram',
  X: 'line-md:twitter-x',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
}

export interface Category {
  text: string
  logo: string
}

export type Technologies = {
  'Artificial Intelligence & Machine Learning': Category[]
  'Data Science': Category[]
  'Programming Languages': Category[]
  'Algorithms & Data Structures': Category[]
  'Cloud & Deployment': Category[]
  'Development Tools': Category[]
}

export const technologies: Technologies = {
  'Artificial Intelligence & Machine Learning': [
    { text: 'AI Models', logo: 'mdi:robot-outline' },
    { text: 'Generative AI', logo: 'mdi:creation-outline' },
  ],

  'Data Science': [
    { text: 'Data Science', logo: 'mdi:database' },
    { text: 'Data Analysis', logo: 'mdi:chart-line' },
  ],

  'Programming Languages': [
    { text: 'Python', logo: 'mdi:language-python' },
    { text: 'C++', logo: 'mdi:language-cpp' },
  ],

  'Algorithms & Data Structures': [
    { text: 'Algorithms', logo: 'mdi:graph-outline' },
    { text: 'Data Structures', logo: 'mdi:sitemap-outline' },
    { text: 'Optimization', logo: 'mdi:tune-variant' },
  ],

  'Cloud & Deployment': [
    { text: 'Google Cloud', logo: 'simple-icons:googlecloud' },
  ],

  'Development Tools': [
    { text: 'Git', logo: 'mdi:git' },
    { text: 'Linux', logo: 'mdi:linux' },
    { text: 'Visual Studio Code', logo: 'mdi:visual-studio-code' },
  ],
}

export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stars: string;
  forks: string;
  url: string;
  pushed_at?: string;
}

export const GITHUB_REPOS: GitHubRepo[] = [
  {
    name: 'BrandShift-AI',
    description: 'High-end visual product placement and brand substitution AI suite. Edit images, generate assets, and create videos with context-aware branding.',
    language: 'TypeScript',
    stars: '0',
    forks: '0',
    url: 'https://github.com/curiousvolt/BrandShift-AI'
  },
  {
    name: 'SubscriptionSensei',
    description: 'Turn your watchlist into a smart, month-by-month streaming subscription plan.',
    language: 'TypeScript',
    stars: '0',
    forks: '0',
    url: 'https://github.com/curiousvolt/SubscriptionSensei'
  },
];

// Short status block under the About intro. Edit when it changes.
export const OPEN_TO = "internships · Summer '27"

// The /now page: what I'm doing right now. Edit freely; bump `updated` when you do.
// icon = lucide icon name. Each item: a short line, an optional note, optional tags.
export const NOW: {
  updated: string
  sections: {
    title: string
    icon: string
    items: {
      text: string
      note?: string
      tags?: string[]
      art?: 'agents' | 'vivi' | 'writing' | 'stack' | 'terminal' | 'thomason'
    }[]
  }[]
} = {
  updated: 'December 2026',
  sections: [
    {
      title: 'Building',
      icon: 'hammer',
      items: [
        { text: 'Wiring up AI agents', note: 'LLM tooling, agents that do real work, and the glue in between.', tags: ['ai', 'agents', 'llm'], art: 'agents' },
        { text: 'This website', note: 'CuriousVolt and ViVi, its pixel pet. The projects section is next.', tags: ['astro', 'react'], art: 'vivi' },
      ],
    },
    {
      title: 'Writing',
      icon: 'pen-line',
      items: [
        { text: 'Long-form notes on the blog', note: 'AI, products, and whatever I could not stop thinking about.', tags: ['writing'], art: 'writing' },
      ],
    },
    {
      title: 'Stack',
      icon: 'layers',
      items: [
        { text: 'Building with', note: 'TypeScript, React and Astro on the web side; LLM APIs for the AI parts.', tags: ['typescript', 'react', 'astro', 'tailwind'], art: 'stack' },
        { text: 'Working alongside', note: 'Coding agents do the grunt work, I review and decide what ships.', tags: ['claude-code', 'gemini'], art: 'terminal' },
      ],
    },
    {
      title: 'Life',
      icon: 'graduation-cap',
      items: [
        { text: 'Pre-final year EE at IIT Roorkee', note: 'Lectures by day, side projects by night.', tags: ['ee'], art: 'thomason' },
      ],
    },
  ],
}
