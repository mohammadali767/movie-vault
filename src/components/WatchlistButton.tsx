type WatchlistButtonProps = {
    saved: boolean;
    onToggle: () => void;
}


export default function WatchlistButton({ saved, onToggle }: WatchlistButtonProps){
    // use the saved state to choose the label and styling of the watchlist action
    
    return (
        <button type="button" aria-pressed={ saved } className={ `cursor-pointer rounded-lg border border-amber-400
        px-4 py-2.5 font-bold transition-colors ${saved ? "bg-transparent text-amber-400 hover:bg-slate-700" :
        "bg-amber-400 text-slate-900 hover:bg-amber-300"}` } onClick={ onToggle }>
            { saved ? "Remove from watchlist" : "+ Watchlist" }
        </button>
    );
}
