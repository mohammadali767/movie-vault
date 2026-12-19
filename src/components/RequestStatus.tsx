
type RequestStatusProps = { 
    loading: boolean; 
    error: string; 
    onRetry: () => void 
};

export default function RequestStatus({ loading, error, onRetry }: RequestStatusProps){
    
    if (loading){
         return (
            <p role="status">
                Loading movies...
            </p>
         );
    }

    if (!error){
        return null;
    }

    return (
        <div role="alert" className="space-y-3 rounded-lg border border-slate-700 p-4">
            <p>
                { error }
            </p>

            <button type="button" onClick={onRetry} className="text-amber-400 hover:underline">
                Try again
            </button>
        </div>
    );
}
