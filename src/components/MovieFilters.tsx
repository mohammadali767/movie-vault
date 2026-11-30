import type { Filters } from '../types';

type MovieFiltersProps = { 
    filters: Filters; 
    onChange: (filters: Filters) => void; 
    genres: string[]; years: number[];
}

export default function MovieFilters({ filters,onChange,genres,years}: MovieFiltersProps){

    const update= (key: keyof Filters, value: string) => {
        onChange({ 
            ...filters,
            [key]:value,
        });
    }
    
    return (
        <div className="flex flex-wrap items-end gap-3 rounded-xl bg-slate-800 p-5">
            <label className="flex min-w-48 flex-2 flex-col gap-1.5">
                Search
                <input className="w-full min-w-0 rounded-md border border-slate-600 bg-slate-900 p-2.5 
                text-slate-100 focus:border-amber-400 focus:outline-none" type="search" placeholder="Search movies..." 
                value={filters.query}  onChange={e=>update('query',e.target.value)}/>
            </label>

            <label className="flex min-w-32 flex-1 flex-col gap-1.5">
                Genre
                <select className="w-full min-w-0 rounded-md border border-slate-600 
                bg-slate-900 p-2.5 text-slate-100 focus:border-amber-400 focus:outline-none" 
                value={filters.genre} onChange={e=>update('genre',e.target.value)}>
                    <option value="">
                        All genres
                    </option>
                    {
                        genres.map(g => 
                            <option key={g}>
                                {g}
                            </option>
                        )
                    }
                </select>
            </label>

            <label className="flex min-w-32 flex-1 flex-col gap-1.5">
                Release year
                <select className="w-full min-w-0 rounded-md border 
                border-slate-600 bg-slate-900 p-2.5 text-slate-100 
                focus:border-amber-400 focus:outline-none" 
                value={filters.year} onChange={ e => update('year',e.target.value)}>
                    <option value="">
                        All years
                    </option>
                    {
                        years.map(y=><option key={y}>{y}</option>)
                    }
                </select>
            </label>

            <label className="flex min-w-32 flex-1 flex-col gap-1.5">
                Minimum rating
                <select className="w-full min-w-0 rounded-md border border-slate-600 bg-slate-900 p-2.5 
                text-slate-100 focus:border-amber-400 focus:outline-none" 
                value={filters.rating} onChange={ e=> update('rating',e.target.value)}>
                    <option value="0">Any rating</option><option value="8">
                        8+
                    </option>
                    <option value="9">
                        9+
                    </option>
                </select>
            </label>

            <button className="rounded-lg bg-amber-400 px-4 py-2.5 font-bold 
            text-slate-900 hover:bg-amber-300 aria-pressed:bg-slate-600 
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" 
            onClick={()=> onChange({ query:"", genre:"", year:"", rating:"0" })}>
                Reset
            </button>
        </div>
    );
}
