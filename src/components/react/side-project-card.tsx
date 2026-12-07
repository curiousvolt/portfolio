import type { CollectionEntry } from 'astro:content'
import { SPOTLIGHT_GLOW_CLASS } from '@/lib/spotlight'
import '@/lib/spotlight'

export const SideProjectCard = ({ project }: { project: CollectionEntry<'sideProjects'> }) => {
  const data = project.data;
  const isCard = data.isLargeImage;
  return (
    <div data-spotlight={isCard ? '' : undefined} className={`group transition-all duration-300 relative isolate overflow-hidden flex ${isCard ? 'p-5 sm:p-6 rounded-2xl border border-border/50 bg-card/20 hover:bg-secondary/30 hover:border-border/80 flex-col sm:flex-row gap-6 mb-6' : 'flex-row gap-4 sm:gap-6 mb-8'}`}>
      {isCard && <span aria-hidden="true" className={SPOTLIGHT_GLOW_CLASS} />}
      <div className={`shrink-0 flex items-start justify-center ${isCard ? 'w-full sm:w-48 aspect-[2/3] motion-safe:-rotate-3 motion-safe:group-hover:rotate-0 motion-safe:transition-transform duration-500 origin-center' : 'w-16 h-16'} rounded-xl overflow-hidden shadow-sm mt-1 sm:mt-0`}>
        <img src={data.image.src} alt={data.title} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-none" />
      </div>
      <div className="flex flex-col justify-start py-0 min-w-0">
        <h3 className="text-xl font-semibold font-custom mb-1 sm:mb-2 text-foreground">{data.title}</h3>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
          {data.description}
        </p>
        
        <div className="mt-auto flex flex-col gap-3">
          {data.links && data.links.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {data.links.map((link, idx) => (
                <a key={idx} href={link.url} className="inline-flex items-center min-h-10 py-1.5 text-sm font-semibold text-muted-foreground underline hover:text-foreground transition-colors underline-offset-4">
                  {link.name}
                </a>
              ))}
            </div>
          )}

          {data.tags && data.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag, idx) => (
                <span key={idx} className="inline-flex items-center min-h-7 px-2.5 py-1 bg-secondary/80 border border-border/50 text-xs font-semibold text-muted-foreground rounded-full tracking-wide uppercase">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
