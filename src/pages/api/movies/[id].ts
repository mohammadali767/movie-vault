import type { NextApiRequest, NextApiResponse } from "next";
import * as z from "zod";
import { movies } from "../../../data/movies";

// handler validates the movie ID and retrieves the corresponding movie from the local catalog
export default function handler(req: NextApiRequest, res: NextApiResponse){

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

    // find the movie matching the validated ID
    const movie = movies.find(movie => movie.id === id.data);

    // return a 404 response if the movie does not exist in the local catalog
    if (!movie){
        return res.status(404).json({
            error: "Movie not found"
        });
    }

    return res.json(movie);
}
