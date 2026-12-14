import Fuse from 'fuse.js'
import { useState, useMemo, useCallback } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import BlogCardJSX from './blog-card'
import debounce from 'lodash.debounce'
import { cn } from '@/lib/utils'

const options = {
  keys: ['data.title', 'data.description', 'data.tags'],
  includeMatches: true,
  minMatchCharLength: 3,
  threshold: 0.3,
  distance: 100,
  sortFn: (a, b) => a.score - b.score,
}

function Search({ searchList, initialPosts }) {
  const [query, setQuery] = useState('')
  const [filteredPosts, setFilteredPosts] = useState(initialPosts)

  const processedSearchList = useMemo(
    () =>
      searchList.map((item) => ({
        ...item,
        data: {
          ...item.data,
          title: String(item.data.title || '').toLowerCase(),
          description: String(item.data.description || '').toLowerCase(),
          tags: Array.isArray(item.data.tags)
            ? item.data.tags.map((tag) => String(tag).toLowerCase())
            : [],
        },
      })),
    [searchList],
  )

  const fuse = useMemo(
    () => new Fuse(processedSearchList, options),
    [processedSearchList],
  )

  const handleOnSearch = useCallback(
    debounce((searchQuery) => {
      if (searchQuery.length > 2) {
        const results = fuse
          .search(searchQuery.toLowerCase())
          .map((result) => result.item)
        setFilteredPosts(results)
      } else {
        setFilteredPosts(initialPosts)
      }
    }, 100),
    [fuse, initialPosts],
  )

  const handleInputChange = (event) => {
    const searchQuery = event.target.value
    setQuery(searchQuery)
    handleOnSearch(searchQuery)
  }

  return (
    <div>
      <div>
        <label htmlFor="search" className="sr-only">
          Search posts
        </label>
        <div className="relative">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={handleInputChange}
            name="search"
            id="search"
            autoComplete="off"
            autoCorrect="off"
            placeholder="Search posts..."
            className="h-11 w-full rounded-2xl border-border/60 bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground shadow-xs focus-visible:border-primary/50 focus-visible:ring-primary/20 dark:bg-card"
          />
        </div>
      </div>

      <hr className="my-6 border-border/60" />
      <div className={cn('flex flex-wrap items-center justify-between gap-2 mb-4', !query && 'hidden')}>
        <h2 className="text-base font-semibold text-foreground">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'} found
        </h2>
        <p className="text-sm text-muted-foreground">
          Search results for: <strong className="text-foreground">{query}</strong>
        </p>
      </div>

      <div className="mt-6">
        <ul className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 items-start mb-4">
          {filteredPosts.slice(0, 50).map((post, index) => (
            <li key={post.id || post.slug || index} className="w-full even:sm:mt-14">
              <BlogCardJSX entry={post} variant="grid" />
            </li>
          ))}
        </ul>

        {filteredPosts.length === 0 && (
          <div className="mt-10 mb-4 text-center">
            <p className="text-muted-foreground">
              Nothing matches. Either try another word or I haven&apos;t written it yet.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
