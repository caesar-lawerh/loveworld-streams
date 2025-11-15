"use client";

import Link from "next/link";
import Image from "next/image";
import { Film } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { isInWatchlist, getUserWatchlist } from "@/data/mockWatchlist";
import { getCurrentUser } from "@/data/mockUsers";

interface FilmCardProps {
  film: Film;
  showPlayButton?: boolean;
}

export default function FilmCard({ film, showPlayButton = true }: FilmCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(() => {
    const user = getCurrentUser();
    return user ? isInWatchlist(user.id, film.id) : false;
  });

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    // In a real app, this would call an API
  };

  return (
    <Link href={`/film/${film.id}`} aria-label={`View details for ${film.title}`}>
      <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer hover-lift animate-fadeIn border-0 shadow-lg hover:border-primary/20">
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-t-lg">
          <Image
            src={film.poster}
            alt={`${film.title} poster`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center">
            {showPlayButton && (
              <Button
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100 h-16 w-16 rounded-full bg-primary/90 hover:bg-primary shadow-lg hover:shadow-primary/50"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `/watch/${film.id}`;
                }}
              >
                <Play className="h-8 w-8 fill-current ml-1" />
              </Button>
            )}
          </div>
          
          {/* Bookmark button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 glass-dark text-white hover:bg-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
            onClick={handleBookmark}
            aria-label={isBookmarked ? `Remove ${film.title} from watchlist` : `Add ${film.title} to watchlist`}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-5 w-5 fill-current text-primary" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </Button>

          {/* Rating badge */}
          <div className="absolute top-2 left-2 glass-dark px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center space-x-1 text-white text-xs font-semibold">
              <span className="text-yellow-400">⭐</span>
              <span>{film.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
        <CardContent className="p-4 bg-gradient-to-b from-background to-muted/30">
          <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors duration-300">{film.title}</h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-medium">{film.year}</span>
            <div className="flex items-center space-x-1 bg-primary/10 px-2 py-1 rounded-full">
              <span className="text-yellow-500">⭐</span>
              <span className="font-semibold">{film.rating.toFixed(1)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

