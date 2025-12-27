'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { query } from './db'
// import { streamUpload } from './cloudinary'

const FormSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1, 'Slug is required'),
  title: z.string().min(1, 'Title is required'),
  date: z.string(),
  excerpt: z.string().min(1, 'Excerpt is required'),
  image: z.string(),
  content: z.string().min(1, 'Content is required'),
})

const CreatePost = FormSchema.omit({
  id: true,
  date: true,
  slug: true,
})

const UpdatePost = FormSchema.omit({
  id: true,
  slug: true,
  date: true,
})

export async function createPost(formData: FormData) {
  const { title, excerpt, image, content } = CreatePost.parse({
    title: formData.get('title'),
    excerpt: formData.get('excerpt'),
    image: formData.get('image'),
    content: formData.get('content'),
  })

  const date = new Date().toISOString().split('T')[0]
  const slug = title
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

  await query(
    `
      INSERT INTO posts (slug, title, date, author, excerpt, image, content)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `,
    [slug, title, date, 'Hoilam', excerpt, image, content],
  )

  revalidatePath('/')
  redirect('/')
}

export async function updatePost(id: string, formData: FormData) {
  const { title, excerpt, image, content } = UpdatePost.parse({
    title: formData.get('title'),
    excerpt: formData.get('excerpt'),
    image: formData.get('image'),
    content: formData.get('content'),
  })
  const date = new Date().toISOString().split('T')[0]
  const slug = title
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

  if (image) {
    await query(
      `
      UPDATE posts
      SET title = $1, date = $2, author = $3, excerpt = $4, image = $5, content = $6
      WHERE slug = $7
    `,
      [title, date, 'Hoilam', excerpt, image, content, slug],
    )
  } else {
    await query(
      `
      UPDATE posts
      SET title = $1, slug = $2, date = $3, author = $4, excerpt = $5, content = $6
      WHERE id = $7
    `,
      [title, slug, date, 'Hoilam', excerpt, content, id],
    )
  }

  revalidatePath('/')
  redirect('/')
}

export async function deletePost(id: string) {
  await query(
    `
      DELETE FROM posts
      WHERE id = $1
    `,
    [id],
  )
  revalidatePath('/')
  redirect('/')
}
