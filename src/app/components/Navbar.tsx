//5
// les href/... donne l'endroit sur lequel on atterit en cliquant sur le bouton
import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-gray-900 text-white shadow">
      <nav className="mx-auto flex max-w-3xl items-center gap-6 p-4">
        <Link href="/" className="font-bold">
          Mes Films
        </Link>
        <Link href="/movies/new" className="text-gray-300 hover:text-white">
          Ajouter un film
        </Link>
      </nav>
    </header>
  );
}
