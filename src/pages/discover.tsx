import type { WatchlistProps, Filters, Movie } from "../types";
import { useEffect, useState } from "react";
import { searchMovies } from "../data/movieService";
import { genres } from "../data/genres";
import MovieFilters from "../components/MovieFilters";
import MovieGrid from "../components/MovieGrid";
import RequestStatus from "../components/RequestStatus";

const currentYear = new Date().getFullYear();

const years = Array.from(
    { length: currentYear - 1879 },
    (_, i) => currentYear - i
);

export default function Discover({ savedIds, onToggle }: WatchlistProps){
    const [ filters, setFilters ] = useState<Filters>({
        query: "",
        genre: "",
        year: "",
        rating: "0"
    });

    const [ page, setPage ] = useState(1);
    const [ totalPages, setTotalPages ] = useState(0);
    const [ movies, setMovies ] = useState<Movie[]>([]);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState("");
    const [ attempt, setAttempt ] = useState(0);

    // debounce filter changes and cancel requests when the search or page changes
    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setError("");

        const timer = setTimeout(() => {
            searchMovies(filters, page, controller.signal).then(data => {
                if (controller.signal.aborted){
                    return;
                }
                setMovies(data.movies);

                setTotalPages(data.totalPages);
            }).catch(error => {
                if (!controller.signal.aborted){
                    setError(error.message);
                }
            }).finally(() => {
                if (!controller.signal.aborted){
                    setLoading(false);
                }
            });
        }, 400);

        // clear pending timers and prevent outdated results from updating state
        return () => {
            clearTimeout(timer);
            controller.abort();
        };

    }, [ filters, page, attempt ]);

    // handleFilterChange updates the filters and resets the results to the first page
    function handleFilterChange(value: Filters){
        setFilters(value);
        setPage(1);
    }

    // retry increments the attempt counter to repeat the request with the same filters
    function retry(){
        setAttempt(previous => previous + 1);
    }

    // showFilterNotice indicates whether genre or rating filters are applied to title search results
    const showFilterNotice = filters.query.trim() && (filters.genre || filters.rating !== "0");

    return (
        <>
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                Discover movies
            </h1>

            <MovieFilters filters={ filters } genres={ Object.keys(genres).sort() }
                years={ years } onChange={ handleFilterChange }
            />

            <RequestStatus loading={ loading } error={ error }
                onRetry={ retry }
            />

            {
                !loading && !error && (
                    <>
                        <p role="status">
                            { movies.length } movies on this page
                        </p>

                        {
                            showFilterNotice && (
                                <p className="text-sm text-slate-400">
                                    Genre and rating filters apply to each
                                    page of title search results. Other pages
                                    may contain matches.
                                </p>
                            )
                        }

                        <MovieGrid movies={ movies } savedIds={ savedIds } onToggle={ onToggle }/>

                        {
                            totalPages > 1 && (
                                <nav aria-label="Result pages"
                                    className="flex flex-wrap items-center gap-4"
                                >
                                    <button className="rounded-lg border border-amber-400 px-4 py-2 disabled:opacity-40"
                                    disabled={ page <= 1 } onClick={ () => setPage(p => p - 1) }>
                                        Previous
                                    </button>

                                    <span>
                                        Page { page } of { totalPages }
                                    </span>

                                    <button className="rounded-lg border border-amber-400 px-4 py-2 disabled:opacity-40"
                                    disabled={ page >= totalPages } onClick={ () => setPage(p => p + 1) }>
                                        Next
                                    </button>
                                </nav>
                            )
                        }
                    </>
                )
            }
        </>
    );
}
