//6

// async → la page attend les données de la base AVANT de s'afficher (Server Component)
import Link from "next/link";
import { PageTitle } from "@/app/components/PageTitle";
import { getMovies } from "@/lib/movies";

export default async function Home() {
  const movies = await getMovies();

  return (
    <div>
      <PageTitle>Mes Films</PageTitle>
      <Link
        href="/movies/new"
        className="inline-block rounded bg-blue-600 px-3 py-1 font-medium text-white hover:bg-blue-700"
      >
        Ajouter un film
      </Link>
      <ul className="mt-6 flex flex-col gap-4">
        {movies.map((movie) => (
          <li
            key={movie.id}
            className="rounded-lg border bg-white p-4 shadow-sm hover:shadow-md"
          >
            <Link
              href={`/movies/${movie.id}`}
              className="text-lg font-semibold text-blue-700 hover:underline"
            >
              {movie.title}
            </Link>
            <p className="text-sm text-gray-500">{movie.director}</p>
            <p className="font-medium text-yellow-600">{movie.rating}/5</p>
            <p className="text-sm text-gray-500">
              {movie.createdAt.toLocaleDateString("fr-BE")}
            </p>
            <p className="mt-2">{movie.review.slice(0, 60)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
