import React, { useState } from "react";
import type { Profile } from "../types";

type ProfileFormProps = {
    profile: Profile | null;
    onSave: (profile: Profile) => void;
}

export default function ProfileForm({ profile, onSave }: ProfileFormProps){
    const [ name, setName ] = useState(profile?.name ?? "");
    const [ email, setEmail ] = useState(profile?.email ?? "");
    const [ message, setMessage ] = useState("");

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        if (!name.trim()) {
            setMessage("Please enter your name");
            return;
        }

        onSave({
            name: name.trim(),
            email: email.trim(),
        });

        setMessage("Profile saved");
    }

    return (
        <form className="flex max-w-lg flex-col gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2">
                Name

                <input type="text" value={name} required className="rounded-md border border-slate-600 bg-slate-900 p-3 
                focus:border-amber-400 focus:outline-none"onChange={event => {
                    setName(event.target.value);
                    setMessage("");
                }}/>
            </label>

            <label className="flex flex-col gap-2">
                Email

                <input type="email"  value={email} required className="rounded-md border border-slate-600 
                bg-slate-900 p-3 focus:border-amber-400 focus:outline-none" onChange={event => {
                    setEmail(event.target.value);
                    setMessage("");
                }}/>
            </label>

            <button type="submit"className="cursor-pointer rounded-lg bg-amber-400 px-4 py-3 
            font-bold text-slate-900 hover:bg-amber-300">
                {profile ? "Update profile" : "Create profile"}
            </button>

            <p>
                {message}
            </p>
        </form>
    );
}