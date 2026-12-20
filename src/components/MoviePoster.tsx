import type { Movie } from "@/types/index";

type MoviePosterProps = {
    movie: Movie;
}

// MoviePoster displays the movie title, release year and genres on a gradient background
export default function MoviePoster({ movie }: MoviePosterProps){
    return (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3
            bg-linear-to-br from-slate-600 to-slate-900 p-6 text-center">

            <span className="text-xs font-semibold tracking-[0.3em] text-amber-300">
                MOVIE VAULT · { movie.year ?? "Unknown year" }
            </span>

            <strong className="text-2xl">
                { movie.title }
            </strong>

            <span className="text-sm text-slate-300">
                { movie.genre }
            </span>
        </div>
    );
}
