import Image from 'next/image'
import Link from 'next/link'
import { fetchPostDetails } from '@/lib/data'
import { Pencil } from 'lucide-react'
import { DeletePost } from '@/components/blog/buttons'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function Page({ params }: PageProps) {
  const getParams = await params
  const post = await fetchPostDetails(getParams.slug)

  if (!post) {
    return <div className="px-6 py-10">Post not found.</div>
  }

  const relatedPosts = [
    {
      category: 'Technology',
      title: 'The Rise of Quantum Computing',
      excerpt:
        'Exploring the potential of quantum computing and its implications for various industries.',
      image: '/images/related-quantum.png',
    },
    {
      category: 'Technology',
      title: 'Cybersecurity in the Digital Age',
      excerpt:
        'Strategies for protecting your data and privacy in an increasingly connected world.',
      image: '/images/related-cyber.png',
    },
  ]

  return (
    <div className="from-primary/5 to-secondary/5 min-h-screen bg-linear-to-b via-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 lg:px-8">
        {/* Header & actions */}
        <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
              Blog
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              By {post.author} · Published on {post.date}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/80 px-3 py-2 text-xs text-slate-600 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm">
            <span className="bg-secondary inline-flex h-2 w-2 rounded-full" />
            <span>Bài viết chi tiết</span>
          </div>
        </header>

        {/* Edit / Delete actions */}
        <div className="mt-4 flex items-center justify-end gap-3">
          <Link
            href={`/${post.slug}/edit`}
            className="hover:text-primary inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
          >
            <Pencil className="h-4 w-4" />
            <span>Chỉnh sửa</span>
          </Link>
          <DeletePost id={String(post.id)} />
        </div>

        {/* Hero Image */}
        <section className="mt-6">
          <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-100 sm:h-80 lg:h-96">
            <Image
              alt={post.title}
              src={post.image || '/images/ai-post.png'}
              fill
              className="object-cover"
            />
          </div>
        </section>

        {/* Content */}
        <article className="prose prose-slate prose-a:text-primary prose-a:no-underline hover:prose-a:underline mt-8 max-w-none rounded-2xl bg-white/90 p-5 text-slate-800 shadow-sm ring-1 ring-slate-100">
          <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
            {post.content}
          </ReactMarkdown>
        </article>

        {/* Comments */}
        <section className="mt-10 border-t border-slate-200 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Comments</h2>
            <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium">
              2 bình luận
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-4">
            <div className="flex items-start gap-3 rounded-2xl bg-white/90 p-4 shadow-sm ring-1 ring-slate-100">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image
                  alt="Ethan Bennett"
                  src="/images/comment-avatar-1.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    Ethan Bennett
                  </p>
                  <p className="text-xs text-slate-500">2 days ago</p>
                </div>
                <p className="text-sm text-slate-700">
                  {
                    "Great article! I'm excited to see how AI will continue to shape our industry."
                  }
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-white/90 p-4 shadow-sm ring-1 ring-slate-100">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image
                  alt="Olivia Hayes"
                  src="/images/comment-avatar-2.png"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    Olivia Hayes
                  </p>
                  <p className="text-xs text-slate-500">1 week ago</p>
                </div>
                <p className="text-sm text-slate-700">
                  Very insightful. The points about ethical considerations are
                  particularly important.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        <section className="mt-10 border-t border-slate-200 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">
              Related Posts
            </h2>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {relatedPosts.map((related) => (
              <div
                key={related.title}
                className="flex flex-col overflow-hidden rounded-2xl bg-white/90 shadow-sm ring-1 ring-slate-100 md:flex-row"
              >
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <p className="text-secondary text-xs font-medium tracking-wide uppercase">
                    {related.category}
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {related.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    {related.excerpt}
                  </p>
                </div>
                <div className="relative h-32 w-full flex-1 overflow-hidden bg-slate-100 md:h-full">
                  <Image
                    alt={related.title}
                    src={related.image}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
