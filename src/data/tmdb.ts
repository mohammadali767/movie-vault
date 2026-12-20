import * as z from "zod";
import type { Movie } from "../types";
import { movieSchema } from "./validation";
import { genres } from "./genres";

// rawMovie validates the original movie data returned by TMDB.
// It supports both individual movie details and movie collection responses
const rawMovie = z.object({
    id: z.int().positive(),
    title: z.string(),
    overview: z.string(),
    release_date: z.string().optional(),
    vote_average: z.number(),
    poster_path: z.string().nullable(),
    genre_ids: z.array(z.number()).optional(),
    genres: z.array(
        z.object({
            id: z.number(),
            name: z.string()
        })
    ).optional(),
});

// rawPage validates a collection of movies and its pagination information
const rawPage = z.object({
    results: z.array(rawMovie),
    total_pages: z.int().nonnegative()
});

// TmdbError represents an unsuccessful HTTP response from the TMDB API.
// It preserves the status code so API routes can handle different errors
export class TmdbError extends Error {
    constructor(public status: number){
        super(`Movie API returned ${status}`);
    }
}

// request sends an authenticated HTTP request to the TMDB API
// Requests run on the server to prevent exposing the API token to the browser
async function request(
    path: string, params: Record<string, string> = {}
): Promise<unknown>{
    const token = process.env.TMDB_READ_TOKEN;

    // ensure the API token is configured before sending a request
    if (!token){
        throw new Error("TMDB_READ_TOKEN is missing");
    }

    // construct the API URL with the provided query parameters
    const url = new URL(`https://api.themoviedb.org/3${path}`);
    url.search = new URLSearchParams({ language: "en-US", ...params }).toString();

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json"
        },
        signal: AbortSignal.timeout(10000), // cancel it if it exceeds 10 seconds
    });

    // preserve the HTTP status code when the request fails
    if (!response.ok){
        throw new TmdbError(response.status);
    }

    return response.json();
}

// normalize converts the original TMDB movie data into the application's Movie format
function normalize(raw: z.infer<typeof rawMovie>): Movie {

    // Movie details contain genre names while movie collections contain genre IDs.
    // Convert genre IDs into names when genre names are not directly available
    const names = raw.genres?.map(g => g.name) ?? Object.keys(genres).filter(
        g => raw.genre_ids?.includes(genres[g])
    );

    // Extract the release year from the release date
    const year = Number(raw.release_date?.slice(0, 4));

    // Validate the normalized movie before returning it.
    // Missing genres are represented as Unknown and missing release years as null.
    // Validation errors are propagated to the calling API route
    return movieSchema.parse({
        id: raw.id,
        title: raw.title,
        overview: raw.overview,
        genre: names.join(", ") || "Unknown",
        year: year > 0 ? year : null,
        rating: raw.vote_average,
        posterPath: raw.poster_path,
    });
}

// fetchMovie retrieves, validates and normalizes an individual movie using its TMDB ID
export async function fetchMovie(id: number){
    const movie = await request(`/movie/${id}`);
    const validatedMovie = rawMovie.parse(movie);

    return normalize(validatedMovie);
}

// fetchMovies retrieves and validates a movie collection from the specified TMDB endpoint
export async function fetchMovies(path: string, params: Record<string, string> = {}){
    const data = await request(path, params);
    const validatedData = rawPage.parse(data);

    // normalize every movie and limit pagination to the first 500 pages
    return {
        movies: validatedData.results.map(normalize),
        totalPages: Math.min(validatedData.total_pages, 500),
    };
}