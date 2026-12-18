//4
//htmlfor relie le texte à sa case
//pas oublier de changer le movie en ce qu'il faut pour l'examen sinon regarder le reste
type Props = {
  action: (formData: FormData) => void;
  movie?: {
    title: string;
    director: string;
    rating: number;
    review: string;
  };
};

const inputClass =
  "rounded border border-gray-300 p-2 focus:border-blue-500 focus:outline-none";
const labelClass = "text-sm font-medium";

export function MovieForm({ action, movie }: Props) {
  return (
    // action={action} → au clic sur Enregistrer, appelle la fonction reçue
    <form
      action={action}
      className="flex max-w-md flex-col gap-3 rounded-lg border bg-white p-6 shadow-sm"
    >
      <label htmlFor="title" className={labelClass}>
        Titre
      </label>
      <input
        id="title"
        name="title"
        defaultValue={movie?.title}
        required
        className={inputClass}
      />

      <label htmlFor="director" className={labelClass}>
        Réalisateur
      </label>
      <input
        id="director"
        name="director"
        defaultValue={movie?.director}
        required
        className={inputClass}
      />

      <label htmlFor="rating" className={labelClass}>
        Note (1 à 5)
      </label>
      <input
        id="rating"
        name="rating"
        type="number"
        min="1"
        max="5"
        defaultValue={movie?.rating}
        required
        className={inputClass}
      />

      <label htmlFor="review" className={labelClass}>
        Avis
      </label>
      <textarea
        id="review"
        name="review"
        defaultValue={movie?.review}
        required
        rows={5}
        className={inputClass}
      />

      <button
        type="submit"
        className="rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700"
      >
        Enregistrer
      </button>
    </form>
  );
}
