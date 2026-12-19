
// This module consists of common types used by the whole app

export type Movie = {
    id: number;
    title: string;
    genre: string;
    year: number | null;
    rating: number;
    overview: string;
    posterPath: string | null;
};

export type Filters = {
    query: string;
    genre: string;
    year: string;
    rating: string;
};

export type Profile = {
    name: string;
    email: string;
};

export type LocalAccount = Profile & { 
    movies: Movie[] 
};

export type WatchlistProps = {
    savedIds: number[];
    savedMovies: Movie[];
    onToggle: (movie: Movie) => void;
};

export type AccountProps = {
    profile: Profile | null;
    ready: boolean;
    onSaveProfile: (profile: Profile) => string | null;
    onRegister: (profile: Profile) => string | null;
    onSignIn: (email: string) => string | null;
    onSignOut: () => void;
    onDeleteAccount: () => void;
};

export type SharedPageProps = WatchlistProps & AccountProps;
