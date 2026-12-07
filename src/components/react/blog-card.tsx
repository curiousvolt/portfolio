import { Badge } from '@/components/ui/badge'
import { Hash } from 'lucide-react'
import type { CollectionEntry } from 'astro:content'
import { SPOTLIGHT_GLOW_CLASS } from '@/lib/spotlight'
import '@/lib/spotlight'


const BlogCardJSX = ({ entry, variant = "list" }: { entry: CollectionEntry<'blog'>, variant?: "list" | "grid" }) => {
  if (variant === "grid") {
    return (
      <a
        href={`/${entry.collection}/${entry.id}`}
        data-spotlight
        className="group relative isolate flex flex-col w-full rounded-2xl p-2 bg-card border border-border/60 transition-all duration-300 ease-out hover:border-border hover:shadow-md motion-safe:hover:-translate-y-0.5"
      >
        <span aria-hidden="true" className={SPOTLIGHT_GLOW_CLASS} />
        <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-muted">
          {entry.data.image?.src ? (
          <img
            alt={entry.data.title}
            src={entry.data.image.src}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover rounded-none transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
          ) : (
          <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-primary/15 via-muted to-background flex items-center justify-center" role="img" aria-label={entry.data.title}>
            <img src="/logo.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-1/2 w-auto max-w-[50%] object-contain rounded-none opacity-40 dark:invert" />
          </div>
          )}
        </div>
        <div className="flex flex-col px-3 pt-4 pb-3">
          <div>
            <h3 className="text-xl font-semibold text-foreground text-balance mb-2 group-hover:text-primary transition-colors duration-200">{entry.data.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {entry.data.description}
            </p>
          </div>
          <div className="flex flex-wrap justify-between items-center gap-2 mt-3.5 pt-3 border-t border-border/40">
            {entry.data.tags && (
              <div className="flex flex-wrap gap-1.5">
                {entry.data.tags.slice(0, 2).map((tag, index) => (
                  <span key={index} className="inline-flex items-center gap-1 min-h-7 px-2.5 py-1 rounded-full text-[13px] leading-none bg-secondary text-secondary-foreground font-medium">
                    <Hash size={12} className="shrink-0" />
                    {tag}
                  </span>
                ))}
                {entry.data.tags.length > 2 && (
                  <span className="inline-flex items-center justify-center min-h-7 px-2.5 py-1 rounded-full text-[13px] leading-none bg-secondary/70 text-secondary-foreground font-medium">+{entry.data.tags.length - 2}</span>
                )}
              </div>
            )}
            <p className="text-xs font-medium text-muted-foreground flex items-center">
              {new Date(entry.data.date || Date.now()).getFullYear()}
            </p>
          </div>
        </div>
      </a>
    )
  }

  return (
    <div data-spotlight className="group relative isolate rounded-2xl border border-border/60 bg-card p-2.5 transition-all duration-300 ease-out hover:border-border hover:bg-secondary/30 hover:shadow-md motion-safe:hover:-translate-y-0.5">
      <span aria-hidden="true" className={SPOTLIGHT_GLOW_CLASS} />
      <a
        href={`/${entry.collection}/${entry.id}`}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
      >
        <div className="w-full sm:w-36 h-28 shrink-0 overflow-hidden rounded-[6px] bg-muted">
          {entry.data.image?.src ? (
          <img
            alt={entry.data.title}
            src={entry.data.image.src}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover rounded-none transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
          ) : (
          <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-primary/15 via-muted to-background flex items-center justify-center" role="img" aria-label={entry.data.title}>
            <img src="/logo.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-1/2 w-auto max-w-[50%] object-contain rounded-none opacity-40 dark:invert" />
          </div>
          )}
        </div>
        <div className="grow px-1.5 pb-1 sm:px-0 sm:py-1 sm:pr-2 min-w-0">
          <h3 className="mb-1 text-lg font-semibold text-foreground text-balance transition-colors duration-200 group-hover:text-primary">{entry.data.title}</h3>
          <p className="text-muted-foreground mb-2 text-sm leading-relaxed line-clamp-2">
            {entry.data.description}
          </p>

          {entry.data.tags && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {entry.data.tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="min-h-7 px-2.5 py-1 text-[13px] leading-none rounded-full flex items-center gap-x-1 transition-colors duration-200 group-hover:bg-secondary"
                >
                  <Hash size={12} className="shrink-0" />
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </a>
    </div>
  )
}

export default BlogCardJSX
