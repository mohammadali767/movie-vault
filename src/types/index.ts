// This module contains common types used throughout the application

// Movie represents normalized movie data used by API responses, components and watchlists
export type Movie = {
    id: number;
    title: string;
    genre: string;
    year: number | null;
    rating: number;
    overview: string;
    posterPath: string | null;
};

// Filters represents the search and filtering criteria selected by the user
export type Filters = {
    query: string;
    genre: string;
    year: string;
    rating: string;
};

// Profile represents the user's basic account information
export type Profile = {
    name: string;
    email: string;
};

// LocalAccount extends Profile by including the user's personal watchlist
export type LocalAccount = Profile & {
    movies: Movie[]
};

// WatchlistProps defines the shared watchlist state and callback passed to pages
export type WatchlistProps = {
    savedIds: number[];
    savedMovies: Movie[];
    onToggle: (movie: Movie) => void;
};

// AccountProps defines the shared account state and account management callbacks
//
// Callbacks that perform validation return an error message or null on success
export type AccountProps = {
    profile: Profile | null;
    ready: boolean;
    onSaveProfile: (profile: Profile) => string | null;
    onRegister: (profile: Profile) => string | null;
    onSignIn: (email: string) => string | null;
    onSignOut: () => void;
    onDeleteAccount: () => void;
};

// SharedPageProps combines watchlist and account props passed down from App
export type SharedPageProps = WatchlistProps & AccountProps;
