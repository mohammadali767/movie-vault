# Movie Vault — Phase 3

## Project Overview

Movie Vault is a responsive web application that allows users to discover anime titles, search and filter the catalog, view individual title details, manage a personal watchlist, and manage their local accounts.

Phase 3 focuses on finalizing the application functionality, implementing API routes, improving state management, introducing data validation, and applying performance optimization techniques.

The application uses a local dataset of 30 anime titles and browser Local Storage for account and watchlist persistence.

## Technologies

- Next.js (Pages Router)
- React
- TypeScript
- Tailwind CSS
- Zod
- Browser Local Storage
- Next.js API Routes

## Installation and Running the Application

Install the project dependencies:

`npm install`

Start the development server:

`npm run dev`

No API keys, environment variables, external databases, or additional service accounts are required.

## Application Routes

| Route | Description |
|---|---|
| `/` | Displays the homepage, featured movies, and top-rated movies |
| `/discover` | Allows users to search and filter the movie catalog |
| `/movies/[id]` | Displays information about a specific movie using dynamic routing |
| `/watchlist` | Displays movies saved by the active user |
| `/account` | Allows users to register, sign in, sign out, update their profile, and delete their account |

Next.js Link components are used for navigation between pages.

## Components

| Component | Description |
|---|---|
| Layout | Provides the shared application structure containing the navigation bar, main content, and footer |
| Navbar | Displays navigation links, highlights the active route, and displays the number of saved movies |
| Footer | Displays the shared application footer |
| MovieCard | Displays information about an individual movie and its watchlist action |
| MovieGrid | Displays a responsive grid of movie cards and handles empty results |
| MoviePoster | Displays the movie title, release year, and genres on a gradient background |
| MovieFilters | Provides search, genre, release year, and minimum rating filters |
| MovieSection | Retrieves and displays a collection of featured or top-rated movies |
| WatchlistButton | Allows users to add or remove movies using conditional styling |
| ProfileForm | Allows users to update their profile information |
| AccountAccess | Provides forms for local account registration and sign-in |
| PageSection | A compound component used to organize page sections into headers and bodies |
| ConfirmDialog | Displays a confirmation dialog before deleting an account |
| RequestStatus | Displays loading states, error messages, and retry options |

## State Management

The application uses React's `useState` and `useEffect` hooks for state management.

The main application state is managed inside the `_app.tsx` file.

The shared state includes:

- `data`: Contains all registered local accounts and the email address of the active account
- `ready`: Indicates whether the stored data has finished loading
- `storageError`: Contains an error message if reading or writing Local Storage fails

The active profile, saved movies, and saved movie IDs are derived from the active account.

Shared state and callback functions are passed to individual pages through props.

Individual pages and components also maintain their own local state. For example, the Discover page manages filters, pagination, loading states, and error messages. The AccountAccess and ProfileForm components manage their form inputs and validation feedback.

When users add or remove a movie, their watchlist and the navigation counter update automatically.

## Account Management

The application supports the following account management features:

- Local account registration
- Sign-in using an existing email address
- Sign-out
- Profile updates
- Duplicate email prevention
- Account deletion with confirmation
- Individual watchlists for each account

Users can browse the movie catalog without signing in. However, they must sign in to save movies to their personal watchlist.

The application uses simulated local authentication rather than secure server-side authentication. Users sign in using their registered email address without a password.

This approach was chosen for simplicity and is intended for educational purposes only.

## Data Persistence

The application uses browser Local Storage instead of a relational database for simplicity.

Account information, saved movies, and the active email address are stored using the `movie-vault-v3` key.

When the application starts, previously saved data is retrieved and validated using Zod. Whenever the application state changes, the updated data is saved to Local Storage.

Each account maintains its own watchlist. Signing out does not remove the user's saved movies.

Deleting an account permanently removes that account and its associated watchlist from Local Storage without affecting other accounts.

Since Local Storage is specific to the browser, account information and watchlists are not shared across different browsers or devices.

## Movie Data and API Integration

The original project proposal included integration with an external movie API. During Phase 3, we initially planned to use The Movie Database (TMDB) API.

However, we decided not to use TMDB because its API registration process requested more personal and application-related information than we were comfortable providing simply to obtain an API key for an educational project.

Instead, we decided to use a local mock dataset and implement our own API endpoints using Next.js API Routes.

The dataset is located in `src/data/movies.ts` and contains 30 anime titles with the following information:

- Unique ID
- Title
- Genres
- Release year
- Rating
- Overview

The ratings are illustrative values used for demonstration purposes rather than live ratings from an external provider.

Available genres are dynamically extracted from the dataset in `src/data/genres.ts`.

Although the application does not communicate with an external movie API, it still demonstrates client-server communication, asynchronous HTTP requests, API routing, request and response validation, error handling, filtering, and pagination.

## API Endpoints

The application provides two internal API routes:

| Endpoint | Description |
|---|---|
| `/api/movies` | Retrieves movie collections and supports search, filtering, and pagination |
| `/api/movies/[id]` | Retrieves an individual movie using its unique ID |

Example API requests:

| Request | Description |
|---|---|
| `/api/movies?mode=featured` | Retrieves featured movies |
| `/api/movies?mode=topRated` | Retrieves the highest-rated movies |
| `/api/movies?query=Naruto` | Searches movies by keyword |
| `/api/movies?genre=Action` | Filters movies by genre |
| `/api/movies?year=2019` | Filters movies by release year |
| `/api/movies?rating=9` | Retrieves movies with a minimum rating of 9 |
| `/api/movies?genre=Action&rating=8` | Applies multiple filters |
| `/api/movies?page=2` | Retrieves the second page of results |
| `/api/movies/1` | Retrieves the movie with ID 1 |

All selected filters are applied to the entire dataset before pagination.

The API endpoints validate incoming request parameters and return appropriate HTTP status codes for invalid requests, unsupported HTTP methods, and nonexistent movies.

## Movie Service

The `src/data/movieService.ts` file handles communication between the frontend and the internal API endpoints.

It contains the following functions:

- `getMovies()`: Retrieves and validates featured or top-rated movie collections
- `getMovieById()`: Retrieves and validates an individual movie
- `searchMovies()`: Retrieves movies matching the selected filters and page number

Separating data access from the user interface makes the application easier to maintain and allows the data source to be replaced in the future without significantly changing the frontend.

## Data Validation

The application uses Zod for data validation.

The shared validation schemas are defined in `src/data/validation.ts`.

These schemas include:

- `emailSchema`: Validates email addresses
- `profileSchema`: Validates registration and profile information
- `movieSchema`: Validates movie data
- `storageSchema`: Validates account and watchlist data retrieved from Local Storage
- `pageSchema`: Validates movie collection responses and pagination information

API routes also use Zod to validate incoming query parameters and movie IDs.

Validation helps prevent malformed data from being used throughout the application.

## Performance Optimization

Several techniques are used to improve application performance and user experience.

### Route-Based Code Splitting

Next.js automatically splits JavaScript bundles by route. This reduces the amount of JavaScript that needs to be loaded when navigating to individual pages.

### Search Debouncing

The Discover page waits 400 milliseconds after a filter or search input changes before sending an API request.

This prevents unnecessary requests while the user is typing.

### Request Cancellation

The application uses `AbortController` to cancel outdated movie requests when filters change or when users navigate away from a page.

This prevents outdated responses from replacing more recent results.

### Pagination

The movie catalog is divided into pages instead of displaying all matching movies at once.

Each results page contains a maximum of 12 movies, reducing the number of components rendered at the same time.

### Local Watchlist Data

Complete movie objects are stored in each user's watchlist rather than storing only movie IDs.

This allows the watchlist page to display saved movies without making additional API requests.

## Error Handling

The application handles several types of errors and unexpected situations, including:

- Invalid API request parameters
- Invalid or nonexistent movie IDs
- Failed API requests
- Invalid form inputs
- Duplicate account email addresses
- Invalid Local Storage data
- Local Storage read and write failures

Loading indicators and error messages are displayed when appropriate. Users can retry failed movie requests without refreshing the entire application.

## Styling

The application uses Tailwind CSS for all styling.

## Current Limitations

The application is intended as an educational project and has the following limitations:

- The movie catalog contains static mock data rather than live movie information
- Accounts do not use passwords or secure authentication
- Account information is stored locally rather than in a server-side database
- Account information and watchlists are not synchronized across devices
- Featured movies are selected from the local catalog rather than based on real-world popularity
