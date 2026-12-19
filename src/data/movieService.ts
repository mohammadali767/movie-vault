import type { Filters } from '../types';
import { movies } from './movies';

// Note that the data source will be replaced by an external movie API in phase 3


// helper function that returns all the mock movies
export function getMovies(){
    return movies;
}

// helper function that returns a mock movie by id
export function getMovieById(id: string | string[] | undefined){
    return movies.find(movie => String(movie.id) === id);
}

// helper function that searches through the mock movies with the provided filters
export function searchMovies(filters: Filters){
    const query = filters.query.trim().toLowerCase();

    return movies.filter(movie => {

        // filter the movies based on the filters config

        const searchableText = `${movie.title} ${movie.overview}`.toLowerCase();

        const matchesQuery = searchableText.includes(query);

        const matchesGenre = filters.genre === "" || movie.genre === filters.genre;

        const matchesYear = filters.year === "" || movie.year === Number(filters.year);

        const matchesRating = movie.rating >= Number(filters.rating);

        return matchesQuery && matchesGenre && matchesYear && matchesRating;
    });
}