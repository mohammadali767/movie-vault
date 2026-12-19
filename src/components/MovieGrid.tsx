import type { Movie, WatchlistProps } from "../types";
import MovieCard from "./MovieCard";

type MovieGridProps = Pick<WatchlistProps, 'savedIds' | 'onToggle'> & {
  movies: Movie[];
}

export default function MovieGrid({ movies, savedIds, onToggle, }: MovieGridProps) {
    if (movies.length === 0) {
        return <p role="status">No movies found.</p>;
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} saved={savedIds.includes(movie.id)} onToggle={onToggle}/>
            ))}
        </div>
    );
}
