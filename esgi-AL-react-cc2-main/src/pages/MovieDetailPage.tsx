import { useParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";
import type { Movie } from "../types/movie";

export const MovieDetailPage = () => {
    const { id } = useParams();
    const queryClient = useQueryClient();

    const { data: movie, isLoading,isError } = useQuery<Movie>({
        queryKey: ["movie", id],
        queryFn: () => fetch(`/api/movies/${id}`).then((res) => res.json() as Promise<Movie>),
    });

    const mutation = useMutation({
        mutationFn: () => fetch(`/api/movies/${id}/toggle-watched`, { method: "POST" }),
        onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["movie", id] });
        },
    });

    if (isError || !movie) return <div>Erreur</div>;

    return (
    <>
    <div className="max-w-2xl mx-auto">
      <img src={movie.imageUrl} alt={movie.title} className="w-full h-64 object-cover rounded-lg" />
      <h1 className="text-3xl font-bold mt-4">{movie.title}</h1>
      <p className="text-gray-600 mt-1">{movie.director} · {movie.year} · {movie.genre}</p>
      <p className="text-gray-700 mt-4">{movie.description}</p>
      <button
        onClick={() => mutation.mutate()}
        className={`mt-4 px-4 py-2 rounded-lg text-white ${movie.watched ? "bg-gray-500" : "bg-green-600"}`}
      >
        {movie.watched ? "Marquer comme non vu" : "Tu la deja mate"}
      </button>
    </div>
    </>
  );
};