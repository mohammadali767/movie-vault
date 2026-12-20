import type { AppProps } from "next/app";
import type { Movie, Profile, LocalAccount } from "../types";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { profileSchema, storageSchema, emailSchema } from "../data/validation";
import Layout from "../components/Layout";
import "../styles/globals.css";

type LocalData = { 
    accounts: LocalAccount[]; activeEmail: string | null 
};

const emptyData: LocalData = { 
    accounts: [], activeEmail: null 
};

const storageKey = 'movie-vault-v3';

export default function App({ Component, pageProps }: AppProps){
    const [ data, setData ] = useState<LocalData>(emptyData);
    const [ ready, setReady ] = useState(false);
    const [ storageError, setStorageError ] = useState('');
    const router = useRouter();

    useEffect(() => {
        try {
            const stored = localStorage.getItem(storageKey);

            if (stored) {
                const result = storageSchema.safeParse(JSON.parse(stored));

                if (!result.success){
                    throw new Error("Invalid local data");
                }

                setData(result.data);
            } else {
                const old = localStorage.getItem("movie-vault");

                if (old) {
                    const profile = profileSchema.safeParse(JSON.parse(old).profile);

                    if (profile.success){ 
                        setData({ 
                            accounts: [
                                { 
                                    ...profile.data, 
                                    movies: [] 
                                }
                            ], 
                            activeEmail: null 
                        });
                    }
                }
            }
        } 
        catch (error) {
            console.error(error);

            setStorageError("Unable to read local data. Existing stored data will not be overwritten");
        } 
        finally { 
            setReady(true); 
        }
    }, []);

    useEffect(() => {
        if (!ready || storageError){
            return;
        }
        try {
            localStorage.setItem(storageKey, JSON.stringify(data));
            // the legacy data is no longer needed after successful migration
            localStorage.removeItem("movie-vault");
        }
        catch (error) {
            console.error(error);
            
            setStorageError("Unable to save local data. Changes may be lost after refreshing");
        }
    }, [ data, ready, storageError ]);

    const account = data.accounts.find(a => a.email === data.activeEmail);
    const profile = account ? { name: account.name, email: account.email } : null;
    const savedMovies = account?.movies ?? [];
    const savedIds = savedMovies.map(movie => movie.id);

    const register = (profile: Profile) => {
        const result = profileSchema.safeParse(profile);

        if (!result.success){
            return result.error.issues[0].message;
        }

        const accountExists = data.accounts.some(
            account => account.email === result.data.email
        );

        if (accountExists){
            return "An account with this email already exists";
        }

        const newAccount = {
            ...result.data,
            movies: [],
        };

        setData(previous => ({
            accounts: [
                ...previous.accounts, newAccount
            ],
            activeEmail: newAccount.email,
        }));

        return null;
    }

    const signIn = (email: string) => {
        const result = emailSchema.safeParse(email);

        if (!result.success){
            return "No local account matches this email";
        }

        const accountExists = data.accounts.some(
            account => account.email === result.data
        );

        if (!accountExists){
            return "No local account matches this email";
        }

        setData(previous => ({
            ...previous,
            activeEmail: result.data,
        }));

        return null;
    }

    const signOut = () => {
        setData(previous => ({
            ...previous,
            activeEmail: null,
        }));
    }

    const saveProfile = (profile: Profile) => {
        const result = profileSchema.safeParse(profile);

        if (!result.success){
            return result.error.issues[0].message;
        }

        if (!account){
            return "Sign in first";
        }

        const emailExists = data.accounts.some(a =>
            a.email !== account.email &&
            a.email === result.data.email
        );

        if (emailExists){
            return "This email is already in use";
        }

        setData(previous => {
            const updatedAccounts = previous.accounts.map(a => {
                if (a.email === account.email){
                    return {
                        ...a,
                        ...result.data,
                    };
                }

                return a;
            });

            return {
                activeEmail: result.data.email,
                accounts: updatedAccounts,
            };
        });

        return null;
    }

    const toggleMovie = (movie: Movie) => {
        if (!ready){
            return;
        }

        if (!account){
            router.push("/account");
            return;
        }

        setData(previous => {
            const updatedAccounts = previous.accounts.map(a => {
                if (a.email !== previous.activeEmail){
                    return a;
                }

                const movieExists = a.movies.some(
                    m => m.id === movie.id
                );

                let updatedMovies: Movie[];

                if (movieExists){
                    updatedMovies = a.movies.filter(m => m.id !== movie.id);
                }
                else {
                    updatedMovies = [
                        ...a.movies, movie
                    ];
                }

                return {
                    ...a,
                    movies: updatedMovies,
                };
            });

            return {
                ...previous,
                accounts: updatedAccounts,
            };
        });
    }

    const deleteAccount = () => {
        setData(previous => {
            return { 
                activeEmail: null, 
                accounts: previous.accounts.filter(a => a.email !== previous.activeEmail) 
            }
        });
    }

    return (
        <Layout savedCount={savedIds.length}>
            {storageError && (
                <p role="alert" className="text-red-300">
                    { storageError }
                </p>
            )}
            
            <Component {...pageProps} savedIds={savedIds} savedMovies={savedMovies} onToggle={toggleMovie}
            profile={profile} ready={ready} onSaveProfile={saveProfile} onRegister={register}
            onSignIn={signIn} onSignOut={signOut} onDeleteAccount={deleteAccount}/>
        </Layout>
    );
}
