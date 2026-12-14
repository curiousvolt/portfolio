import { useState, useEffect } from 'react'
import { GithubRepoCard } from './github-repo-card'
import { SideProjectCard } from './side-project-card'
import { MediaCard } from './media-card'
import { SITE, OPEN_TO } from '@/consts'
import type { GitHubRepo } from '@/consts'
import type { CollectionEntry } from 'astro:content'
import { Folder, Github, Mail, Star, GitFork, Linkedin, User, Radio, Bookmark, type LucideIcon } from 'lucide-react'
import { AnimatedResumeIcon } from './AnimatedResumeIcon'

const pillBtn =
  'group inline-flex items-center justify-center gap-1.5 sm:gap-2 h-9 sm:h-10 px-3 sm:px-5 border border-border/60 bg-secondary/40 hover:bg-secondary text-foreground text-sm font-semibold rounded-full transition-colors duration-200 shadow-2xs whitespace-nowrap'

const expandableIconBtn =
  'group inline-flex items-center h-9 sm:h-10 rounded-full border border-border/60 bg-secondary/40 hover:bg-secondary text-foreground text-sm font-semibold shadow-2xs overflow-hidden px-[9px] sm:px-[11px] [@media(hover:hover)]:hover:px-3.5 focus-visible:px-3.5 transition-[background-color,padding] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'

const expandableLabelWrap =
  'inline-grid grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity,margin] duration-200 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:grid-cols-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:ml-1.5 group-focus-visible:grid-cols-[1fr] group-focus-visible:opacity-100 group-focus-visible:ml-1.5'

type TabId = 'side' | 'github' | 'picks'

const TABS: { id: TabId; label: string; short: string; icon: LucideIcon }[] = [
  { id: 'side', label: 'Weekend Builds', short: 'Builds', icon: Folder },
  { id: 'github', label: 'GitHub', short: 'GitHub', icon: Github },
  { id: 'picks', label: 'Recommendations', short: 'Picks', icon: Bookmark },
]

// One header style for every tab, so the three sections read as one system
const TabHeader = ({ icon: Icon, title, blurb, action }: { icon: LucideIcon; title: string; blurb: string; action?: React.ReactNode }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 sm:gap-4 mb-6 sm:mb-8">
    <div>
      <h2 className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">
        <Icon size={16} className="text-primary shrink-0" aria-hidden="true" /> {title}
      </h2>
      <p className="text-foreground/80 text-sm sm:text-base">{blurb}</p>
    </div>
    {action}
  </div>
)


export const AboutContent = ({ 
  initialGraphSvg, 
  githubData,
  sideProjects,
  media,
  totalContributions = 100,
  contributionYear = 2026
}: { 
  initialGraphSvg?: string | null,
  githubData: { repos: GitHubRepo[], stars: string, forks: string },
  sideProjects: CollectionEntry<'sideProjects'>[],
  media: CollectionEntry<'media'>[],
  totalContributions?: number,
  contributionYear?: number
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('side')

  // Deep link: /about?tab=github or /about?tab=picks opens that tab
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('tab')
    if (t && TABS.some((x) => x.id === t)) setActiveTab(t as TabId)
  }, [])
  const repos = githubData.repos
  const totalStars = githubData.stars
  const totalForks = githubData.forks
  const hasRepoStats = (parseInt(totalStars, 10) || 0) > 0 || (parseInt(totalForks, 10) || 0) > 0
  const [graphSvg] = useState<string | null>(initialGraphSvg || null)
  const orderedSideProjects = [
    ...sideProjects.filter((p) => p.data.featured),
    ...sideProjects.filter((p) => !p.data.featured),
  ]

  // Github data is now fetched at build time in about.astro
  const renderSocialLinks = () => (
    <>
      <a
        href="https://github.com/CuriousVolt"
        target="_blank"
        rel="noopener noreferrer"
        className="group size-9 sm:size-11 shrink-0 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="GitHub"
        title="GitHub"
      >
        <Github size={18} className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary" />
      </a>
      <a 
        href="https://www.linkedin.com/in/curiousvolt" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group size-9 sm:size-11 shrink-0 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <Linkedin size={18} className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary" />
      </a>
      <a 
        href="#" 
        data-contact="email"
        onClick={(e) => { 
          const decoded = atob("bWFpbHRvOml0c2N1cmlvdXN2b2x0QGdtYWlsLmNvbQ==");
          e.currentTarget.href = decoded;
        }}
        onMouseEnter={(e) => { 
          const decoded = atob("bWFpbHRvOml0c2N1cmlvdXN2b2x0QGdtYWlsLmNvbQ==");
          e.currentTarget.href = decoded;
        }}
        onFocus={(e) => {
          const decoded = atob("bWFpbHRvOml0c2N1cmlvdXN2b2x0QGdtYWlsLmNvbQ==");
          e.currentTarget.href = decoded;
        }}
        className="group size-9 sm:size-11 shrink-0 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="Email"
        title="Email"
      >
        <Mail size={18} className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary" />
      </a>
    </>
  )

  return (
    <div className="flex flex-col items-start w-full max-w-5xl mx-auto pb-4 px-0 min-w-0">
      {/* Profile Header */}
      <div className="w-full motion-safe:animate-fade-in-up">
        <div className="flex w-fit items-center gap-x-2 text-primary">
          <User className="size-4 text-primary shrink-0" />
          <p className="font-mono text-xs sm:text-sm uppercase leading-none text-primary tracking-widest">
            About Me
          </p>
        </div>

        <div className="flex justify-between items-center gap-4 w-full mt-3">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 rounded-full overflow-hidden bg-secondary border border-border/50">
              <img src="/me.png" alt={SITE.author} fetchPriority="high" loading="eager" decoding="async" className="w-full h-full object-cover rounded-none" />
            </div>
            <div className="min-w-0">
              <h1 className="font-custom font-semibold text-foreground text-4xl sm:text-5xl leading-[1.1] tracking-tight">
                {SITE.author}
              </h1>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-normal text-muted-foreground leading-none">
                <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                </span>
                <span>Open to {OPEN_TO}</span>
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            {renderSocialLinks()}
          </div>
        </div>

        <p className="text-muted-foreground text-base mt-4 leading-relaxed w-full break-words whitespace-normal">
          Hi, I&apos;m {SITE.author.split(' ')[0]}. Pre-final-year electrical engineering student who got distracted by software and never quite came back. I like figuring out what&apos;s worth building, then building it. Lately that means AI agents, LLM tooling, and the product questions around them. Occasionally I take a gadget apart to see what&apos;s inside. It usually goes back together.
        </p>

        <div className="flex flex-nowrap items-center gap-1 sm:gap-2.5 mt-6">
          <a 
            href="/resume"
            data-resume-link="true"
            title="Download Resume"
            target="_blank"
            rel="noopener noreferrer"
            className={pillBtn}
          >
            <AnimatedResumeIcon size={16} className="text-primary motion-safe:group-hover:scale-110 transition-transform shrink-0" />
            <span>Resume</span>
          </a>
          <a
            href="/now"
            aria-label="Now"
            title="What I'm up to right now"
            className={expandableIconBtn}
          >
            <Radio size={16} className="text-primary motion-safe:group-hover:scale-110 transition-transform shrink-0" aria-hidden="true" />
            <span aria-hidden="true" className={expandableLabelWrap}>
              <span className="overflow-hidden whitespace-nowrap">Now</span>
            </span>
          </a>
          <a
            href="https://substack.com/@curiousvolt"
            target="_blank"
            rel="noopener noreferrer"
            className={expandableIconBtn}
            aria-label="Substack"
            title="Substack"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="text-[#FF6719] motion-safe:group-hover:scale-110 transition-transform shrink-0">
              <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
            </svg>
            <span aria-hidden="true" className={expandableLabelWrap}>
              <span className="overflow-hidden whitespace-nowrap">Substack</span>
            </span>
          </a>
          <div className="ml-auto flex items-center gap-1 sm:hidden">
            {renderSocialLinks()}
          </div>
        </div>

      </div>

      {/* Main Tabs */}
      <div className="w-full mt-10">
        <div
          role="tablist"
          aria-label="Work and picks"
          className="flex items-center gap-1 sm:gap-1.5 bg-secondary/40 dark:bg-secondary/30 p-1 rounded-full mb-10 border border-border/60 w-full sm:w-fit max-w-full mx-auto"
        >
          {TABS.map(({ id, label, short, icon: Icon }) => {
            const active = activeTab === id
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => setActiveTab(id)}
                className={`flex-1 sm:flex-none min-w-0 h-10 px-3 sm:px-5 flex items-center justify-center gap-1.5 sm:gap-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-background text-foreground shadow-sm border border-border/70 ring-1 ring-border/30'
                    : 'text-muted-foreground hover:text-foreground border border-transparent'
                }`}
              >
                <Icon size={16} className={active ? 'text-primary shrink-0' : 'shrink-0'} aria-hidden="true" />
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            )
          })}
        </div>

        <div className="w-full relative min-h-[400px]" role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
          {activeTab === 'side' && (
            <div className="w-full motion-safe:animate-fade-in">
              <TabHeader icon={Folder} title="Weekend Builds" blurb="Small things I made because I wanted them to exist." />
              {orderedSideProjects.map((project, i) => (
                <div key={project.id ?? i} className="motion-safe:animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <SideProjectCard project={project} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'github' && (
            <div className="w-full motion-safe:animate-fade-in">
              <TabHeader
                icon={Github}
                title="GitHub Builds"
                blurb="Code I wrote and, occasionally, finished."
                action={
                  <div className="flex items-center gap-4 text-sm shrink-0">
                    {hasRepoStats && (
                      <span className="inline-flex items-center gap-3 text-muted-foreground">
                        <span className="inline-flex items-center gap-1" title="Total stars"><Star className="size-4 text-yellow-500" aria-hidden="true" /><span className="font-semibold text-foreground">{totalStars}</span></span>
                        <span className="inline-flex items-center gap-1" title="Total forks"><GitFork className="size-4" aria-hidden="true" /><span className="font-semibold text-foreground">{totalForks}</span></span>
                      </span>
                    )}
                    <a href="https://github.com/CuriousVolt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-10 font-semibold text-foreground hover:text-primary underline underline-offset-4 decoration-border hover:decoration-primary transition-colors">View all</a>
                  </div>
                }
              />

              {repos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                  {repos.map((repo, i) => (
                    <GithubRepoCard key={i} repo={repo} />
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">No repositories found.</div>
              )}

              {/* Contribution graph */}
              <div className="w-full rounded-2xl border border-border/60 bg-card p-4 sm:p-5 shadow-2xs flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 font-bold"><Github size={16}/> @curiousvolt <span className="font-normal text-muted-foreground text-xs hidden sm:inline">Contribution Graph</span></div>
                  <div className="text-xs font-bold">{totalContributions.toLocaleString()} <span className="text-muted-foreground font-normal">in the last year</span></div>
                </div>
                <div className="w-full aspect-[634/82] flex items-center justify-center
                    [&_rect[data-score='0']]:fill-black/10 dark:[&_rect[data-score='0']]:fill-white/10
                    [&_rect[data-score='1']]:fill-primary/30
                    [&_rect[data-score='2']]:fill-primary/50
                    [&_rect[data-score='3']]:fill-primary/80
                    [&_rect[data-score='4']]:fill-primary
                ">
                  {graphSvg ? (
                    <div
                      className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
                      dangerouslySetInnerHTML={{ __html: graphSvg }}
                    />
                  ) : (
                    <div className="text-muted-foreground text-sm font-bold">GitHub didn&apos;t pick up. It happens.</div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'picks' && (
            <div className="w-full min-w-0 motion-safe:animate-fade-in">
              <TabHeader icon={Bookmark} title="Recommendations" blurb="A book and a film I keep pushing on people." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {media.map((item, i) => (
                  <div key={i} className="motion-safe:animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                    <MediaCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
