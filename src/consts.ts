import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'CuriousVolt',
  description:
    "I'm an electrical engineer by degree - or so I'm told. That's the \"Volt.\" The \"Curious\" part is me poking my nose into everything else, building products, experimenting, breaking things, and learning along the way. This is what I've picked up from doing, not just academics.",
  metaDescription:
    "Aman Kumar: EE student who thinks like a PM and ships like an engineer. Building AI agents, LLM tools, and the odd gadget teardown.",
  href: 'https://www.curiousvolt.is-a.dev',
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

// Status chips shown after "currently" in the home hero. icon = lucide icon name. Empty array hides the strip.
export const CURRENTLY: { icon: string; text: string }[] = [
  { icon: 'zap', text: 'wiring up AI agents' },
  { icon: 'compass', text: "figuring out what's worth building" }
];
