import { useEffect, useState } from "react";
import type { Movie, WatchlistProps } from "@/types/index";
import { getMovies } from "@/data/movieService";
import MovieGrid from "@/components/MovieGrid";
import RequestStatus from "@/components/RequestStatus";

type MovieSectionProps = Pick<WatchlistProps, "savedIds" | "onToggle"> & {
    mode: "featured" | "topRated";
    title: string;
};

export default function MovieSection({ mode, title, savedIds, onToggle }: MovieSectionProps){

    const [ movies, setMovies ] = useState<Movie[]>([]);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState("");
    const [ attempt, setAttempt ] = useState(0);

    // load a small homepage collection and cancel outdated requests
    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setError("");

        getMovies(mode, controller.signal).then(data => {
            if (!controller.signal.aborted){
                setMovies(data);
            }

        }).catch(error => {
            if (!controller.signal.aborted){
                setError(error.message);
            }

        }).finally(() => {
            if (!controller.signal.aborted){
                setLoading(false);
            }
        });

        return () => controller.abort();

    }, [ mode, attempt ]);

    return (
        <section className="space-y-4">
            <h2 className="text-xl font-semibold">
                { title }
            </h2>

            <RequestStatus loading={ loading } error={ error } onRetry={ () => setAttempt(n => n + 1) }/>

            { !loading && !error && (
                <MovieGrid movies={ movies } savedIds={ savedIds } onToggle={ onToggle }/>
            ) }
        </section>
    );
}
