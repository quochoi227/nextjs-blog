import { query } from "@/lib/db";
import { posts } from "@/lib/placeholder-data";

async function ensurePostsSchema() {
  // Create table if it doesn't exist (id + expected columns)
  await query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      author TEXT,
      "date" DATE,
      excerpt TEXT,
      image TEXT,
      content TEXT
    )
  `);

  // Add any missing columns without altering existing data
  await query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS author TEXT`);
  await query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS "date" DATE`);
  await query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS excerpt TEXT`);
  await query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS image TEXT`);
  await query(`ALTER TABLE posts ADD COLUMN IF NOT EXISTS content TEXT`);
}

async function seedPosts() {
  await ensurePostsSchema();

  const inserted = await Promise.all(
    posts.map((post) =>
      query(
        `
          INSERT INTO posts (slug, title, author, "date", excerpt, image, content)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT (slug) DO NOTHING
        `,
        [
          post.slug,
          post.title,
          post.author,
          post.date,
          post.excerpt,
          post.image,
          post.content,
        ]
      )
    )
  );
  return inserted.length;
}

export async function GET() {
  try {
    const count = await seedPosts();
    return Response.json({ message: "Seeding completed.", inserted: count });
  } catch (error: unknown) {
    // Normalize error payload for easier debugging
    const err = error as { message?: string };
    return Response.json(
      { message: "Seeding failed.", error: err?.message ?? String(error) },
      { status: 500 }
    );
  }
}
