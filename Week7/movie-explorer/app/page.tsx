import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
        Discover Movies
      </h1>

      <p className="mt-4 max-w-lg text-base text-gray-600 sm:text-lg">
        Search for movies, view details, and save your favorites to your watchlist.
      </p>

      <div className="mt-8 flex w-full justify-center">
        <SearchBar />
      </div>
    </main>
  );
}