import type { NextApiRequest, NextApiResponse } from "next";
import * as z from "zod";
import { fetchMovie, TmdbError } from "../../../data/tmdb";

// handler validates the movie ID, retrieves the movie from TMDB and returns the response
export default async function handler(req: NextApiRequest, res: NextApiResponse){
    
    // only allow GET requests to this endpoint
    if (req.method !== "GET"){
        res.setHeader("Allow", "GET");
        return res.status(405).end();
    }

    // validate the movie ID and convert it into a positive integer
    const id = z.string().regex(/^\d+$/).transform((value) => Number(value)).pipe(
        z.int().positive()
    ).safeParse(req.query.id);

    // return a 404 response if the provided movie ID is invalid
    if (!id.success){
        return res.status(404).json({
            error: "Movie not found"
        });
    }

    try {
        // retrieve the movie using the validated ID
        const movie = await fetchMovie(id.data);

        return res.json(movie);
    }
    catch (error){
        // return a 404 response if the requested movie does not exist in TMDB
        if (error instanceof TmdbError && error.status === 404){
            return res.status(404).json({
                error: "Movie not found"
            });
        }

        // log unexpected errors on the server for debugging
        console.error(error);

        // return a 502 response when the movie cannot be retrieved
        return res.status(502).json({
            error: "Unable to load movie. Please try again."
        });
    }
}