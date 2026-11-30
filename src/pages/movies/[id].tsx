import type { WatchlistProps } from "../../types";
import { useRouter } from "next/router";
import Link from "next/link";
import { movies } from "../../data/movies";

export default function MovieDetails({ savedIds, onToggle, }: WatchlistProps) {
    const router = useRouter();

    if (!router.isReady) {
        // TODO: display a proper spinner loader here
        return <p>Loading...</p>;
    }

    const movieId = router.query.id;

    const movie = movies.find((movie) => String(movie.id) === movieId);

    if (!movie) {
        return (
            <>
                <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                Movie not found
                </h1>

                <Link href="/discover">
                Back to discover
                </Link>
            </>
        );
    }

    const saved = savedIds.includes(movie.id);

    return (
        <>
            <Link href="/discover" className="hover:text-amber-400">
                Back to discover
            </Link>

            <section className="mt-6 grid gap-8 md:grid-cols-[1fr_2fr]">
                <div className="flex min-h-56 flex-col items-center 
                justify-center gap-3 bg-linear-to-br from-slate-600 to-slate-900 p-6 text-center">
                    <span className="text-sm tracking-[0.3em] text-slate-300">
                        FILM
                    </span>

                    <strong className="text-2xl">
                        {movie.title}
                    </strong>
                </div>

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                        {movie.title}
                    </h1>

                    <p>
                        {movie.year} · {movie.genre}
                    </p>

                    <p className="text-amber-400">
                        ★ {movie.rating.toFixed(1)}
                    </p>

                    <h2 className="text-xl font-semibold">
                        Overview
                    </h2>

                    <p>
                        {movie.overview}
                    </p>

                    <button type="button" onClick={() => onToggle(movie.id)} className="rounded-lg bg-amber-400 px-4 py-2.5
                    font-bold text-slate-900 hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-amber-400">
                        {saved ? "Remove from watchlist" : "+ Watchlist"}
                    </button>
                </div>
            </section>
        </>
    );
}