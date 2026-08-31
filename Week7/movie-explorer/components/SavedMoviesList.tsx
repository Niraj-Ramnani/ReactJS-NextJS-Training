"use client";

import { useState } from "react";
import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";
import Link from "next/link";

export default function SavedMoviesList({ initialMovies }: { initialMovies: Movie[] }) {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);

  function handleRemoved(id: string) {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  }

  if (movies.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 py-12 text-center">
        <p className="text-gray-500">No saved movies yet.</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded bg-black px-4 py-2 text-xs font-medium text-white hover:bg-gray-800"
        >
          Search Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isSaved={true}
          onRemoved={() => handleRemoved(movie.id)}
        />
      ))}
    </div>
  );
}
