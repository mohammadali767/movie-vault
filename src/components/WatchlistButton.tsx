
type WatchlistButtonProps = {
    saved: boolean;
    onToggle: () => void;
}

export default function WatchlistButton({ saved, onToggle }: WatchlistButtonProps){
    return (
        <button type="button" onClick={onToggle} className={`cursor-pointer rounded-lg border border-amber-400 
        px-4 py-2.5 font-bold transition-colors ${saved ? "bg-transparent text-amber-400 hover:bg-slate-700" : 
        "bg-amber-400 text-slate-900 hover:bg-amber-300"}`}>
            {saved ? "Remove from watchlist" : "+ Watchlist"}
        </button>
    );
}
