import { useState, useEffect } from 'react'
import { GithubRepoCard } from './github-repo-card'
import { SideProjectCard } from './side-project-card'
import { MediaCard } from './media-card'
import { SITE } from '@/consts'
import type { GitHubRepo } from '@/consts'
import type { CollectionEntry } from 'astro:content'
import { Folder, Github, Mail, Star, GitFork, Linkedin, User, Instagram } from 'lucide-react'
import { AnimatedResumeIcon } from './AnimatedResumeIcon'
import { getActiveRole, type UserRole } from '@/lib/role'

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
  const [activeTab, setActiveTab] = useState<'side' | 'github'>('side')
  const [role, setRole] = useState<UserRole>(() => {
    if (typeof window !== 'undefined') {
      return getActiveRole()
    }
    return 'ai'
  })

  useEffect(() => {
    setRole(getActiveRole())

    const handleRoleChanged = (e: Event) => {
      const customEvent = e as CustomEvent<{ role: UserRole }>
      if (customEvent.detail?.role) {
        setRole(customEvent.detail.role)
      }
    }

    window.addEventListener('cv_role_changed', handleRoleChanged)
    return () => window.removeEventListener('cv_role_changed', handleRoleChanged)
  }, [])

  const repos = githubData.repos
  const totalStars = githubData.stars
  const totalForks = githubData.forks
  const hasRepoStats = (parseInt(totalStars, 10) || 0) > 0 || (parseInt(totalForks, 10) || 0) > 0
  const [graphSvg] = useState<string | null>(initialGraphSvg || null)

  // Github data is now fetched at build time in about.astro
  const renderSocialLinks = () => (
    <>
      <a
        href="https://github.com/CuriousVolt"
        target="_blank"
        rel="noopener noreferrer"
        className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="GitHub"
        title="GitHub"
      >
        <Github size={18} className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary" />
      </a>
      <a 
        href="https://www.linkedin.com/in/curiousvolt" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <Linkedin size={18} className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary" />
      </a>
      <a 
        href="https://x.com/CuriousVolt" 
        target="_blank" 
        rel="noopener noreferrer"
        className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="X"
        title="X"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width={18} 
          height={18} 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary"
        >
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      </a>
      <a
        href="https://www.instagram.com/curiousvolt"
        target="_blank"
        rel="noopener noreferrer"
        className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
        aria-label="Instagram"
        title="Instagram"
      >
        <Instagram size={18} className="text-foreground/80 draw-icon transition-colors duration-200 group-hover:text-primary" />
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
        className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-secondary border border-border/40 transition-colors duration-200"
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
            <h1 className="font-custom font-semibold text-foreground text-4xl sm:text-5xl leading-[1.1] tracking-tight whitespace-nowrap">
              {SITE.author}
            </h1>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            {renderSocialLinks()}
          </div>
        </div>

        <p className="text-muted-foreground text-base max-w-2xl mt-4 leading-relaxed w-full break-words whitespace-normal">
          Hi, I&apos;m {SITE.author.split(' ')[0]}. Pre-final-year electrical engineering student who got distracted by software and never quite came back. I like figuring out what&apos;s worth building, then building it. Lately that means AI agents, LLM tooling, and the product questions around them. Occasionally I take a gadget apart to see what&apos;s inside. It usually goes back together.
        </p>

        <div className="w-full flex flex-wrap items-center gap-3 mt-6">
          <a 
            href={role === 'pm' ? '/resumepm' : '/resume'}
            data-resume-link="true"
            title={role === 'pm' ? 'Download Product Manager Resume' : 'Download Resume'}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 h-10 px-5 border border-border/60 bg-secondary/40 hover:bg-secondary text-foreground text-sm font-semibold rounded-full transition-colors duration-200 shadow-2xs whitespace-nowrap"
          >
            <AnimatedResumeIcon size={16} className="text-primary motion-safe:group-hover:scale-110 transition-transform shrink-0" />
            <span>Download Resume</span>
          </a>
          <a
            href="https://substack.com/@curiousvolt"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 h-10 px-5 border border-border/60 bg-secondary/40 hover:bg-secondary text-foreground text-sm font-semibold rounded-full transition-colors duration-200 shadow-2xs whitespace-nowrap"
            aria-label="Substack"
            title="Substack"
          >
            <svg role="img" viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="text-[#FF6719] motion-safe:group-hover:scale-110 transition-transform shrink-0">
              <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
            </svg>
            <span>Substack</span>
          </a>
        </div>

        {/* Social buttons on their own row on phones so the name stays on one line */}
        <div className="flex sm:hidden items-center gap-2.5 mt-4 w-full">
          {renderSocialLinks()}
        </div>
      </div>

      {/* Main Tabs */}
      <div className="w-full mt-10">
        <div
          role="tablist"
          aria-label="Work showcase"
          className="flex items-center gap-1.5 bg-secondary/40 dark:bg-secondary/30 p-1 rounded-full mb-10 border border-border/60 w-full max-w-sm mx-auto"
        >
          <button 
            type="button"
            role="tab"
            aria-selected={activeTab === 'side'}
            onClick={() => setActiveTab('side')}
            className={`flex-1 h-10 px-4 flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
              activeTab === 'side'
                ? 'bg-background text-foreground shadow-sm border border-border/70 ring-1 ring-border/30'
                : 'text-muted-foreground hover:text-foreground border border-transparent'
            }`}
          >
            <Folder size={16} className={activeTab === 'side' ? 'text-primary shrink-0' : 'shrink-0'} />
            <span>Weekend Builds</span>
          </button>
          <button 
            type="button"
            role="tab"
            aria-selected={activeTab === 'github'}
            onClick={() => setActiveTab('github')}
            className={`flex-1 h-10 px-4 flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
              activeTab === 'github'
                ? 'bg-background text-foreground shadow-sm border border-border/70 ring-1 ring-border/30'
                : 'text-muted-foreground hover:text-foreground border border-transparent'
            }`}
          >
            <Github size={16} className={activeTab === 'github' ? 'text-primary shrink-0' : 'shrink-0'} />
            <span>GitHub</span>
          </button>
        </div>

        {/* PROJECTS CONTENT */}
        <div className="w-full relative min-h-[400px]">
          
          {activeTab === 'side' && (
            <div className="w-full relative min-h-[400px]">
               {sideProjects.map((project, i) => (
                 <div key={i} className="motion-safe:animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                   <SideProjectCard project={project} />
                 </div>
               ))}
            </div>
          )}

          {activeTab === 'github' && (
            <div className="blueprint-grid w-full rounded-2xl border border-border/40 p-4 sm:p-6 motion-safe:animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-6">
                <div>
                  <h2 className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
                    <Github size={16} /> GITHUB BUILDS
                  </h2>
                  <p className="text-foreground/80 text-sm sm:text-base">Code I wrote and, occasionally, finished.</p>
                </div>
                <a href="https://github.com/CuriousVolt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-10 text-sm font-semibold text-foreground hover:underline shrink-0">View all</a>
              </div>

              <>
                  {hasRepoStats && (
                  <div className="flex items-center justify-around bg-card/40 border border-border/40 rounded-2xl p-6 sm:p-8 mb-6">
                      <div className="text-center flex gap-3 sm:gap-4 items-center">
                        <Star className="text-yellow-500" size={24} strokeWidth={2.5} /> 
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xl sm:text-2xl font-bold">{totalStars} <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Stars</span></div>
                      </div>
                      <div className="text-center flex gap-3 sm:gap-4 items-center">
                        <GitFork className="text-muted-foreground" size={24} strokeWidth={2.5} /> 
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xl sm:text-2xl font-bold">{totalForks} <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Forks</span></div>
                      </div>
                  </div>
                  )}

                  <div className="mb-12">
                    {repos.length > 0 ? repos.map((repo, i) => (
                      <GithubRepoCard key={i} repo={repo} />
                    )) : (
                      <div className="p-8 text-center text-muted-foreground">No repositories found.</div>
                    )}
                  </div>

                  {/* Contribution Graph Component */}
                  <div className="w-full border border-border/40 rounded-2xl p-6 bg-card/40 flex flex-col gap-6 items-center">
                    <div className="flex-1 w-full flex flex-col gap-2">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <div className="flex items-center gap-2 font-bold"><Github size={16}/> @curiousvolt <span className="font-normal text-muted-foreground text-xs hidden sm:inline">Contribution Graph</span></div>
                          <div className="text-xs font-bold">{totalContributions.toLocaleString()} <span className="text-muted-foreground font-normal uppercase">in {contributionYear}</span></div>
                        </div>
                        {/* Live Graph from Server */}
                        <div className="w-full h-32 sm:h-40 rounded-lg flex items-center justify-center p-2 sm:p-4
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
                </>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM MEDIA ROW */}
      <div className="w-full mt-20 border-t border-border/40 pt-14 min-w-0">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8 text-left">Recommendations</h2>
        
        <div className="relative w-full min-w-0">
          <div className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto pb-4 pr-12 sm:pr-16 snap-x snap-mandatory scroll-pl-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {media.map((item, i) => (
              <div key={i} className="snap-start shrink-0">
                <MediaCard item={item} />
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-background via-background/80 to-transparent z-20"
          />
        </div>
      </div>
    </div>
  )
}
