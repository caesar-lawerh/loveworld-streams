"use client";

import { useState } from "react";
import { mockFilms } from "@/data/mockFilms";
import { mockGenres } from "@/data/mockGenres";
import FilmCard from "@/components/FilmCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Search } from "lucide-react";

export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFilms = mockFilms.filter((film) => {
    const matchesGenre = !selectedGenre || film.genres.includes(selectedGenre);
    const matchesSearch =
      !searchQuery ||
      film.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      film.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center space-x-2 mb-8">
        <Heart className="h-8 w-8 text-primary fill-primary" />
        <h1 className="text-3xl font-bold">Browse Content</h1>
      </div>

      {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search teachings, sermons, testimonies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

      {/* Genre Filters */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedGenre === null ? "default" : "outline"}
            onClick={() => setSelectedGenre(null)}
            size="sm"
          >
            All
          </Button>
          {mockGenres.map((genre) => (
            <Button
              key={genre.id}
              variant={selectedGenre === genre.name ? "default" : "outline"}
              onClick={() => setSelectedGenre(genre.name)}
              size="sm"
            >
              {genre.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="text-muted-foreground mb-4">
          {filteredFilms.length} content item{filteredFilms.length !== 1 ? "s" : ""} found
        </p>
        {filteredFilms.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No content found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}

