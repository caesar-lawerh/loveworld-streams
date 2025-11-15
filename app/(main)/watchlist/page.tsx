"use client";

import { useState, useEffect } from "react";
import { getWatchlist } from "@/lib/watchlist";
import { getFilmById } from "@/data/mockFilms";
import { getCurrentUser } from "@/data/mockUsers";
import FilmCard from "@/components/FilmCard";
import { Bookmark } from "lucide-react";

export default function WatchlistPage() {
  const user = getCurrentUser();
  const [watchlistItems, setWatchlistItems] = useState(
    user ? getWatchlist(user.id) : []
  );

  // Listen for watchlist changes
  useEffect(() => {
    const handleWatchlistChange = () => {
      if (user) {
        setWatchlistItems(getWatchlist(user.id));
      }
    };
    
    window.addEventListener("watchlist-changed", handleWatchlistChange);
    // Initial load
    if (user) {
      setWatchlistItems(getWatchlist(user.id));
    }
    
    return () => window.removeEventListener("watchlist-changed", handleWatchlistChange);
  }, [user]);

  const films = watchlistItems
    .map((item) => getFilmById(item.filmId))
    .filter((film): film is NonNullable<typeof film> => film !== undefined);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center space-x-2 mb-8">
        <Bookmark className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">My List</h1>
      </div>

      {films.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {films.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Bookmark className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h2 className="text-xl font-semibold mb-2">Your list is empty</h2>
          <p className="text-muted-foreground mb-6">
            Start adding inspiring content to your watchlist to watch them later.
          </p>
          <a href="/browse" className="text-primary hover:underline">
            Browse Content
          </a>
        </div>
      )}
    </div>
  );
}

