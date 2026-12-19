import type { WatchlistProps } from "../../types";
import { useRouter } from "next/router";
import Link from "next/link";
import { getMovieById } from "../../data/movieService";
import MoviePoster from "../../components/MoviePoster";
import WatchlistButton from "../../components/WatchlistButton";

export default function MovieDetails({ savedIds, onToggle }: WatchlistProps){
    const router = useRouter();

    if (!router.isReady) {
        return <p className="text-xl"> Loading... </p>;
    }

    const movieId = router.query.id;

    const movie = getMovieById(movieId);

    if (!movie) {
        return (
            <>
                <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                    Movie not found
                </h1>

                <Link href="/discover" className="text-amber-400 hover:underline">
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
                <MoviePoster movie={movie}/>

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

                    <WatchlistButton saved={saved} onToggle={() => onToggle(movie.id)}/>
                </div>
            </section>
        </>
    );
}
