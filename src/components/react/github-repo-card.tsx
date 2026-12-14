import { Star, GitFork, ArrowUpRight } from 'lucide-react'
import type { GitHubRepo } from '@/consts'

export const GithubRepoCard = ({ repo }: { repo: GitHubRepo }) => (
  <a
    href={repo.url}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-full flex-col gap-2 rounded-2xl border border-border/60 bg-card p-4 sm:p-5 shadow-2xs transition-[border-color,box-shadow,transform] duration-200 hover:border-primary/40 hover:shadow-md motion-safe:hover:-translate-y-0.5"
  >
    <div className="flex items-start justify-between gap-3">
      <h3 className="font-mono text-[15px] font-bold text-foreground break-all">{repo.name}</h3>
      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-[color,transform] group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
    </div>
    {repo.description && <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{repo.description}</p>}
    <div className="mt-auto flex items-center gap-4 pt-2 text-xs font-medium text-muted-foreground">
      {repo.language && (
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          {repo.language}
        </span>
      )}
      <span className="inline-flex items-center gap-1" title="Stars"><Star className="size-3.5" aria-hidden="true" /> {repo.stars}</span>
      <span className="inline-flex items-center gap-1" title="Forks"><GitFork className="size-3.5" aria-hidden="true" /> {repo.forks}</span>
    </div>
  </a>
)
