import type { AppProps } from "next/app";
import type { Profile } from "../types";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  const [ savedIds, setSavedIds ] = useState<number[]>([]);
  const [ profile, setProfile ] = useState<Profile | null>(null);
  const [ ready, setReady ] = useState(false);

  // load saved data when the application starts
  useEffect(() => {
    // for phase 1 we will use localStorage as the database
    try {
      const storedData = localStorage.getItem("movie-vault");

      if (storedData) {
        const stored = JSON.parse(storedData);

	// we have to be careful of malformed data

        if (Array.isArray(stored.savedIds)) {
          const validIds = stored.savedIds.filter((id: unknown): id is number => typeof id === "number");
          setSavedIds(validIds);
        }

        if (typeof stored.profile?.name === "string" && typeof stored.profile?.email === "string") {
          setProfile({
            name: stored.profile.name,
            email: stored.profile.email,
          });
        }
      }
    } 
    catch (error) {
      console.error("Failed to load saved data:", error);
    } 
    finally {
      setReady(true);
    }
  }, []);

  // save data whenever the watchlist or profile changes
  useEffect(() => {
    // for phase 1 we will use localStorage as the database

    if (!ready) {
      return;
    }

    try {
      const data = {
        savedIds,
        profile,
      };

      localStorage.setItem("movie-vault", JSON.stringify(data));
    } 
    catch (error) {
      console.error("Failed to save data:", error);
    }
  }, [ ready, savedIds, profile ]);

  const toggleMovie = (id: number) => {
    setSavedIds((previousIds) => {
      if (previousIds.includes(id)) {
        return previousIds.filter((movieId) => movieId !== id);
      }
      return [...previousIds, id];
    });
  }

  const deleteAccount = () => {
    setProfile(null);
    setSavedIds([]);
  }

  return (
    <Layout savedCount={savedIds.length}>
      <Component {...pageProps} savedIds={savedIds} onToggle={toggleMovie} 
      profile={profile} onSaveProfile={setProfile} onDeleteAccount={deleteAccount}/>
    </Layout>
  );
}
