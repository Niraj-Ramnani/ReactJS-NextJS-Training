"use client";

import { useState } from "react";
import { Movie } from "@/types/movie";
import { saveMovie, removeMovie } from "@/app/actions/movies";

type SaveButtonProps = {
  movie: Movie;
  initialSaved?: boolean;
  onRemoved?: () => void;
};

export default function SaveButton({
  movie,
  initialSaved = false,
  onRemoved,
}: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);

  async function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      if (isSaved) {
        const res = await removeMovie(movie.id);
        if (res.success) {
          setIsSaved(false);
          onRemoved?.();
        }
      } else {
        const res = await saveMovie(movie);
        if (res.success) {
          setIsSaved(true);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`rounded px-3 py-1 text-xs font-medium cursor-pointer ${
        isSaved
          ? "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100"
          : "bg-black text-white hover:bg-gray-800"
      } ${loading ? "opacity-50" : ""}`}
    >
      {loading ? "..." : isSaved ? "Remove" : "Save"}
    </button>
  );
}
