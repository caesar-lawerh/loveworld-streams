"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getFilmById } from "@/data/mockFilms";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Bookmark, BookmarkCheck, Clock, Calendar, Star, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { isInWatchlist, toggleWatchlist } from "@/lib/watchlist";
import { getCurrentUser } from "@/data/mockUsers";

export default function FilmDetailsPage() {
  const params = useParams();
  const filmId = params.id as string;
  const film = getFilmById(filmId);
  const user = getCurrentUser();
  const [isBookmarked, setIsBookmarked] = useState(
    user ? isInWatchlist(user.id, filmId) : false
  );

  // Listen for watchlist changes
  useEffect(() => {
    const handleWatchlistChange = () => {
      if (user) {
        setIsBookmarked(isInWatchlist(user.id, filmId));
      }
    };
    
    window.addEventListener("watchlist-changed", handleWatchlistChange);
    return () => window.removeEventListener("watchlist-changed", handleWatchlistChange);
  }, [user, filmId]);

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

  const handleBookmark = () => {
    if (!user) return;
    const newState = toggleWatchlist(user.id, filmId);
    setIsBookmarked(newState);
  };

  return (
    <div className="min-h-screen">
      {/* Backdrop */}
      <div className="relative h-[50vh] w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${film.backdrop})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image src={film.poster} alt={film.title} fill className="object-cover" />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{film.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{film.year}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{film.duration} min</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{film.rating.toFixed(1)}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {film.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <Link href={`/watch/${film.id}`}>
                <Button size="lg" className="flex items-center space-x-2">
                  <Play className="h-5 w-5 fill-current" />
                  <span>Play Now</span>
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                onClick={handleBookmark}
                className="flex items-center space-x-2"
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="h-5 w-5 fill-current" />
                    <span>In My List</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-5 w-5" />
                    <span>Add to My List</span>
                  </>
                )}
              </Button>
              <Button variant="outline" size="lg" className="flex items-center space-x-2">
                <Download className="h-5 w-5" />
                <span>Download</span>
              </Button>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold mb-2">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{film.description}</p>
            </div>

            {/* Cast */}
            {film.cast.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Cast</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {film.cast.map((actor) => (
                    <Card key={actor.id}>
                      <CardContent className="p-4">
                        <div className="relative w-full aspect-square mb-2 rounded-lg overflow-hidden bg-muted">
                          {actor.image && (
                            <Image
                              src={actor.image}
                              alt={actor.name}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <p className="font-semibold text-sm">{actor.name}</p>
                        <p className="text-xs text-muted-foreground">{actor.character}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Episodes (if series) */}
            {film.isSeries && film.episodes && film.episodes.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Episodes</h2>
                <div className="space-y-2">
                  {film.episodes.map((episode) => (
                    <Link
                      key={episode.id}
                      href={`/watch/${film.id}?episode=${episode.id}`}
                      className="block p-4 border rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">
                            Episode {episode.episodeNumber}: {episode.title}
                          </p>
                          {episode.description && (
                            <p className="text-sm text-muted-foreground">{episode.description}</p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{episode.duration} min</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

