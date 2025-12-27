import { fetchPostDetails } from '@/lib/data'
import Form from '@/components/blog/update-form'
import { Post } from '@/types/blog'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function Page({ params }: PageProps) {
  const getParams = await params
  const post = (await fetchPostDetails(getParams.slug)) as Post

  return (
    <main className="flex items-start justify-center px-40 py-5">
      <div className="w-full">
        <Form post={post} />
      </div>
    </main>
  )
}
