import { NextResponse } from "next/server";
import { getFilmById } from "@/data/mockFilms";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const film = getFilmById(params.id);

  if (!film) {
    return NextResponse.json({ error: "Film not found" }, { status: 404 });
  }

  return NextResponse.json({ film });
}

