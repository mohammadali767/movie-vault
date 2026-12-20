import type { AppProps } from "next/app";
import type { Movie, Profile, LocalAccount } from "@/types/index";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { profileSchema, storageSchema, emailSchema } from "@/data/validation";
import Layout from "@/components/Layout";
import "@/styles/globals.css";

// LocalData represents the accounts and active session stored in the browser
type LocalData = {
    accounts: LocalAccount[];
    activeEmail: string | null
};

// default application data when no local accounts exist
const emptyData: LocalData = {
    accounts: [],
    activeEmail: null
};

// the key used to store application data in Local Storage
const storageKey = "movie-vault-v3";

// App manages shared application state and passes it to individual pages
export default function App({ Component, pageProps }: AppProps){
    const [ data, setData ] = useState<LocalData>(emptyData);
    const [ ready, setReady ] = useState(false);
    const [ storageError, setStorageError ] = useState("");
    const router = useRouter();

    // load and validate previously saved data when the application starts
    useEffect(() => {
        try {
            const stored = localStorage.getItem(storageKey);

            if (stored){
                const result = storageSchema.safeParse(JSON.parse(stored));

                if (!result.success){
                    throw new Error("Invalid local data");
                }

                setData(result.data);
            }
            else {
                // migrate the Phase 2 profile if no Phase 3 data exists
                const old = localStorage.getItem("movie-vault");

                if (old){
                    const profile = profileSchema.safeParse(
                        JSON.parse(old).profile
                    );

                    // create a local account without retaining the old mock movie IDs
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
        catch (error){
            console.error(error);

            // prevent existing data from being overwritten if loading fails
            setStorageError(
                "Unable to read local data. Existing stored data will not be overwritten"
            );
        }
        finally {
            // indicate that the application has finished loading local data
            setReady(true);
        }
    }, []);

    // save application data whenever it changes after initialization
    useEffect(() => {
        // prevent saving before initialization or after a storage error
        if (!ready || storageError){
            return;
        }

        try {
            localStorage.setItem(storageKey, JSON.stringify(data));

            // remove the old Phase 2 data after successfully saving Phase 3 data
            localStorage.removeItem("movie-vault");
        }
        catch (error){
            console.error(error);

            setStorageError(
                "Unable to save local data. Changes may be lost after refreshing"
            );
        }
    }, [ data, ready, storageError ]);

    // find the account associated with the active session
    const account = data.accounts.find(a => a.email === data.activeEmail);

    // derive the profile and watchlist information from the active account
    const profile = account ? { name: account.name, email: account.email } : null;
    const savedMovies = account?.movies ?? [];
    const savedIds = savedMovies.map(movie => movie.id);

    // register validates the profile, creates a new local account and signs the user in
    const register = (profile: Profile) => {
        const result = profileSchema.safeParse(profile);

        if (!result.success){
            return result.error.issues[0].message;
        }

        // check whether an account with the same email already exists
        const accountExists = data.accounts.some(
            account => account.email === result.data.email
        );

        if (accountExists){
            return "An account with this email already exists";
        }

        // create the account with an initially empty watchlist
        const newAccount = {
            ...result.data,
            movies: [],
        };

        // add the new account and set it as the active account
        setData(previous => ({
            accounts: [
                ...previous.accounts, newAccount
            ],
            activeEmail: newAccount.email,
        }));

        return null;
    }

    // signIn selects an existing local account without password authentication
    const signIn = (email: string) => {
        const result = emailSchema.safeParse(email);

        if (!result.success){
            return "No local account matches this email";
        }

        // check whether the provided email belongs to an existing account
        const accountExists = data.accounts.some(
            account => account.email === result.data
        );

        if (!accountExists){
            return "No local account matches this email";
        }

        // set the selected account as the active account
        setData(previous => ({
            ...previous,
            activeEmail: result.data,
        }));

        return null;
    }

    // signOut clears the active session without deleting the account or its watchlist
    const signOut = () => {
        setData(previous => ({
            ...previous,
            activeEmail: null,
        }));
    }

    // saveProfile validates and updates the active account's profile information
    const saveProfile = (profile: Profile) => {
        const result = profileSchema.safeParse(profile);

        if (!result.success){
            return result.error.issues[0].message;
        }

        if (!account){
            return "Sign in first";
        }

        // prevent the user from changing their email to one used by another account
        const emailExists = data.accounts.some(a =>
            a.email !== account.email &&
            a.email === result.data.email
        );

        if (emailExists){
            return "This email is already in use";
        }

        setData(previous => {
            // update the active account while keeping other accounts unchanged
            const updatedAccounts = previous.accounts.map(a => {
                if (a.email === account.email){
                    return {
                        ...a,
                        ...result.data,
                    };
                }

                return a;
            });

            // update the active email in case the user changed their email address
            return {
                activeEmail: result.data.email,
                accounts: updatedAccounts,
            };
        });

        return null;
    }

    // toggleMovie adds or removes a movie from the active account's watchlist
    const toggleMovie = (movie: Movie) => {
        // prevent watchlist changes before local data has finished loading
        if (!ready){
            return;
        }

        // redirect signed-out users to the account page
        if (!account){
            router.push("/account");
            return;
        }

        setData(previous => {
            // only modify the watchlist belonging to the active account
            const updatedAccounts = previous.accounts.map(a => {
                if (a.email !== previous.activeEmail){
                    return a;
                }

                // check whether the movie is already in the watchlist
                const movieExists = a.movies.some(
                    m => m.id === movie.id
                );

                let updatedMovies: Movie[];

                if (movieExists){
                    // remove the movie if it is already saved
                    updatedMovies = a.movies.filter(m => m.id !== movie.id);
                }
                else {
                    // Add the movie if it is not already saved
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

    // deleteAccount removes the active account and its watchlist and clears the session
    const deleteAccount = () => {
        setData(previous => {
            return {
                activeEmail: null,
                accounts: previous.accounts.filter(
                    a => a.email !== previous.activeEmail
                )
            }
        });
    }

    // render the current page inside the shared application layout
    return (
        <Layout savedCount={ savedIds.length }>
            {
                storageError && (
                    <p role="alert" className="text-red-300">
                        { storageError }
                    </p>
                )
            }

            <Component { ...pageProps } savedIds={ savedIds }
                savedMovies={ savedMovies } profile={ profile } ready={ ready }
                onToggle={ toggleMovie } onSaveProfile={ saveProfile }
                onRegister={ register } onSignIn={ signIn }
                onSignOut={ signOut } onDeleteAccount={ deleteAccount }
            />
        </Layout>
    );
}
