// import fs from 'fs'
// import path from 'path'
// import matter from 'gray-matter'
import { Post } from '../types/blog'
import { query } from './db'

// const postsDirectory = path.join(process.cwd(), 'content/posts')

// export function getAllPosts(): Post[] {
//   const fileNames = fs.readdirSync(postsDirectory)
//   const posts = fileNames
//     .filter((fileName) => fileName.endsWith('.md'))
//     .map((fileName) => {
//       const slug = fileName.replace(/\.md$/, '')
//       const fullPath = path.join(postsDirectory, fileName)
//       const fileContents = fs.readFileSync(fullPath, 'utf8')
//       const { data, content } = matter(fileContents)

//       return {
//         slug,
//         title: data.title || '',
//         author: data.author || '',
//         date: data.date || '',
//         excerpt: data.excerpt || '',
//         image: data.image || '',
//         content,
//       }
//     })
//     .sort((a, b) => (a.date > b.date ? -1 : 1))

//   return posts
// }

// export function getPostBySlug(slug: string): Post | null {
//   try {
//     const fullPath = path.join(postsDirectory, `${slug}.md`)
//     console.log(fullPath)
//     const fileContents = fs.readFileSync(fullPath, 'utf8')
//     const { data, content } = matter(fileContents)

//     return {
//       slug,
//       title: data.title || '',
//       author: data.author || '',
//       date: data.date || '',
//       excerpt: data.excerpt || '',
//       image: data.image || '',
//       content,
//     }
//   } catch {
//     return null
//   }
// }

// Real data in Postgres or other database can be fetched here
const ITEMS_PER_PAGE = 3
export async function fetchPostsByPage(page: number) {
  try {
    const result = await query(
      `
        SELECT * FROM posts
        ORDER BY id DESC
        LIMIT $1 OFFSET $2
      `,
      [
        page === 1 ? ITEMS_PER_PAGE : ITEMS_PER_PAGE + 1,
        (page - 1) * ITEMS_PER_PAGE,
      ],
    )

    const normalized = result.rows.map((row) => ({
      ...row,
      date: row.date
        ? row.date instanceof Date
          ? row.date.toISOString().slice(0, 10)
          : String(row.date)
        : '',
    })) as Post[]

    return normalized
  } catch (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to fetch posts from the database.')
  }
}

export async function fetchPostDetails(slug: string): Promise<Post | null> {
  try {
    const result = await query(
      `
        SELECT * FROM posts
        WHERE slug = $1
      `,
      [slug],
    )
    if (result.rows.length === 0) {
      return null
    }
    const row = result.rows[0]
    return {
      ...row,
      date: row.date
        ? row.date instanceof Date
          ? row.date.toISOString().slice(0, 10)
          : String(row.date)
        : '',
    } as Post
  } catch (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to fetch post details from the database.')
  }
}
