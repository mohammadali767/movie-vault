import type { AppProps } from "next/app";
import type { Profile } from "../types";
import { useEffect, useState } from "react";
import { getMovies } from "../data/movieService";
import Layout from "../components/Layout";
import "../styles/globals.css";

export default function App({ Component, pageProps }: AppProps){
    const [ savedIds, setSavedIds ] = useState<number[]>([]); // used to save movie ids
    const [ profile, setProfile ] = useState<Profile | null>(null);
    const [ ready, setReady ] = useState(false);

    // load saved data when the application starts
    useEffect(() => {
      try {
        const storedData = localStorage.getItem("movie-vault");

        if (storedData) {
          const stored = JSON.parse(storedData);
          
          // we have to be careful of malformed data
          if (Array.isArray(stored.savedIds)) {
              const validIds = stored.savedIds.filter((id: unknown): id is number =>
                typeof id === "number" && getMovies().some(movie => movie.id === id)
              );

              setSavedIds([...new Set<number>(validIds)]);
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
    }, [ready, savedIds, profile]);

    const toggleMovie = (id: number) => {
      setSavedIds(previousIds => {
        if (previousIds.includes(id)) {
          return previousIds.filter(movieId => movieId !== id);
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
        {
          ready ? (
            <Component{...pageProps} savedIds={savedIds} onToggle={toggleMovie} profile={profile} 
            onSaveProfile={setProfile} onDeleteAccount={deleteAccount}/>
          ) : (
            <p>
              Loading your collection...
            </p>
          )
        }
      </Layout>
    );
}
