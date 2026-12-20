import type { Movie } from "../types";
import Link from "next/link";
import MoviePoster from "@/components/MoviePoster";
import WatchlistButton from "@/components/WatchlistButton";

type MovieCardProps = {
    movie: Movie;
    saved: boolean;
    onToggle: (movie: Movie) => void;
}

// MovieCard displays a movie summary and pass watchlist actions back to the shared state
export default function MovieCard({ movie, saved, onToggle }: MovieCardProps){
    return (
        <article className="flex flex-col overflow-hidden rounded-xl border border-slate-700
        bg-slate-800 transition-colors hover:border-amber-400">

            <Link href={ `/movies/${movie.id}` }>
                <MoviePoster movie={ movie }/>
            </Link>

            <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="text-xl font-semibold">
                    <Link href={ `/movies/${movie.id}` } className="hover:text-amber-400">
                        { movie.title }
                    </Link>
                </h2>

                <p className="text-slate-300">
                    { movie.year ?? "Unknown year" } · { movie.genre }
                </p>

                <p className="text-amber-400">
                    ★ { movie.rating.toFixed(1) }
                </p>

                <div className="mt-auto pt-2">
                    <WatchlistButton saved={ saved } onToggle={ () => onToggle(movie) }/>
                </div>
            </div>
        </article>
    );
}
