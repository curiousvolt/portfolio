import type { CollectionEntry } from 'astro:content'
import { SPOTLIGHT_GLOW_CLASS } from '@/lib/spotlight'
import '@/lib/spotlight'

const externalProps = (url: string) =>
  url.startsWith('http') ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {}

const ProjectMetaFooter = ({
  links,
  tags,
}: {
  links?: CollectionEntry<'sideProjects'>['data']['links']
  tags?: CollectionEntry<'sideProjects'>['data']['tags']
}) => (
  <div className="mt-auto flex flex-col gap-3">
    {links && links.length > 0 && (
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {links.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            {...externalProps(link.url)}
            className="inline-flex items-center min-h-10 py-1.5 text-sm font-semibold text-muted-foreground underline hover:text-foreground transition-colors motion-reduce:transition-none underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            {link.name}
          </a>
        ))}
      </div>
    )}

    {tags && tags.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span
            key={idx}
            className="inline-flex items-center min-h-7 px-2.5 py-1 bg-secondary/80 border border-border/50 text-xs font-semibold text-muted-foreground rounded-full tracking-wide uppercase"
          >
            {tag}
          </span>
        ))}
      </div>
    )}
  </div>
)

export const SideProjectCard = ({ project }: { project: CollectionEntry<'sideProjects'> }) => {
  const data = project.data

  // featured build: tall tilted cover that straightens on hover
  if (data.featured) {
    const primaryLink =
      data.links?.find((l) => l.name.toLowerCase() === 'website') ?? data.links?.[0]
    const cover = (
      <img src={data.image.src} alt={data.title} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-none" />
    )
    const coverClass =
      'block shrink-0 self-center sm:self-start w-48 aspect-[2/3] rounded-xl overflow-hidden shadow-sm motion-safe:-rotate-3 motion-safe:group-hover:rotate-0 motion-safe:transition-transform duration-500 origin-center'

    return (
      <article
        data-spotlight=""
        className="group relative isolate overflow-hidden flex flex-col sm:flex-row gap-6 p-5 sm:p-6 mb-4 rounded-2xl border border-border/50 bg-card/20 transition-colors duration-300 motion-reduce:transition-none hover:bg-secondary/30 hover:border-border/80"
      >
        <span aria-hidden="true" className={SPOTLIGHT_GLOW_CLASS} />
        {primaryLink ? (
          <a href={primaryLink.url} {...externalProps(primaryLink.url)} aria-label={`Open ${data.title} (${primaryLink.name})`} className={`${coverClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}>
            {cover}
          </a>
        ) : (
          <div className={coverClass}>{cover}</div>
        )}
        <div className="flex flex-col min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2">
            <h3 className="text-xl font-semibold font-custom text-foreground">{data.title}</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-[11px] font-semibold uppercase tracking-wider text-primary shrink-0">
              Featured
            </span>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">{data.description}</p>
          <ProjectMetaFooter links={data.links} tags={data.tags} />
        </div>
      </article>
    )
  }

  return (
    <div className="group flex flex-row items-start gap-4 p-4 sm:px-6 rounded-2xl border border-border/50 bg-card/20 mb-4 transition-colors duration-300 motion-reduce:transition-none hover:bg-secondary/30 hover:border-border/80">
      <img
        src={data.image.src}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        className="size-12 shrink-0 rounded-xl object-cover mt-0.5"
      />
      <div className="flex flex-col min-w-0">
        <h3 className="text-lg font-semibold font-custom mb-1 text-foreground">{data.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-2">{data.description}</p>
        <ProjectMetaFooter links={data.links} tags={data.tags} />
      </div>
    </div>
  )
}
