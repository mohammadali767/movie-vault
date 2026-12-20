import { movies } from "./movies";

// genres contains all unique genre names available in the local movie catalog
export const genres = [
    ...new Set(
        movies.flatMap(movie => movie.genre.split(", "))
    )
].sort();
