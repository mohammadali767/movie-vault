import type { NextApiRequest, NextApiResponse } from "next";
import * as z from "zod";
import { fetchMovies } from "../../../data/tmdb";
import { genres } from "../../../data/genres";

// querySchema validates supported movie filters and limits requests to the first 500 pages
const querySchema = z.object({
    mode: z.enum([ "popular", "trending", "search" ]).default("search"),
    query: z.string().trim().max(200).default(""),
    genre: z.string().refine(g => g === "" || Object.hasOwn(genres, g)).default(""),
    year: z.string().regex(/^(|\d{4})$/).default(""),
    rating: z.enum([ "0", "8", "9" ]).default("0"),
    page: z.coerce.number().pipe(z.int().min(1).max(500)).default(1),
});

// handler validates movie filters and retrieves movies from the appropriate TMDB endpoint
export default async function handler(req: NextApiRequest, res: NextApiResponse){
    
    // only allow GET requests to this endpoint
    if (req.method !== "GET"){
        res.setHeader("Allow", "GET");
        return res.status(405).end();
    }

    // validate the query parameters before contacting TMDB
    const parsed = querySchema.safeParse(req.query);

    if (!parsed.success){
        return res.status(400).json({
            error: "Invalid movie filters"
        });
    }

    const { mode, query, genre, year, rating, page } = parsed.data;

    // params contains the query parameters sent to TMDB
    const params: Record<string, string> = {
        page: String(page),
        include_adult: "false"
    };

    try {
        // retrieve popular or trending movies without applying discovery filters
        if (mode === "popular" || mode === "trending"){
            const path = mode === "popular"
                ? "/movie/popular"
                : "/trending/movie/week";

            const data = await fetchMovies(path, params);

            return res.json(data);
        }

        // include the release year filter if one is selected
        if (year){
            params.primary_release_year = year;
        }

        // use the TMDB search endpoint when the user provides a title query
        if (query){
            params.query = query;

            const data = await fetchMovies("/search/movie", params);

            // TMDB title search does not support genre or rating filters directly
            // Apply these filters to the current page of search results
            const filteredMovies = data.movies.filter(movie => {
                const matchesGenre = !genre ||
                    movie.genre.split(", ").includes(genre);

                const matchesRating = movie.rating >= Number(rating);

                return matchesGenre && matchesRating;
            });

            // return the filtered movies while preserving the original pagination
            return res.json({
                ...data,
                movies: filteredMovies
            });
        }

        // use the discovery endpoint when no title query is provided
        // sort movies by popularity in descending order
        params.sort_by = "popularity.desc";

        // apply the minimum rating filter directly through TMDB
        params["vote_average.gte"] = rating;

        // convert the selected genre name into its corresponding TMDB genre ID
        if (genre){
            params.with_genres = String(genres[genre]);
        }

        const data = await fetchMovies("/discover/movie", params);

        return res.json(data);
    }
    catch (error){
        // log unexpected errors on the server for debugging
        console.error(error);

        // return a 502 response when movie data cannot be retrieved
        return res.status(502).json({
            error: "Unable to load movies. Please try again"
        });
    }
}