"use server";

import pool, { initDb } from "@/lib/db";
import { Movie } from "@/types/movie";
import { revalidatePath } from "next/cache";

export async function getSavedMovies(): Promise<Movie[]> {
  await initDb();
  try {
    const result = await pool.query(
      "SELECT id, title, year, rating, image FROM saved_movies ORDER BY created_at DESC"
    );
    return result.rows.map((row) => ({
      id: row.id,
      title: row.title,
      year: row.year || "N/A",
      rating: row.rating || "N/A",
      image: row.image || null,
    }));
  } catch (error) {
    console.error("Error fetching saved movies:", error);
    return [];
  }
}

export async function isMovieSaved(id: string): Promise<boolean> {
  await initDb();
  try {
    const result = await pool.query(
      "SELECT id FROM saved_movies WHERE id = $1 LIMIT 1",
      [id]
    );
    return result.rows.length > 0;
  } catch (error) {
    console.error("Error checking saved movie:", error);
    return false;
  }
}

export async function saveMovie(movie: Movie): Promise<{ success: boolean; message: string }> {
  await initDb();
  try {
    await pool.query(
      `INSERT INTO saved_movies (id, title, year, rating, image)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (id) DO NOTHING`,
      [movie.id, movie.title, movie.year, movie.rating, movie.image]
    );
    revalidatePath("/saved");
    revalidatePath(`/movies/${movie.id}`);
    return { success: true, message: "Movie saved" };
  } catch (error) {
    console.error("Error saving movie:", error);
    return { success: false, message: "Failed to save movie" };
  }
}

export async function removeMovie(id: string): Promise<{ success: boolean; message: string }> {
  await initDb();
  try {
    await pool.query("DELETE FROM saved_movies WHERE id = $1", [id]);
    revalidatePath("/saved");
    revalidatePath(`/movies/${id}`);
    return { success: true, message: "Movie removed" };
  } catch (error) {
    console.error("Error removing movie:", error);
    return { success: false, message: "Failed to remove movie" };
  }
}
