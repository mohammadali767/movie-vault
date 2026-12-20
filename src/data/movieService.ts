import type { Filters } from "../types";
import { movieSchema, pageSchema } from "./validation";

// request sends a request to our own API routes instead of contacting TMDB directly
async function request(path: string, signal?: AbortSignal): Promise<unknown>{
    const response = await fetch(`/api/movies${path}`, { signal });

    // throw an error if the server returns an unsuccessful HTTP response
    if (!response.ok){
        const message = response.status === 404
            ? "Movie not found"
            : "Unable to load movies. Please try again";

        throw new Error(message);
    }

    return response.json();
}

// getMovies retrieves and validates a collection of popular or trending movies
export async function getMovies(mode: "popular" | "trending", signal?: AbortSignal){
    const data = await request(`?mode=${mode}`, signal);
    const validatedData = pageSchema.parse(data);

    return validatedData.movies;
}

// getMovieById retrieves and validates an individual movie using its ID
export async function getMovieById(id: string, signal?: AbortSignal){
    const data = await request(`/${encodeURIComponent(id)}`, signal);

    return movieSchema.parse(data);
}

// searchMovies retrieves movies matching the selected filters and page number
export async function searchMovies(filters: Filters, page: number, signal?: AbortSignal){
    // convert the filters and page number into URL query parameters
    const params = new URLSearchParams({
        ...filters,
        page: String(page)
    });

    const data = await request(`?${params}`, signal);

    // validate the response before returning it to the Discover page
    return pageSchema.parse(data);
}