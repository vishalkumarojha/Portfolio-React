import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import posts from '../blog_posts.json'
import { socialByName } from '../lib/data'
import Section from './ui/Section'

const blogUrl = socialByName(['Hashnode'])[0].url
const dateFormat = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

function Cover({ post }: { post: (typeof posts)[number] }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="aspect-video w-full overflow-hidden border-b border-hairline bg-surface">
      <img
        src={failed ? '/placeholder.svg' : post.image}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
      />
    </div>
  )
}

export default function Blog() {
  return (
    <Section
      id="blog"
      label="Blog"
      title="Notes from building."
      lede="Technical articles on software engineering, AI, system design and lessons from my projects."
      action={
        <a href={blogUrl} target="_blank" rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium text-ink">
          View Hashnode
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      }
    >
      <ul className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <li key={post.url} className="min-w-0">
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition-colors hover:border-ink-mute"
            >
              <Cover post={post} />
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <time dateTime={post.date} className="eyebrow">{dateFormat.format(new Date(post.date))}</time>
                <h3 className="mt-4 text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {post.title}
                </h3>
                <span className="mt-auto flex items-center justify-between gap-2 pt-6 text-[13px] font-medium text-ink-soft">
                  Read article
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
