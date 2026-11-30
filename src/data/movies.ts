
import type { Movie } from '../types';

// The following is mock data for phase 1
//
// For subsequant phases a real movie data api will be used

export const movies: Movie[] = [
    {
        id: 1,
        title: "Attack on Titan",
        genre: "Action",
        year: 2013,
        rating: 9.1,
        overview: "Humanity struggles to survive against giant creatures known as Titans while uncovering the mysteries of their world."
    },
    {
        id: 2,
        title: "Blue Lock",
        genre: "Sports",
        year: 2022,
        rating: 8.2,
        overview: "Young Japanese football players compete in an intense training program to become the world's greatest striker."
    },
    {
        id: 3,
        title: "Hunter x Hunter",
        genre: "Adventure",
        year: 2011,
        rating: 9.0,
        overview: "A young boy named Gon becomes a Hunter and embarks on a journey to find his father."
    },
    {
        id: 4,
        title: "One Piece",
        genre: "Adventure",
        year: 1999,
        rating: 9.0,
        overview: "Monkey D. Luffy and his pirate crew travel across the seas in search of a legendary treasure known as the One Piece."
    },
    {
        id: 5,
        title: "Naruto",
        genre: "Action",
        year: 2002,
        rating: 8.4,
        overview: "A young ninja named Naruto Uzumaki dreams of becoming the Hokage and earning the respect of his village."
    },
    {
        id: 6,
        title: "Fullmetal Alchemist: Brotherhood",
        genre: "Fantasy",
        year: 2009,
        rating: 9.1,
        overview: "Two brothers search for the Philosopher's Stone to restore their bodies after a failed alchemical experiment."
    }
];
