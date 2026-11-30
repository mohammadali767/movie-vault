import type { AccountProps } from "../types";
import ProfileForm from "../components/ProfileForm";

export default function Account({ profile, onSaveProfile, onDeleteAccount, }: AccountProps) {
    const handleDeleteAccount = () => {
        // TODO: add a dialog pop here instead of window.confirm
        const confirmed = window.confirm("Delete your local profile and watchlist?" );

        if (confirmed) {
            onDeleteAccount();
        }
    }

  const profileKey = profile ? `${profile.name}:${profile.email}` : "new";

  return (
    <>
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            My account
        </h1>

        <p>
            Manage your profile 
        </p>

        <ProfileForm key={profileKey} profile={profile} onSave={onSaveProfile} />

        {profile && (
            <section className="mt-8 space-y-3 border-t border-slate-600 pt-4">
                <h2 className="text-xl font-semibold">
                    Delete account
                </h2>

                <p>
                    This clears your local profile and saved movies.
                </p>

                <button type="button" onClick={handleDeleteAccount}
                className="rounded-lg bg-red-700 px-4 py-2.5 font-bold text-white hover:bg-red-600">
                    Delete account
                </button>
            </section>
        )}
    </>
  );
}
