//1

import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";

export const moviesTable = pgTable("movies", {
  id: serial().primaryKey(), //numéro automatique
  title: varchar("title", { length: 256 }).notNull(), //texte court avec vachar, texte long avec text
  director: varchar("director", { length: 256 }).notNull(),
  rating: integer("rating").notNull(), //integer un nombre
  createdAt: timestamp("created_at").defaultNow().notNull(),
  review: text("review").notNull(),
});
//notNull() = obligatoire
//timestamp().defaultNow= date automatique
//boolean("x") pour un booleen
