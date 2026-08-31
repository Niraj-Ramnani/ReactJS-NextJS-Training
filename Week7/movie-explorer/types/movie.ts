export type Movie = {
  id: string;
  title: string;
  year: string;
  rating: string;
  image: string | null;
};

type Person = {
  id: string;
  fullName: string;
};

export type MovieDetails = {
  id: string;
  primaryTitle: string;
  description: string;
  primaryImage: string | null;
  startYear: number | null;
  averageRating: number | null;
  runtimeMinutes: number | null;
  contentRating: string | null;
  genres: string[];
  directors: Person[];
};