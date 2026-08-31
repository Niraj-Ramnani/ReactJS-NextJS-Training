import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import { searchMovies } from "@/lib/imdb";
import { getSavedMovies } from "@/app/actions/movies";
import { Movie } from "@/types/movie";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;

  if (!q || !q.trim()) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold text-gray-900">Search Movies</h1>
          <p className="mt-2 text-gray-600">
            Please enter a movie title to search.
          </p>
          <div className="mt-6 flex w-full justify-center">
            <SearchBar />
          </div>
        </div>
      </main>
    );
  }

  let movies: Movie[] = [];
  let errorMsg: string | null = null;

  try {
    movies = await searchMovies(q);
  } catch (error) {
    console.error("Search error:", error);
    errorMsg = "Failed to load movies. Please check your API key or connection.";
  }

  const savedMovies = await getSavedMovies();
  const savedIds = new Set(savedMovies.map((m) => m.id));

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Results for &ldquo;{q}&rdquo;
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Found {movies.length} {movies.length === 1 ? "movie" : "movies"}
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <SearchBar defaultValue={q} />
        </div>
      </div>

      {errorMsg ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700">
          {errorMsg}
        </div>
      ) : movies.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 py-16 text-center">
          <p className="text-lg font-medium text-gray-900">No movies found</p>
          <p className="mt-1 text-sm text-gray-500">
            Try searching for a different movie title.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isSaved={savedIds.has(movie.id)}
            />
          ))}
        </div>
      )}
    </main>
  );
}