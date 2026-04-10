import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Movie } from "../types/movie";
import { MovieCard } from "../components/MovieCard";
import { SearchBar } from "../components/SearchBar";

export const CataloguePage = () => {
    const [search, setSearch] = useState("");
     const [genre, setGenre] = useState("");

     const { data: movies, isLoading , isError } = useQuery({
        queryKey: ["movies", search, genre],
        queryFn: () => {
            const parametre = new URLSearchParams();
            if (search) {
                parametre.set("search", search);
            }
            if (genre) {
                parametre.set("genre", genre);
            }
            return fetch(`/api/movies?${parametre.toString()}`).then((res) => res.json());
        }
     });

     return(
        <div>
           <h1 className="text-2xl font-bold mb-6">Bienvenue chez Moi ! :</h1>
            <h1 className="text-2xl font-bold mb-6">Ma sélection :</h1>
            <SearchBar onSearch={setSearch} onGenreChange={setGenre} />


            {isLoading && <p>Bouge pas arrive ...</p>}
            {isError && <p>Il y a probleme CHEF -_-.</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {movies?.map((movie: Movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
     );
}
       