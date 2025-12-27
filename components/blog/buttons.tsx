import { deletePost } from '@/lib/actions'
import { Trash } from 'lucide-react'

export function DeletePost({ id }: { id: string }) {
  const deletePostWithId = deletePost.bind(null, id)

  return (
    <form action={deletePostWithId}>
      <button type="submit" className="cursor-pointer p-2 hover:text-red-600">
        <Trash className="w-5" />
      </button>
    </form>
  )
}
