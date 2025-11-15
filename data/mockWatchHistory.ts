import { WatchHistory } from "@/types";

export const mockWatchHistory: WatchHistory[] = [
  {
    id: "1",
    userId: "2",
    filmId: "1",
    watchedAt: "2024-01-25T20:00:00Z",
    progress: 75,
  },
  {
    id: "2",
    userId: "2",
    filmId: "2",
    watchedAt: "2024-02-10T18:30:00Z",
    progress: 100,
  },
];

export const getUserWatchHistory = (userId: string): WatchHistory[] => {
  return mockWatchHistory.filter((history) => history.userId === userId);
};

export const getFilmWatchHistory = (userId: string, filmId: string): WatchHistory | undefined => {
  return mockWatchHistory.find(
    (history) => history.userId === userId && history.filmId === filmId
  );
};

