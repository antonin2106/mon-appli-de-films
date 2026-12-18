//7

import { MovieForm } from "@/app/components/MovieForm";
import { PageTitle } from "@/app/components/PageTitle";
import { addMovie } from "@/lib/movies";

export default function NewMoviePage() {
  return (
    <div className="P-4">
      <PageTitle>Ajouter un film</PageTitle>
      <MovieForm action={addMovie} />
    </div>
  );
}
// juste la page pour l'ajout de film donc montre le form
