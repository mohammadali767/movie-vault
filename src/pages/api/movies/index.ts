import type { NextApiRequest, NextApiResponse } from "next";
import * as z from "zod";
import { movies } from "../../../data/movies";
import { genres } from "../../../data/genres";

// pageSize defines the maximum number of movies displayed on each results page
const pageSize = 12;

// collectionSize defines the number of movies displayed in each homepage section
const collectionSize = 6;

// querySchema validates supported movie filters and pagination parameters
const querySchema = z.object({
    mode: z.enum([ "featured", "topRated", "search" ]).default("search"),
    query: z.string().trim().max(200).default(""),
    genre: z.string().refine(g => g === "" || genres.includes(g)).default(""),
    year: z.string().regex(/^(|\d{4})$/).default(""),
    rating: z.enum([ "0", "8", "9" ]).default("0"),
    page: z.coerce.number().pipe(z.int().min(1).max(500)).default(1),
});

// handler validates the request and retrieves movies from the local catalog
export default function handler(req: NextApiRequest, res: NextApiResponse){

    // only allow GET requests to this endpoint
    if (req.method !== "GET"){
        res.setHeader("Allow", "GET");
        return res.status(405).end();
    }

    // validate the query parameters before processing the request
    const parsed = querySchema.safeParse(req.query);

    if (!parsed.success){
        return res.status(400).json({
            error: "Invalid movie filters"
        });
    }

    const { mode, query, genre, year, rating, page } = parsed.data;

    // return the first movies in the catalog as the featured collection
    if (mode === "featured"){
        return res.json({
            movies: movies.slice(0, collectionSize),
            totalPages: 1
        });
    }

    // return the highest-rated movies without modifying the original catalog
    if (mode === "topRated"){
        const topRatedMovies = [ ...movies ].sort(
            (a, b) => b.rating - a.rating
        ).slice(0, collectionSize);

        return res.json({
            movies: topRatedMovies,
            totalPages: 1
        });
    }

    // convert the search query to lowercase for case-insensitive matching
    const searchQuery = query.toLowerCase();

    // apply all selected filters to the entire movie catalog
    const filteredMovies = movies.filter(movie => {
        const searchableText = `${movie.title} ${movie.overview}`.toLowerCase();

        const matchesQuery = searchableText.includes(searchQuery);

        const matchesGenre = !genre ||
            movie.genre.split(", ").includes(genre);

        const matchesYear = !year || movie.year === Number(year);

        const matchesRating = movie.rating >= Number(rating);

        return matchesQuery && matchesGenre &&
            matchesYear && matchesRating;
    });

    // calculate the total number of pages based on the filtered results
    const totalPages = Math.ceil(filteredMovies.length / pageSize);

    // calculate the starting and ending indices of the requested page
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    // return the movies belonging to the requested page
    return res.json({
        movies: filteredMovies.slice(start, end),
        totalPages
    });
}
