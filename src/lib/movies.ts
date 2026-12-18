//2

"use server";

import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { moviesTable } from "@/db/schema"; //ma table je dois la changer par le nom de la fonctione que j'ai mise dans le schema

export async function getMovies() {
  return db.select().from(moviesTable).orderBy(desc(moviesTable.createdAt));
}
export async function getMovie(id: number) {
  if (!Number.isInteger(id)) return undefined;
  const movies = await db
    .select()
    .from(moviesTable)
    .where(eq(moviesTable.id, id));
  return movies[0];
}

export async function addMovie(formData: FormData) {
  await db.insert(moviesTable).values({
    title: formData.get("title") as string,
    director: formData.get("director") as string,
    review: formData.get("review") as string,
    rating: Number(formData.get("rating")),
  });
  revalidatePath("/");
  redirect("/");
}
export async function updateMovie(id: number, formData: FormData) {
  await db
    .update(moviesTable)
    .set({
      title: formData.get("title") as string,
      director: formData.get("director") as string,
      review: formData.get("review") as string,
      rating: Number(formData.get("rating")),
    })
    .where(eq(moviesTable.id, id));
  revalidatePath("/");
  revalidatePath(`/movies/${id}`);
  redirect(`/movies/${id}`);
}
export async function deleteMovie(id: number) {
  await db.delete(moviesTable).where(eq(moviesTable.id, id));
  revalidatePath("/");
  redirect("/");
}
// modifier toutes les fonctions avec les bonnes valeurs et supprimer si besoin
