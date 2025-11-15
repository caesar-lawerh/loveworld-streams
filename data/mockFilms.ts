import { Film } from "@/types";

// Using diverse sample videos that work reliably
const SAMPLE_VIDEOS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
];

// Thumbnails from public folder
const THUMBNAILS = [
  "/thumbnail1.jpg",
  "/thumbnail2,jpg.jpg", // Note: filename has comma
  "/thumbnail3.jpg",
  "/thumbnail4.jpg",
  "/thumbnail5.jpg",
  "/thumbnail6.jpg",
  "/thumbnail7.jpg",
  "/thumbnail8.jpg",
  "/thumbnail9.jpg",
  "/thumbnail10.jpg",
];

export const mockFilms: Film[] = [
  {
    id: "1",
    title: "Walking in the Light",
    description: "An inspiring message about walking in God's light and living a life of purpose and faith. Pastor Chris delivers powerful teachings on spiritual growth and divine guidance.",
    poster: THUMBNAILS[0],
    backdrop: THUMBNAILS[0],
    videoUrl: SAMPLE_VIDEOS[0],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 90,
    releaseDate: "2024-01-15",
    rating: 9.8,
    genres: ["Teaching", "Inspirational"],
    cast: [
      { id: "1", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "2", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "2",
    title: "The Power of Love",
    description: "Discover the transformative power of God's love in this heartfelt teaching series. Learn how to walk in love and experience the fullness of God's grace in your daily life.",
    poster: THUMBNAILS[1],
    backdrop: THUMBNAILS[1],
    videoUrl: SAMPLE_VIDEOS[2],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 75,
    releaseDate: "2024-02-20",
    rating: 9.5,
    genres: ["Teaching", "Love"],
    cast: [
      { id: "3", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "4", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "3",
    title: "Miracles and Testimonies",
    description: "Powerful testimonies of God's miraculous works and healing power. Witness the amazing testimonies of lives transformed through faith and prayer.",
    poster: THUMBNAILS[2],
    backdrop: THUMBNAILS[2],
    videoUrl: SAMPLE_VIDEOS[3],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 85,
    releaseDate: "2024-03-10",
    rating: 9.9,
    genres: ["Testimony", "Miracles"],
    cast: [
      { id: "5", name: "Various Testifiers", character: "Testifiers", image: "https://via.placeholder.com/200" },
      { id: "6", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "4",
    title: "Faith and Prosperity",
    description: "Biblical teachings on faith, prosperity, and living the abundant life God has promised. Learn how to activate your faith and walk in divine prosperity.",
    poster: THUMBNAILS[3],
    backdrop: THUMBNAILS[3],
    videoUrl: SAMPLE_VIDEOS[4],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 95,
    releaseDate: "2024-04-05",
    rating: 9.7,
    genres: ["Teaching", "Faith"],
    cast: [
      { id: "7", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "8", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "5",
    title: "Healing School Series",
    description: "A comprehensive series on divine healing and health. Learn about God's healing power and how to receive and minister healing through faith in Christ.",
    poster: THUMBNAILS[4],
    backdrop: THUMBNAILS[4],
    videoUrl: SAMPLE_VIDEOS[5],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 100,
    releaseDate: "2024-05-12",
    rating: 9.8,
    genres: ["Teaching", "Healing"],
    cast: [
      { id: "9", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "10", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    isSeries: true,
    episodes: [
      {
        id: "e1",
        title: "Understanding Divine Healing",
        episodeNumber: 1,
        duration: 45,
        videoUrl: SAMPLE_VIDEOS[5],
        description: "Introduction to divine healing and God's healing power",
      },
      {
        id: "e2",
        title: "Activating Your Faith for Healing",
        episodeNumber: 2,
        duration: 42,
        videoUrl: SAMPLE_VIDEOS[6],
        description: "Learn how to activate your faith to receive healing",
      },
      {
        id: "e3",
        title: "Ministering Healing to Others",
        episodeNumber: 3,
        duration: 48,
        videoUrl: SAMPLE_VIDEOS[7],
        description: "How to minister healing to others through prayer",
      },
    ],
    year: 2024,
  },
  {
    id: "6",
    title: "Prayer and Intercession",
    description: "Deep teachings on the power of prayer and intercession. Discover how to pray effectively and see God's will manifest in your life and the lives of others.",
    poster: THUMBNAILS[5],
    backdrop: THUMBNAILS[5],
    videoUrl: SAMPLE_VIDEOS[6],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 80,
    releaseDate: "2024-06-01",
    rating: 9.6,
    genres: ["Teaching", "Prayer"],
    cast: [
      { id: "11", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "12", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "7",
    title: "The Word of God",
    description: "Powerful teachings on the importance of God's Word in your daily life. Learn how to study, meditate on, and apply Scripture for transformation.",
    poster: THUMBNAILS[6],
    backdrop: THUMBNAILS[6],
    videoUrl: SAMPLE_VIDEOS[8],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 88,
    releaseDate: "2024-06-15",
    rating: 9.7,
    genres: ["Teaching", "Bible Study"],
    cast: [
      { id: "13", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "14", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "8",
    title: "Victory in Christ",
    description: "Discover your identity and victory in Christ Jesus. Learn how to walk in the authority and power that God has given you as His child.",
    poster: THUMBNAILS[7],
    backdrop: THUMBNAILS[7],
    videoUrl: SAMPLE_VIDEOS[9],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 92,
    releaseDate: "2024-07-01",
    rating: 9.9,
    genres: ["Teaching", "Victory"],
    cast: [
      { id: "15", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "16", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "9",
    title: "Worship and Praise",
    description: "Experience the power of worship and praise. Learn how to enter into God's presence through heartfelt worship and see your life transformed.",
    poster: THUMBNAILS[8],
    backdrop: THUMBNAILS[8],
    videoUrl: SAMPLE_VIDEOS[10],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 70,
    releaseDate: "2024-07-20",
    rating: 9.5,
    genres: ["Worship", "Praise"],
    cast: [
      { id: "17", name: "LoveWorld Music", character: "Worship Team", image: "https://via.placeholder.com/200" },
      { id: "18", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
  {
    id: "10",
    title: "Kingdom Principles",
    description: "Learn the principles of God's Kingdom and how to apply them in your life. Discover how to live as a citizen of heaven while on earth.",
    poster: THUMBNAILS[9],
    backdrop: THUMBNAILS[9],
    videoUrl: SAMPLE_VIDEOS[11],
    trailerUrl: SAMPLE_VIDEOS[1],
    duration: 95,
    releaseDate: "2024-08-05",
    rating: 9.8,
    genres: ["Teaching", "Kingdom"],
    cast: [
      { id: "19", name: "Pastor Chris Oyakhilome", character: "Speaker", image: "https://via.placeholder.com/200" },
      { id: "20", name: "LoveWorld Ministry", character: "Ministry", image: "https://via.placeholder.com/200" },
    ],
    year: 2024,
  },
];

export const getFilmById = (id: string): Film | undefined => {
  return mockFilms.find((film) => film.id === id);
};

export const getFeaturedFilms = (): Film[] => {
  return mockFilms.filter((film) => film.rating >= 9.5);
};

export const getTrendingFilms = (): Film[] => {
  return mockFilms.slice(0, 4);
};

export const getFilmsByGenre = (genre: string): Film[] => {
  return mockFilms.filter((film) => film.genres.includes(genre));
};

export const searchFilms = (query: string): Film[] => {
  const lowerQuery = query.toLowerCase();
  return mockFilms.filter(
    (film) =>
      film.title.toLowerCase().includes(lowerQuery) ||
      film.description.toLowerCase().includes(lowerQuery)
  );
};
