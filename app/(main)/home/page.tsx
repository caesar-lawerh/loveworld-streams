"use client";

import { useState, useEffect } from "react";
import { getFeaturedFilms, getTrendingFilms, getFilmById } from "@/data/mockFilms";
import { getWatchHistory } from "@/lib/watchHistory";
import { getCurrentUser } from "@/data/mockUsers";
import FilmCard from "@/components/FilmCard";
import { Heart, Clock } from "lucide-react";

export default function HomePage() {
  const featuredFilms = getFeaturedFilms();
  const trendingFilms = getTrendingFilms();
  const user = getCurrentUser();
  const [continueWatching, setContinueWatching] = useState<typeof featuredFilms>([]);

  // Get continue watching items
  useEffect(() => {
    if (user) {
      const history = getWatchHistory(user.id)
        .filter((h) => h.progress > 0 && h.progress < 100)
        .sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime())
        .slice(0, 5);
      
      const films = history
        .map((h) => getFilmById(h.filmId))
        .filter((film) => film !== undefined) as typeof featuredFilms;
      
      setContinueWatching(films);
    }

    const handleHistoryChange = () => {
      if (user) {
        const history = getWatchHistory(user.id)
          .filter((h) => h.progress > 0 && h.progress < 100)
          .sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime())
          .slice(0, 5);
        
        const films = history
          .map((h) => getFilmById(h.filmId))
          .filter((film) => film !== undefined) as typeof featuredFilms;
        
        setContinueWatching(films);
      }
    };

    window.addEventListener("watch-history-changed", handleHistoryChange);
    return () => window.removeEventListener("watch-history-changed", handleHistoryChange);
  }, [user]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12 animate-fadeIn">
        {featuredFilms.length > 0 && featuredFilms[0] ? (
          <div className="relative h-[60vh] min-h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-out group-hover:scale-110"
              style={{ backgroundImage: `url(${featuredFilms[0].backdrop})` }}
            >
              {/* Multi-layer gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 via-black/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            
            {/* Animated background particles effect */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            <div className="relative h-full flex flex-col justify-end p-8 md:p-12 z-10">
              <div className="animate-slideIn max-w-3xl">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-2xl leading-tight">
                  {featuredFilms[0].title}
                </h1>
                <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl line-clamp-3 drop-shadow-lg">
                  {featuredFilms[0].description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`/watch/${featuredFilms[0].id}`}
                    className="group/btn px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-lg hover:shadow-primary/50 hover:scale-105 flex items-center gap-2"
                    aria-label={`Play ${featuredFilms[0].title}`}
                  >
                    <span>▶</span>
                    <span>Play Now</span>
                  </a>
                  <a
                    href={`/film/${featuredFilms[0].id}`}
                    className="px-8 py-4 glass text-white rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 shadow-lg hover:scale-105"
                    aria-label={`More information about ${featuredFilms[0].title}`}
                  >
                    More Info
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-[60vh] rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <div className="text-center">
              <Heart className="h-16 w-16 mx-auto mb-4 text-primary fill-primary" />
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to LoveWorld Streams</h1>
              <p className="text-lg md:text-xl text-muted-foreground">Stream inspiring Christian content</p>
            </div>
          </div>
        )}
      </section>

      {/* Featured Content */}
      <section className="mb-12 animate-fadeIn">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-2 rounded-lg bg-primary/10">
            <Heart className="h-6 w-6 text-primary fill-primary animate-pulse" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">Featured Content</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent ml-4" />
        </div>
        {featuredFilms.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {featuredFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No featured content available at the moment.</p>
          </div>
        )}
      </section>

      {/* Continue Watching */}
      {continueWatching.length > 0 && (
        <section className="mb-12 animate-fadeIn">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 rounded-lg bg-primary/10">
              <Clock className="h-6 w-6 text-primary animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold gradient-text">Continue Watching</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent ml-4" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {continueWatching.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        </section>
      )}

      {/* Trending Now */}
      <section className="animate-fadeIn">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-2 rounded-lg bg-primary/10">
            <Heart className="h-6 w-6 text-primary fill-primary animate-pulse" />
          </div>
          <h2 className="text-3xl font-bold gradient-text">Trending Now</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent ml-4" />
        </div>
        {trendingFilms.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {trendingFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No trending content available at the moment.</p>
          </div>
        )}
      </section>
    </div>
  );
}

