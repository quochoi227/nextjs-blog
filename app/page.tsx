import Image from 'next/image'
import Link from 'next/link'
import { fetchPostsByPage } from '@/lib/data'
import Pagination from '@/components/blog/pagination'

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string
    page?: string
  }>
}) {
  const searchParams = await props.searchParams
  const currentPage = searchParams?.page
    ? Math.max(1, parseInt(searchParams.page, 10))
    : 1
  const posts = await fetchPostsByPage(currentPage)
  const [featuredPost, ...otherPosts] = posts

  return (
    <div className="from-primary/5 to-secondary/5 min-h-screen bg-linear-to-b via-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-10 lg:px-8">
        <div className="flex w-full flex-col">
          {/* Header */}
          <header className="w-full border-b border-slate-200 pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
                  Blog
                </p>
                <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                  {currentPage === 1
                    ? 'Latest blog posts'
                    : `Page ${currentPage}`}
                </h1>
                <p className="mt-2 max-w-xl text-sm text-slate-500">
                  Những bài viết mới nhất về AI, kỹ thuật và sản phẩm.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/70 px-4 py-2 text-xs text-slate-600 shadow-sm ring-1 ring-slate-100 backdrop-blur-sm">
                <span className="bg-secondary inline-flex h-2 w-2 rounded-full" />
                <span>Trang {currentPage}</span>
              </div>
            </div>
          </header>

          {/* Featured Post */}
          {featuredPost && currentPage === 1 && (
            <section className="mt-8 w-full">
              <Link
                href={`/${featuredPost.slug}`}
                className="group block w-full"
              >
                <div className="flex flex-col overflow-hidden rounded-2xl bg-white/90 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg lg:flex-row">
                  <div className="relative h-56 w-full flex-1 overflow-hidden bg-slate-100 lg:h-72">
                    <Image
                      alt={featuredPost.title}
                      className="object-cover transition duration-300 group-hover:scale-105"
                      src={featuredPost.image || '/images/ai-post.png'}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex min-w-[288px] flex-1 flex-col justify-center gap-3 p-6">
                    <span className="bg-primary/10 text-primary inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase">
                      Bài viết nổi bật
                    </span>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {featuredPost.title}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {featuredPost.excerpt}
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      By {featuredPost.author} · {featuredPost.date}
                    </p>
                  </div>
                </div>
              </Link>
            </section>
          )}

          {/* Other Posts */}
          <section className="mt-8 grid gap-6 md:grid-cols-2">
            {(currentPage === 1 ? otherPosts : posts).map((post) => (
              <Link
                key={post.slug}
                href={`/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl bg-white/90 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <Image
                    alt={post.title}
                    className="object-cover transition duration-300 group-hover:scale-105"
                    src={post.image || '/images/ai-post.png'}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <h3 className="group-hover:text-primary text-base font-semibold text-slate-900">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600">{post.excerpt}</p>
                  <p className="mt-auto text-xs font-medium text-slate-500">
                    By {post.author} · {post.date}
                  </p>
                  <div className="bg-primary/10 text-primary group-hover:bg-primary mt-2 inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium group-hover:text-white">
                    Đọc thêm
                  </div>
                </div>
              </Link>
            ))}
          </section>

          {/* Pagination */}
          <div className="mt-10 flex w-full justify-center border-t border-slate-200 pt-6">
            <Pagination totalPages={5} />
          </div>
        </div>
      </div>
    </div>
  )
}
