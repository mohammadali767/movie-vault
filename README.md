# Movie Vault — Phase 2

## Project Overview

Movie Vault is a responsive web application that allows users to discover movies, search and filter movies, view movie details, manage a personal watchlist, and manage their profile

Phase 2 focuses on routing, reusable components, responsive styling, and state management

The application currently uses mock movie data and Local Storage. External movie API integration is planned for Phase 3

## Technologies

- Next.js (Pages Router)
- React
- TypeScript
- Tailwind CSS
- Browser Local Storage

## Installation and Running the Application

Install the project dependencies:

`npm install`

Start the development server:

`npm run dev`

## Application Routes

| Route | Description |
|---|---|
| `/` | Displays the homepage and featured movies. |
| `/discover` | Allows users to search and filter movies. |
| `/movies/[id]` | Displays information about a specific movie using dynamic routing. |
| `/watchlist` | Displays movies saved by the user. |
| `/account` | Allows users to create, update, and delete their local profile. |

Next.js Link components are used for navigation between pages.

## Components

| Component | Description |
|---|---|
| Layout | Provides the shared application structure containing the navigation bar, main content, and footer. |
| Navbar | Displays navigation links, highlights the active route, and displays the number of saved movies. |
| Footer | Displays the shared application footer. |
| MovieCard | Displays information about an individual movie and its watchlist action. |
| MovieGrid | Displays a responsive grid of movie cards and handles empty results. |
| MoviePoster | Displays a reusable placeholder for a movie poster. |
| MovieFilters | Provides search, genre, release year, and rating filters. |
| WatchlistButton | Allows users to add or remove movies using conditional styling. |
| ProfileForm | Allows users to create and update their profile information. |
| PageSection | A compound component used to organize page sections into headers and bodies. |
| ConfirmDialog | Displays a confirmation dialog before deleting the user's profile and saved movies. |

## State Management

The application uses React's useState and useEffect hooks for state management.

The main application state is managed inside the `_app.tsx` file.

The shared state includes:

- savedIds: An array containing the IDs of saved movies.
- profile: An object containing the user's name and email.
- ready: A Boolean indicating whether the stored data has been loaded.

Shared state and callback functions are passed to individual pages through props.

The Discover page maintains its own filter state. The ProfileForm component maintains its form inputs and feedback messages. The Account page maintains the state of the confirmation dialog.

When users add or remove a movie, the watchlist and navigation counter update automatically.

## Data Persistence

The application uses browser Local Storage instead of a relational database for simplicity.

Profile information and saved movie IDs are stored using the `movie-vault` key.

When the application starts, previously saved data is loaded from Local Storage. Whenever the profile or watchlist changes, the updated data is saved.

Deleting the local profile also clears the saved movies.

For Phase 2, we did not implement server-side user accounts or secure account authentication. Additionally, the application currently does not have a sign-in mechanism. Whenever the user loads the application, their saved information is automatically loaded without requiring them to sign in. We may change this in Phase 3.

## Data and API Integration Preparation

For phase 2, the application uses mock movie data from `src/data/movies.ts`.

The `src/data/movieService.ts` file contains the following functions:

- getMovies(): Returns all available movies.
- getMovieById(): Returns a movie matching the provided ID.
- searchMovies(): Returns movies matching the current search and filter criteria.

These functions separate data access from the user interface and prepare the application for future API integration.

## Styling

The application uses Tailwind CSS for all styling
