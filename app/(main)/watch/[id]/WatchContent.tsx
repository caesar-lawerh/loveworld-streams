"use client";

import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getFilmById } from "@/data/mockFilms";
import VideoPlayer from "@/components/VideoPlayer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function WatchContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const filmId = params.id as string;
  const episodeId = searchParams.get("episode");
  const film = getFilmById(filmId);

  if (!film) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Content not found</h1>
        <Link href="/browse">
          <Button>Browse Content</Button>
        </Link>
      </div>
    );
  }

  const episode = episodeId
    ? film.episodes?.find((ep) => ep.id === episodeId)
    : film.episodes?.[0];

  const episodes = film.episodes || [];
  const currentEpisodeIndex = episodes.length > 0
    ? episodes.findIndex((ep) => ep.id === (episode?.id || episodes[0]?.id))
    : -1;
  const hasNextEpisode =
    film.isSeries && episodes.length > 0 && currentEpisodeIndex >= 0 && currentEpisodeIndex < episodes.length - 1;

  const handleNextEpisode = () => {
    if (episodes.length > 0 && currentEpisodeIndex >= 0 && currentEpisodeIndex < episodes.length - 1) {
      const nextEpisode = episodes[currentEpisodeIndex + 1];
      window.location.href = `/watch/${filmId}?episode=${nextEpisode.id}`;
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="sticky top-16 z-40 bg-black/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href={`/film/${filmId}`}>
            <Button variant="ghost" className="text-white hover:bg-white/20">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Details
            </Button>
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <VideoPlayer
          film={film}
          episode={episode}
          onNextEpisode={handleNextEpisode}
          hasNextEpisode={hasNextEpisode}
        />
        <div className="mt-8 text-white">
          <h2 className="text-2xl font-bold mb-4">
            {episode ? `${film.title} - ${episode.title}` : film.title}
          </h2>
          <p className="text-white/80">{film.description}</p>
        </div>
      </div>
    </div>
  );
}

