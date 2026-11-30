import type { WatchlistProps, Filters } from "../types";
import { useState } from "react";
import { movies } from "../data/movies";
import MovieFilters from "../components/MovieFilters";
import MovieGrid from "../components/MovieGrid";

export default function Discover({ savedIds, onToggle, }: WatchlistProps) {
    const [filters, setFilters] = useState<Filters>({
        query: "",
        genre: "",
        year: "",
        rating: "0",
    });
    
    const genres = [ ...new Set(movies.map((movie) => movie.genre)), ].sort();

    const years = [ ...new Set(movies.map((movie) => movie.year)), ].sort((a, b) => b - a);

    const searchQuery = filters.query.trim().toLowerCase();

    const filteredMovies = movies.filter((movie) => {
        const searchableText = `${movie.title} ${movie.overview}`.toLowerCase();
        const matchesQuery = searchableText.includes(searchQuery);
        const matchesGenre = filters.genre === "" || movie.genre === filters.genre;
        const matchesYear = filters.year === "" || movie.year === Number(filters.year);
        const matchesRating = movie.rating >= Number(filters.rating);

        return (
            matchesQuery &&
            matchesGenre &&
            matchesYear &&
            matchesRating
        );
    });

    return (
        <>
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            Discover movies
        </h1>

        <MovieFilters filters={filters} onChange={setFilters} genres={genres}years={years}/>

        <p role="status">
            {filteredMovies.length} movies found
        </p>

        <MovieGrid movies={filteredMovies} savedIds={savedIds} onToggle={onToggle}/>
        </>
    );
}