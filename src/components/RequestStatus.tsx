
type RequestStatusProps = {
    loading: boolean;
    error: string;
    onRetry: () => void
};

export default function RequestStatus({ loading, error, onRetry }: RequestStatusProps){
    
    // shows loading or error feedback and let the parent retry its request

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

            <button type="button" className="text-amber-400 hover:underline" onClick={ onRetry }>
                Try again
            </button>
        </div>
    );
}
