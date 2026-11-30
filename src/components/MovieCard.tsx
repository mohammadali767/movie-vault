import type { Movie } from '../types';
import Link from 'next/link';

type MovieCardProps = { 
    movie: Movie; 
    saved: boolean; 
    onToggle: (id: number) => void;
}

export default function MovieCard({ movie, saved, onToggle }: MovieCardProps){
    return (
        <article className="overflow-hidden rounded-xl bg-slate-800">
            <Link href={`/movies/${movie.id}`} className="flex min-h-56 flex-col items-center justify-center gap-3 bg-linear-to-br from-slate-600 to-slate-900 p-6 text-center">
                <span className="text-sm tracking-[0.3em] text-slate-300">
                    FILM
                </span>
                <strong className="text-2xl">
                    {movie.title}
                </strong>
            </Link>
            <div className="space-y-3 p-5">
                <h2 className="text-xl font-semibold">
                    <Link href={`/movies/${movie.id}`}>
                    {movie.title}
                    </Link>
                </h2>
                <p className="text-slate-300">
                    {movie.year} · {movie.genre}
                </p>
                <p className="text-amber-400">
                    ★ {movie.rating.toFixed(1)}
                </p>
                <button className="rounded-lg bg-amber-400 px-4 py-2.5 font-bold text-slate-900 
                hover:bg-amber-300 afocus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" 
                onClick={()=> onToggle(movie.id)}>
                    {saved?'Remove from watchlist':'+ Watchlist'}
                </button>
            </div>
        </article>
    )
}
