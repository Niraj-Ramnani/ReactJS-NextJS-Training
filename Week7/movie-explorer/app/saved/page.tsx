import { getSavedMovies } from "@/app/actions/movies";
import SavedMoviesList from "@/components/SavedMoviesList";

export const dynamic = "force-dynamic";

export default async function SavedPage() {
  const savedMovies = await getSavedMovies();

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Saved Movies
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Your personal watchlist stored in PostgreSQL.
        </p>
      </div>

      <SavedMoviesList initialMovies={savedMovies} />
    </main>
  );
}
