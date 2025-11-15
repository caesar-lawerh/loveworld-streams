import { NextResponse } from "next/server";
import { mockFilms } from "@/data/mockFilms";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre");
  const search = searchParams.get("search");

  let films = mockFilms;

  if (genre) {
    films = films.filter((film) => film.genres.includes(genre));
  }

  if (search) {
    const lowerSearch = search.toLowerCase();
    films = films.filter(
      (film) =>
        film.title.toLowerCase().includes(lowerSearch) ||
        film.description.toLowerCase().includes(lowerSearch)
    );
  }

  return NextResponse.json({ films });
}

