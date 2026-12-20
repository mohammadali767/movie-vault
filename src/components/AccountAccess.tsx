import { useState, type SubmitEvent } from "react";
import type { AccountProps } from "@/types/index";

type AccountAccessProps = Pick<AccountProps, "onRegister" | "onSignIn">;

export default function AccountAccess({ onRegister, onSignIn }: AccountAccessProps){
    const [ registering, setRegistering ] = useState(false);
    const [ name, setName ] = useState("");
    const [ email, setEmail ] = useState("");
    const [ message, setMessage ] = useState("");

    function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        // both modes use the callbacks provided by the shared application state

        let result: string | null;

        if (registering){
            result = onRegister({ name, email });
        }
        else {
            result = onSignIn(email);
        }

        setMessage(result ?? "");
    }

    function toggleRegistering(){
        setRegistering(previous => !previous);
        setMessage("");
    }

    return (
        <form className="flex max-w-lg flex-col gap-4" onSubmit={ handleSubmit }>
            <h2 className="text-xl font-semibold">
                { registering ? "Create local account" : "Sign in locally" }
            </h2>

            {
                registering && (
                    <label className="flex flex-col gap-2">
                        Name

                        <input type="text" required value={ name }
                            className="rounded-md border border-slate-600 bg-slate-900 p-3"
                            onChange={ e => setName(e.target.value) }
                        />
                    </label>
                )
            }

            <label className="flex flex-col gap-2">
                Email

                <input type="email" required value={ email } className="rounded-md border
                border-slate-600 bg-slate-900 p-3" onChange={ e => setEmail(e.target.value) }/>
            </label>

            <button type="submit" className="rounded-lg bg-amber-400 p-3 font-bold text-slate-900">
                { registering ? "Register" : "Sign in" }
            </button>

            <button type="button" className="text-left text-amber-400 hover:underline" onClick={ toggleRegistering }>
                {
                    registering ? "Already have a local account? Sign in" : "Create a local account"
                }
            </button>

            <p>
                { message }
            </p>
        </form>
    );
}
