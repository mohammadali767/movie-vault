import * as z from "zod"

export const emailSchema = z.email({ error: "Please enter a valid email" });

export const profileSchema = z.object({
    name: z.string().trim().min(1, { error: "Please enter your name" }).max(100),
    email: emailSchema,
});

export const movieSchema = z.object({
    id: z.number().int().positive(),
    title: z.string(),
    genre: z.string(),
    year: z.int().nullable(),
    rating: z.number().gte(0).lte(10),
    overview: z.string(),
    posterPath: z.string().regex(/^\/[\w.-]+$/).nullable(),
});

export const storageSchema = z.object({
    accounts: z.array(
        z.object({
            ...profileSchema.shape,
            movies: z.array(movieSchema),
        }),
    ),
    activeEmail: emailSchema.nullable(),
});

export const pageSchema = z.object({
    movies: z.array(movieSchema),
    totalPages: z.int().nonnegative(),
});
