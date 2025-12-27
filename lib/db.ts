import { Pool } from "pg";

// Sử dụng global để tránh tạo nhiều Pool trong môi trường development
const globalForPool = global as unknown as { pool: Pool };

export const pool =
  globalForPool.pool ||
  new Pool({
    // connectionString: process.env.DATABASE_URL,
    // Hoặc cấu hình chi tiết:
    user: process.env.POSTGRES_USER,
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_DATABASE,
    password: process.env.POSTGRES_PASSWORD,
    port: parseInt(process.env.POSTGRES_PORT || "5432"),
  });

if (process.env.NODE_ENV !== "production") globalForPool.pool = pool;

// Hàm tiện ích để thực hiện query
export const query = (text: string, params?: unknown[]) =>
  pool.query(text, params);
