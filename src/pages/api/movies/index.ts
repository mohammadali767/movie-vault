import type { NextApiRequest, NextApiResponse } from "next";
import * as z from "zod";
import { fetchMovies } from "../../../data/tmdb";
import { genres } from "../../../data/genres";

const querySchema = z.object({
    mode: z.enum([ "popular", "trending", "search" ]).default("search"),
    query: z.string().trim().max(200).default(""),
    genre: z.string().refine(g => g === "" || Object.hasOwn(genres, g)).default(""),
    year: z.string().regex(/^(|\d{4})$/).default(""),
    rating: z.enum([ "0", "8", "9" ]).default("0"),
    page: z.coerce.number().pipe(z.int().min(1).max(500)).default(1),
});

export default async function handler(req: NextApiRequest, res: NextApiResponse){
    if (req.method !== "GET"){
        res.setHeader("Allow", "GET");
        return res.status(405).end();
    }

    const parsed = querySchema.safeParse(req.query);

    if (!parsed.success){
        return res.status(400).json({
            error: "Invalid movie filters"
        });
    }

    const { mode, query, genre, year, rating, page } = parsed.data;

    const params: Record<string, string> = {
        page: String(page),
        include_adult: "false"
    };

    try {
        if (mode === "popular" || mode === "trending"){
            const path = mode === "popular" ? "/movie/popular" : "/trending/movie/week";

            const data = await fetchMovies(path, params);

            return res.json(data);
        }

        if (year){
            params.primary_release_year = year;
        }

        if (query){
            params.query = query;

            const data = await fetchMovies("/search/movie", params);

            // TMDB title search does not support genre or rating filters directly.
            const filteredMovies = data.movies.filter(movie => {
                const matchesGenre = !genre || movie.genre.split(", ").includes(genre);

                const matchesRating = movie.rating >= Number(rating);

                return matchesGenre && matchesRating;
            });

            return res.json({
                ...data,
                movies: filteredMovies
            });
        }

        params.sort_by = "popularity.desc";

        params["vote_average.gte"] = rating;

        if (genre){
            params.with_genres = String(genres[genre]);
        }

        const data = await fetchMovies("/discover/movie", params);

        return res.json(data);
    }
    catch (error){
        console.error(error);

        return res.status(502).json({
            error: "Unable to load movies. Please try again"
        });
    }
}