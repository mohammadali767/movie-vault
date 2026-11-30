import React, { useState } from "react";
import type { Profile } from "../types";

type ProfileFormProps = {
  profile: Profile | null;
  onSave: (profile: Profile) => void;
}

// Note that for phase 1, we will not due much form validation
// form validation and auth would be implemented for subsequant phases

export default function ProfileForm({ profile, onSave, }: ProfileFormProps) {
    const [ name, setName ] = useState(profile?.name ?? "");
    const [ email, setEmail ] = useState(profile?.email ?? "");
    const [ message, setMessage ] = useState("");

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        if (!name.trim()) {
        return;
        }

        onSave({
            name: name.trim(),
            email: email.trim(),
        });

        setMessage("Profile saved.");
    }

  return (
    <form className="flex max-w-lg flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-2">
            Name
            <input type="text" value={name} required onChange={(event) => {
                    setName(event.target.value);
                    setMessage("");
            }} className="rounded-md border border-slate-600 bg-slate-900 p-3"/>
        </label>

        <label className="flex flex-col gap-2">
            Email
            <input type="email" value={email} required onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
            }} className="rounded-md border border-slate-600 bg-slate-900 p-3"/>
        </label>

        <button type="submit" className="rounded-lg bg-amber-400 px-4 py-3 font-bold text-slate-900 hover:bg-amber-300">
            { profile ? "Update profile" : "Create profile" }
        </button>

        <p role="status">
            {message}
        </p>
    </form>
  );
}
