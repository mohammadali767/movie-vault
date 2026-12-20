import type { Movie, WatchlistProps } from "@/types/index";
import MovieCard from "@/components/MovieCard";

type MovieGridProps = Pick<WatchlistProps, "savedIds" | "onToggle"> & {
  movies: Movie[];
}

// Reuse the same responsive grid for discovery, homepage and watchlist results
export default function MovieGrid({ movies, savedIds, onToggle, }: MovieGridProps) {
    if (movies.length === 0) {
        return <p role="status">No movies found.</p>;
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            { movies.map((movie) => (
                <MovieCard key={ movie.id } movie={ movie } saved={ savedIds.includes(movie.id) } onToggle={ onToggle }/>
            )) }
        </div>
    );
}
