import Link from "next/link";
import Image from "next/image";
import { getMovieDetails } from "@/lib/imdb";
import { isMovieSaved } from "@/app/actions/movies";
import SaveButton from "@/components/SaveButton";

type MovieDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  const { id } = await params;

  let movie;
  try {
    movie = await getMovieDetails(id);
  } catch {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8">
        <p className="text-red-500">Failed to load movie details.</p>
        <Link href="/" className="mt-2 inline-block text-sm underline">
          Back to Home
        </Link>
      </main>
    );
  }

  const saved = await isMovieSaved(id);

  const movieToSave = {
    id: movie.id,
    title: movie.primaryTitle,
    year: movie.startYear ? movie.startYear.toString() : "N/A",
    rating: movie.averageRating ? movie.averageRating.toString() : "N/A",
    image: movie.primaryImage,
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/" className="text-sm text-gray-500 hover:text-black">
        &larr; Back
      </Link>

      <div className="mt-4 grid gap-6 md:grid-cols-[240px_1fr]">
        <div>
          <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-gray-100">
            {movie.primaryImage ? (
              <Image
                src={movie.primaryImage}
                alt={movie.primaryTitle}
                fill
                sizes="(max-width: 768px) 100vw, 240px"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-400">
                No Image
              </div>
            )}
          </div>

          <div className="mt-3">
            <SaveButton movie={movieToSave} initialSaved={saved} />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {movie.primaryTitle}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-600">
            {movie.startYear && <span>Year: {movie.startYear}</span>}
            {movie.runtimeMinutes && <span>{movie.runtimeMinutes} min</span>}
            {movie.contentRating && (
              <span className="rounded border px-1.5 py-0.5 text-xs">
                {movie.contentRating}
              </span>
            )}
            {movie.averageRating && (
              <span>⭐ {movie.averageRating} / 10</span>
            )}
          </div>

          {movie.genres && movie.genres.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
                >
                  {genre}
                </span>
              ))}
            </div>
          )}

          {movie.directors && movie.directors.length > 0 && (
            <p className="mt-4 text-sm text-gray-700">
              <span className="font-semibold">Director:</span>{" "}
              {movie.directors.map((d) => d.fullName).join(", ")}
            </p>
          )}

          <div className="mt-4">
            <h2 className="text-sm font-semibold text-gray-900">Description</h2>
            <p className="mt-1 text-sm text-gray-600 leading-relaxed">
              {movie.description || "No description available."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}