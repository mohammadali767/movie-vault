
// This module consists of common types used by the whole app

export type Movie = {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
  overview: string;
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

export type WatchlistProps = {
  savedIds: number[];
  onToggle: (id: number) => void;
};

export type AccountProps = {
  profile: Profile | null;
  onSaveProfile: (profile: Profile) => void;
  onDeleteAccount: () => void;
};

export type SharedPageProps = WatchlistProps & AccountProps;
