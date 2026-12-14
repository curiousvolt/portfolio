import type { CollectionEntry } from 'astro:content'
import { ArrowUpRight, BookOpen, Music, Film, Gamepad2 } from 'lucide-react'

const TYPE_ICON = { book: BookOpen, music: Music, movie: Film, game: Gamepad2 } as const

// Shelf row: cover on the left, title + author + type on the right
export const MediaCard = ({ item }: { item: CollectionEntry<'media'> }) => {
  const data = item.data
  const hasLink = !!data.url && data.url !== '#'
  const Wrapper = hasLink ? 'a' : 'div'
  const wrapperProps = hasLink ? { href: data.url, target: '_blank', rel: 'noopener noreferrer' } : {}
  const TypeIcon = TYPE_ICON[data.type]
  const square = data.type === 'music'
  return (
    <Wrapper
      {...wrapperProps}
      className="group flex h-full items-center gap-4 rounded-2xl border border-border/60 bg-card p-3 pr-4 shadow-2xs transition-[border-color,box-shadow,transform] duration-200 hover:border-primary/40 hover:shadow-md motion-safe:hover:-translate-y-0.5"
    >
      <div className={`shrink-0 overflow-hidden rounded-lg bg-secondary/40 shadow-sm ${square ? 'size-20' : 'w-16 aspect-[2/3]'}`}>
        <img src={data.image.src} alt="" loading="lazy" decoding="async" className="size-full object-cover rounded-none transition-transform duration-500 motion-safe:group-hover:scale-105" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-custom text-base sm:text-lg font-semibold leading-snug text-foreground line-clamp-2">{data.title}</h3>
        {data.by && <p className="mt-0.5 text-sm text-muted-foreground truncate">{data.by}</p>}
        <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          <TypeIcon className="size-3.5 text-primary" aria-hidden="true" /> {data.type}
        </p>
        {data.note && <p className="mt-2 text-sm text-foreground/80 leading-relaxed">{data.note}</p>}
      </div>
      {hasLink && <ArrowUpRight className="size-4 shrink-0 self-start text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />}
    </Wrapper>
  )
}
