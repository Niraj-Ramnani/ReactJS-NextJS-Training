import { Movie, MovieDetails } from "@/types/movie";

const BASE_URL = "https://imdb236.p.rapidapi.com/api/imdb";

const headers = {
  "x-rapidapi-key": process.env.RAPIDAPI_KEY!,
  "x-rapidapi-host": process.env.RAPIDAPI_HOST!,
};

type IMDbSearchResult = {
  id: string;
  primaryTitle: string;
  startYear?: number;
  averageRating?: number;
  primaryImage?: string | null;
};

type IMDbSearchResponse = {
  results: IMDbSearchResult[];
};

export async function searchMovies(query: string): Promise<Movie[]> {
  const url = new URL(`${BASE_URL}/search`);

  url.searchParams.set("originalTitle", query);
  url.searchParams.set("type", "movie");
  url.searchParams.set("rows", "10");

  const response = await fetch(url, {
    headers,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data: IMDbSearchResponse = await response.json();

  return data.results.map((movie) => ({
    id: movie.id,
    title: movie.primaryTitle,
    year: movie.startYear?.toString() || "N/A",
    rating: movie.averageRating?.toString() || "N/A",
    image: movie.primaryImage || null,
  }));
}

export async function getMovieDetails(
  id: string
): Promise<MovieDetails> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    headers,
  });

  if (!response.ok) {
    const errorData = await response.text();

    console.log("IMDb API Status:", response.status);
    console.log("IMDb API Error:", errorData);

    throw new Error(
      `Failed to fetch movie details: ${response.status}`
    );
  }

  const data = await response.json();

  return {
    id: data.id,
    primaryTitle: data.primaryTitle,
    description: data.description,
    primaryImage: data.primaryImage ?? null,
    startYear: data.startYear ?? null,
    averageRating: data.averageRating ?? null,
    runtimeMinutes: data.runtimeMinutes ?? null,
    contentRating: data.contentRating ?? null,
    genres: data.genres ?? [],
    directors: data.directors ?? [],
  };
}