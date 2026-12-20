import React, { useState } from "react";
import { profileSchema } from "@/data/validation";
import type { Profile } from "@/types/index";

type ProfileFormProps = {
    profile: Profile | null;
    onSave: (profile: Profile) => string | null;
}

export default function ProfileForm({ profile, onSave }: ProfileFormProps){
    const [ name, setName ] = useState(profile?.name ?? "");
    const [ email, setEmail ] = useState(profile?.email ?? "");
    const [ message, setMessage ] = useState("");

    
    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        // validate input before asking the parent to update the active account

        const result = profileSchema.safeParse({ name, email });
        if (!result.success) {
            setMessage(result.error.issues[0].message);
            return;
        }

        const error = onSave(result.data);

        setMessage(error ?? "Profile saved");
    }

    return (
        <form className="flex max-w-lg flex-col gap-4" onSubmit={ handleSubmit }>
            <label className="flex flex-col gap-2">
                Name

                <input type="text" value={ name } required className="rounded-md border border-slate-600
                bg-slate-900 p-3 focus:border-amber-400 focus:outline-none" onChange={ event => {
                    setName(event.target.value);
                    setMessage("");
                } }/>
            </label>

            <label className="flex flex-col gap-2">
                Email

                <input type="email"  value={ email } required className="rounded-md border border-slate-600
                bg-slate-900 p-3 focus:border-amber-400 focus:outline-none" onChange={ event => {
                    setEmail(event.target.value);
                    setMessage("");
                } }/>
            </label>

            <button type="submit" className="cursor-pointer rounded-lg bg-amber-400 px-4 py-3
            font-bold text-slate-900 hover:bg-amber-300">
                { profile ? "Update profile" : "Create profile" }
            </button>

            <p role="status">
                { message }
            </p>
        </form>
    );
}
