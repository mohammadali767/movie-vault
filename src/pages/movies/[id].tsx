import type { WatchlistProps, Movie } from "../../types";
import { useEffect, useState } from "react";
import RequestStatus from "../../components/RequestStatus";
import { useRouter } from "next/router";
import Link from "next/link";
import { getMovieById } from "../../data/movieService";
import MoviePoster from "../../components/MoviePoster";
import WatchlistButton from "../../components/WatchlistButton";

export default function MovieDetails({ savedIds, onToggle }: WatchlistProps){
    const router = useRouter();

    const [ movie, setMovie ] = useState<Movie | null>(null);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState("");
    const [ attempt, setAttempt ] = useState(0);

    const id = router.query.id;

    // wait for the dynamic route and cancel stale detail requests on navigation
    useEffect(() => {
        if (!router.isReady){
            return;
        }
        const controller = new AbortController();

        setLoading(true);
        setError("");
        setMovie(null);

        if (typeof id !== "string"){
            setLoading(false);
            return;

        }

        getMovieById(id, controller.signal).then(data => {
            if (!controller.signal.aborted){
                setMovie(data);
            }
        }).catch(error => {
            if (!controller.signal.aborted && error.message !== "Movie not found"){
                setError(error.message);
            }
        }).finally(() => {
            if (!controller.signal.aborted){
                setLoading(false);
            }
        });

        return () => controller.abort();

    }, [ router.isReady, id, attempt ]);

    if (loading || error){
        return (
            <RequestStatus loading={ loading } error={ error } onRetry={ () => setAttempt(n => n + 1) }/>
        );
    }

    // a missing movie is shown separately from a network or validation error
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
                <MoviePoster movie={ movie }/>

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                        { movie.title }
                    </h1>

                    <p>
                        { movie.year ?? "Unknown year" } · { movie.genre }
                    </p>

                    <p className="text-amber-400">
                        ★ { movie.rating.toFixed(1) }
                    </p>

                    <h2 className="text-xl font-semibold">
                        Overview
                    </h2>

                    <p>
                        { movie.overview }
                    </p>

                    <WatchlistButton saved={ saved } onToggle={ () => onToggle(movie) }/>
                </div>
            </section>
        </>
    );
}
