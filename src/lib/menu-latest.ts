import { getImage } from 'astro:assets'
import { getCollection } from 'astro:content'
import type { ImageMetadata } from 'astro'
import { getAllPosts, getAllProjects } from '@/lib/data-utils'

export interface LatestItem {
  title: string
  href: string
  image?: string
  external?: boolean
}

// Square thumbnail for the mobile menu cards
const thumbnail = async (src?: ImageMetadata) =>
  // SVG logos are already square and sharp at any size
  !src ? undefined : src.format === 'svg' ? src.src : (await getImage({ src, width: 320, height: 320, fit: 'cover' })).src

/** Newest project, weekend build and blog post, for the mobile menu. */
export async function getLatestMenuItems(): Promise<LatestItem[]> {
  const [project] = await getAllProjects()
  const [build] = (await getCollection('sideProjects')).sort(
    (a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0),
  )
  const [post] = await getAllPosts()
  const items: LatestItem[] = []

  if (project) {
    items.push({
      title: project.data.name,
      href: `/projects/${project.id}`,
      image: await thumbnail(project.data.logo ?? project.data.image),
    })
  }
  if (build) {
    // Weekend builds have no page of their own: prefer the live site, else the first link
    const link = build.data.links?.find((l) => l.name === 'Website') ?? build.data.links?.[0]
    items.push({
      title: build.data.title,
      href: link?.url ?? '/about',
      image: await thumbnail(build.data.menuIcon ?? build.data.image),
      external: Boolean(link),
    })
  }
  if (post) {
    items.push({
      title: post.data.title,
      href: `/blog/${post.id}`,
      image: await thumbnail(post.data.image),
    })
  }

  return items
}
