import type { WatchlistProps, Filters } from "../types";
import { useState } from "react";
import { getMovies, searchMovies } from "../data/movieService";
import MovieFilters from "../components/MovieFilters";
import MovieGrid from "../components/MovieGrid";

export default function Discover({ savedIds, onToggle }: WatchlistProps){

    const [filters, setFilters] = useState<Filters>({
        query: "",
        genre: "",
        year: "",
        rating: "0",
    });

    const movies = getMovies();

    const genres = [ ...new Set(movies.map(movie => movie.genre)), ].sort();

    const years = [ ...new Set(movies.map(movie => movie.year)), ].sort((a, b) => b - a);

    const filteredMovies = searchMovies(filters);

    return (
        <>
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                Discover movies
            </h1>

            <MovieFilters filters={filters} onChange={setFilters} genres={genres} years={years}/>

            <p role="status">
                {filteredMovies.length} movies found
            </p>

            <MovieGrid movies={filteredMovies} savedIds={savedIds} onToggle={onToggle}/>
        </>
    );
}