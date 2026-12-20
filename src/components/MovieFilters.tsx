import type { Filters } from "@/types/index";

type MovieFiltersProps = {
    filters: Filters;
    onChange: (filters: Filters) => void;
    genres: string[];
    years: number[];
}

export default function MovieFilters({ filters, onChange, genres, years }: MovieFiltersProps){

    // keep inputs controlled and change only the selected filter
    
    const update = (key: keyof Filters, value: string) => {
        onChange({
            ...filters,
            [key]: value,
        });
    }

    return (
        <div className="flex flex-wrap items-end gap-3 rounded-xl bg-slate-800 p-5">
            <label className="flex min-w-0 basis-full flex-col gap-1.5 sm:min-w-48 sm:basis-auto sm:flex-2">
                Search

                <input type="search" maxLength={ 200 } placeholder="Search movies..." value={ filters.query }
                className="w-full min-w-0 rounded-md border border-slate-600 bg-slate-900
                p-2.5 text-slate-100 focus:border-amber-400 focus:outline-none"
                onChange={ e => update("query", e.target.value) } />
            </label>

            <label className="flex min-w-32 flex-1 flex-col gap-1.5">
                Genre

                <select value={ filters.genre } className="w-full min-w-0 rounded-md border border-slate-600
                bg-slate-900  p-2.5 text-slate-100 focus:border-amber-400 focus:outline-none"
                onChange={ e => update("genre", e.target.value) }>
                    <option value="">
                        All genres
                    </option>

                    {
                        genres.map(g =>
                            <option key={ g }>
                                { g }
                            </option>
                        )
                    }
                </select>
            </label>

            <label className="flex min-w-32 flex-1 flex-col gap-1.5">
                Release year

                <select value={ filters.year } className="w-full min-w-0 rounded-md border border-slate-600
                bg-slate-900 p-2.5 text-slate-100 focus:border-amber-400 focus:outline-none"
                onChange={ e => update("year", e.target.value) }>
                    <option value="">
                        All years
                    </option>

                    {
                        years.map(y =>
                            <option key={ y }>
                                { y }
                            </option>
                        )
                    }
                </select>
            </label>

            <label className="flex min-w-32 flex-1 flex-col gap-1.5">
                Minimum rating

                <select value={ filters.rating } className="w-full min-w-0 rounded-md border border-slate-600
                bg-slate-900 p-2.5 text-slate-100 focus:border-amber-400 focus:outline-none"
                onChange={ e => update("rating", e.target.value) }>
                    <option value="0">
                        Any rating
                    </option>

                    <option value="8">
                        8+
                    </option>

                    <option value="9">
                        9+
                    </option>
                </select>
            </label>

            <button type="button" className="cursor-pointer rounded-lg bg-amber-400 px-4 py-2.5 font-bold
            text-slate-900 hover:bg-amber-300" onClick={ () => {
                onChange({
                    query: "",
                    genre: "",
                    year: "",
                    rating: "0",
                })
            } }>
                Reset
            </button>
        </div>
    );
}
