import * as z from "zod";

// This module contains shared validation schemas for forms, stored data and API responses

// emailSchema validates email addresses and provides a custom validation error message
export const emailSchema = z.email({
    error: "Please enter a valid email"
});

// profileSchema validates the user's name and email during registration and profile updates
export const profileSchema = z.object({
    name: z.string().trim().min(1, {
        error: "Please enter your name"
    }).max(100),
    email: emailSchema,
});

// movieSchema validates normalized movie data used throughout the application.
// Missing release years and poster paths are represented by null.
// Movie ratings must be between 0 and 10
export const movieSchema = z.object({
    id: z.number().int().positive(),
    title: z.string(),
    genre: z.string(),
    year: z.int().nullable(),
    rating: z.number().gte(0).lte(10),
    overview: z.string(),
    posterPath: z.string().regex(/^\/[\w.-]+$/).nullable(),
});

// storageSchema validates account and session data retrieved from Local Storage.
// Each account contains its own profile information and saved movies.
// A null activeEmail indicates that the user is signed out
export const storageSchema = z.object({
    accounts: z.array(
        z.object({
            ...profileSchema.shape,
            movies: z.array(movieSchema),
        }),
    ),
    activeEmail: emailSchema.nullable(),
});

// pageSchema validates movie collection responses returned by our API endpoints.
// Each response contains a collection of movies and the total number of results pages
export const pageSchema = z.object({
    movies: z.array(movieSchema),
    totalPages: z.int().nonnegative(),
});
