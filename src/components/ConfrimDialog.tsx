import { useEffect, useRef } from 'react';

type ConfirmDialogProps = {
    onCancel: () => void;
    onConfirm: () => void;
}

export default function ConfirmDialog({ onCancel, onConfirm }: ConfirmDialogProps){
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const element = dialog.current;

        element?.showModal();

        return () => {
            element?.close();
        }
    }, []);

    return (
        <dialog ref={dialog} onCancel={event => {
            event.preventDefault();
            onCancel();
        }} className="m-auto w-[90%] max-w-md rounded-xl border border-slate-600 bg-slate-800 
        p-6 text-slate-100 backdrop:bg-black/70">
            <h2 id="delete-title" className="text-xl font-bold">
                Delete local profile?
            </h2>

            <p className="my-4">
                Your profile and saved movies will be cleared from this
                browser. This cannot be undone.
            </p>

            <div className="flex flex-wrap justify-end gap-3">
                <button
                    type="button"
                    autoFocus
                    onClick={onCancel}
                    className="cursor-pointer rounded-lg border border-slate-500 px-4 py-2 hover:bg-slate-700"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={onConfirm}
                    className="cursor-pointer rounded-lg bg-red-700 px-4 py-2 font-bold hover:bg-red-600"
                >
                    Delete profile
                </button>
            </div>
        </dialog>
    );
}