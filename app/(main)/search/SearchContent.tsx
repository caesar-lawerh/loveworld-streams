"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { searchFilms } from "@/data/mockFilms";
import FilmCard from "@/components/FilmCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState(searchFilms(initialQuery));

  // Real-time search as user types
  useEffect(() => {
    if (query.trim()) {
      const searchResults = searchFilms(query);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const searchResults = searchFilms(query);
    setResults(searchResults);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-6">Search</h1>
        <form onSubmit={handleSearch} className="max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search teachings, sermons, testimonies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>
        </form>
      </div>

      {query && (
        <div>
          <p className="text-muted-foreground mb-4">
            {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
          </p>
          {results.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {results.map((film) => (
                <FilmCard key={film.id} film={film} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No content found matching &quot;{query}&quot;</p>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="text-center py-12 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Enter a search term to find inspiring Christian content</p>
        </div>
      )}
    </div>
  );
}

