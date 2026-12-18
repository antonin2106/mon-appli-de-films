//8
//page qui montre les caractéristiques de chaque film
//pas oublier de changer le nom des fonctions

import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/app/components/PageTitle";
import { deleteMovie, getMovie } from "@/lib/movies";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await getMovie(Number(id));
  if (!movie) notFound();

  return (
    <article className="rounded-lg border bg-white p-6 shadow-sm">
      <PageTitle>{movie.title}</PageTitle>
      <p className="text-sm text-gray-500">{movie.director}</p>
      <p className="font-medium text-yellow-600">{movie.rating}/5</p>
      <p className="text-sm text-gray-500">
        {movie.createdAt.toLocaleDateString("fr-BE")}
      </p>
      <p className="my-4 whitespace-pre-line">{movie.review}</p>

      <div className="flex gap-2">
        <Link
          href={`/movies/${movie.id}/edit`}
          className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
        >
          Modifier
        </Link>
        <form action={deleteMovie.bind(null, movie.id)}>
          <button
            type="submit"
            className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  );
}
