export interface Film {
  id: string;
  title: string;
  description: string;
  poster: string;
  backdrop: string;
  videoUrl: string;
  trailerUrl?: string;
  duration: number; // in minutes
  releaseDate: string;
  rating: number;
  genres: string[];
  cast: CastMember[];
  isSeries?: boolean;
  episodes?: Episode[];
  year: number;
}

export interface CastMember {
  id: string;
  name: string;
  character: string;
  image?: string;
}

export interface Episode {
  id: string;
  title: string;
  episodeNumber: number;
  duration: number;
  videoUrl: string;
  description?: string;
}

export interface Genre {
  id: string;
  name: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isAdmin?: boolean;
}

export interface WatchHistory {
  id: string;
  userId: string;
  filmId: string;
  watchedAt: string;
  progress: number; // percentage watched
  episodeId?: string;
}

export interface WatchlistItem {
  id: string;
  userId: string;
  filmId: string;
  addedAt: string;
}

