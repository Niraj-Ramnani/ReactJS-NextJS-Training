"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Movie } from "@/types/movie";
import SaveButton from "./SaveButton";

type MovieCardProps = {
  movie: Movie;
  isSaved?: boolean;
  onRemoved?: () => void;
};

export default function MovieCard({
  movie,
  isSaved = false,
  onRemoved,
}: MovieCardProps) {
  const [error, setError] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      <Link href={`/movies/${movie.id}`} className="relative aspect-[2/3] w-full bg-gray-100 block">
        {movie.image && !error ? (
          <Image
            src={movie.image}
            alt={movie.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            onError={() => setError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-gray-400">
            No Image
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <Link
            href={`/movies/${movie.id}`}
            className="line-clamp-1 text-sm font-semibold text-gray-900 hover:underline"
          >
            {movie.title}
          </Link>
          <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
            <span>{movie.year || "N/A"}</span>
            <span>⭐ {movie.rating || "N/A"}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
          <Link
            href={`/movies/${movie.id}`}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            Details
          </Link>
          <SaveButton
            movie={movie}
            initialSaved={isSaved}
            onRemoved={onRemoved}
          />
        </div>
      </div>
    </div>
  );
}