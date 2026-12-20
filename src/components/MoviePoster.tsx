import Image from "next/image";
import { useState } from "react";
import type { Movie } from "../types";

type MoviePosterProps = {
    movie: Movie;
}

export default function MoviePoster({ movie }: MoviePosterProps){
    const [ failedPath, setFailedPath ] = useState<string | null>(null); // track the failed image path

    // use optimized lazy-loaded images and fall back to text if unavailable
    if (movie.posterPath && failedPath !== movie.posterPath) {

        return (
            <Image src={ `https://image.tmdb.org/t/p/w780${movie.posterPath}` } alt={ `${movie.title} poster` }
            width={ 780 } height={ 1170 } sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
            className="aspect-[2/3] w-full object-cover" loading="lazy"
            onError={ () => setFailedPath(movie.posterPath) }/>
        );
    }

    return (
        <div className="flex aspect-[2/3] flex-col items-center justify-center gap-3 bg-linear-to-br
        from-slate-600 to-slate-900 p-6 text-center">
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
