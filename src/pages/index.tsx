import type { WatchlistProps } from "../types";
import Link from "next/link";
import MovieGrid from "../components/MovieGrid";
import PageSection from "../components/PageSection";
import { getMovies } from "../data/movieService";

export default function Home({ savedIds, onToggle }: WatchlistProps){

    const featuredMovies = getMovies().slice(0, 3);

    return (
        <>
          <PageSection>
            <PageSection.Header>
              <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                  Discover your next favorite movie.
              </h1>
            </PageSection.Header>

            <PageSection.Body>
              <p>
                  Explore films and build your personal movie collection.
              </p>

              <div>
                <Link href="/discover" className="inline-block rounded-lg bg-amber-400 px-4 py-2.5 
                font-bold text-slate-900 hover:bg-amber-300">
                  Explore movies
                </Link>
              </div>
            </PageSection.Body>
          </PageSection>

          <h2 className="text-xl font-semibold">
            Featured movies
          </h2>

          <MovieGrid movies={featuredMovies} savedIds={savedIds} onToggle={onToggle}/>
        </>
    );
}
