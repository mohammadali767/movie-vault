import type { NextApiRequest, NextApiResponse } from "next";
import * as z from "zod"
import { fetchMovie, TmdbError } from "../../../data/tmdb";

export default async function handler(req: NextApiRequest, res: NextApiResponse){
    if (req.method !== "GET"){
        res.setHeader("Allow", "GET");
        return res.status(405).end();
    }

    const id = z.string().regex(/^\d+$/).transform((value) => Number(value)).pipe(
        z.number().int().positive()
    ).safeParse(req.query.id);

    if (!id.success){
        return res.status(404).json({
            error: "Movie not found"
        });
    }

    try {
        const movie = await fetchMovie(id.data);

        return res.json(movie);
    }
    catch (error){
        if (error instanceof TmdbError && error.status === 404){
            return res.status(404).json({
                error: "Movie not found"
            });
        }

        console.error(error);

        return res.status(502).json({
            error: "Unable to load movie. Please try again."
        });
    }
}
