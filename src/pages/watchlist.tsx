import type { WatchlistProps } from "../types";
import Link from "next/link";
import MovieGrid from "../components/MovieGrid";
import { getMovies } from "../data/movieService";

export default function Watchlist({ savedIds, onToggle }: WatchlistProps){

    const savedMovies = getMovies().filter(movie =>
        savedIds.includes(movie.id)
    );

    return (
        <>
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                My watchlist
            </h1>

            <p>
                {savedMovies.length} saved movies
            </p>

            {
                savedMovies.length > 0 ? (
                    <MovieGrid movies={savedMovies} savedIds={savedIds} onToggle={onToggle}/>
                ) : (
                    <p>
                        Your watchlist is empty.{" "}

                        <Link href="/discover" className="text-amber-400 hover:underline">
                            Discover movies
                        </Link>

                        {" "}to add some.
                    </p>
                )
            }
        </>
    );
}