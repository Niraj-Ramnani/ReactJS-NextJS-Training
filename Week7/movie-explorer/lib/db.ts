import { Pool } from "pg";

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://postgres:100@localhost:5432/movie_site",
});

let isInitialized = false;

export async function initDb() {
  if (isInitialized) return;

  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS saved_movies (
      id VARCHAR(255) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      year VARCHAR(50),
      rating VARCHAR(50),
      image TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await pool.query(createTableQuery);
    isInitialized = true;
  } catch (error) {
    console.error("Database init error:", error);
  }
}

export default pool;
