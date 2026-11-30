import type { WatchlistProps } from "../types";
import Link from "next/link";
import MovieGrid from "../components/MovieGrid";
import { movies } from "../data/movies";

export default function Home({ savedIds, onToggle, }: WatchlistProps) {

  const featuredMovies = movies.slice(0, 3);

  return (
    <>
      <section className="mb-8 space-y-4 rounded-xl bg-slate-800 p-5 sm:p-8">
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
          Discover your next favorite movie.
        </h1>

        <p>
          Explore films and build your personal movie collection.
        </p>

        <Link href="/discover" className="inline-block rounded-lg bg-amber-400 px-4 py-2.5 font-bold text-slate-900 hover:bg-amber-300">
          Explore movies
        </Link>
      </section>

      <h2 className="text-xl font-semibold">
        Featured movies
      </h2>

      <MovieGrid movies={featuredMovies} savedIds={savedIds} onToggle={onToggle}/>
    </>
  );
}
