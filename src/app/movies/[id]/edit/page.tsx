//9

import { notFound } from "next/navigation";
import { MovieForm } from "@/app/components/MovieForm";
import { PageTitle } from "@/app/components/PageTitle";
import { getMovie, updateMovie } from "@/lib/movies";

export default async function EditMoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = await getMovie(Number(id));
  if (!movie) notFound();

  return (
    <div>
      <PageTitle>Modifier le film</PageTitle>
      <MovieForm action={updateMovie.bind(null, movie.id)} movie={movie} />
    </div>
  );
}
