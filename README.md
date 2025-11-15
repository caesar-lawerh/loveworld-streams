# LoveWorld Streams

A Christian content streaming platform for LoveWorld Ministry, built with Next.js. Stream inspiring teachings, sermons, testimonies, and Christian content with user authentication, content catalog browsing, video playback, watchlist management, and an admin dashboard.

## Features

- ✝️ **Christian Content Catalog**: Browse and search through teachings, sermons, testimonies, and inspirational content
- 🎥 **Video Player**: Custom video player with controls, subtitles, and next episode prompts
- 📝 **Watchlist**: Save content to your personal watchlist
- 👤 **User Profiles**: Manage your profile and view watch history
- 🔐 **Authentication**: User login and signup
- 🎨 **Dark/Light Mode**: Toggle between themes
- 👨‍💼 **Admin Dashboard**: Manage users, content, and view analytics
- 📱 **Responsive Design**: Works on all devices
- 💜 **LoveWorld Ministry Branding**: Beautiful purple and gold theme

## Tech Stack

- **Frontend**: Next.js 14+ (App Router) with React
- **Styling**: Tailwind CSS
- **UI Components**: Custom shadcn/ui-style components
- **Video Player**: react-player
- **Backend**: Next.js API routes (ready for Supabase integration)
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd loveworld-streams
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional, for Supabase):
```bash
cp .env.local.example .env.local
# Edit .env.local and add your Supabase credentials
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
loveworld-streams/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication routes
│   ├── (main)/            # Protected main routes
│   ├── admin/             # Admin dashboard
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # UI components
│   ├── FilmCard.tsx       # Film card component
│   ├── VideoPlayer.tsx    # Video player component
│   └── Navbar.tsx         # Navigation bar
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
├── data/                  # Mock data
│   ├── mockFilms.ts
│   ├── mockGenres.ts
│   ├── mockUsers.ts
│   └── mockWatchlist.ts
├── lib/                   # Utilities
│   ├── supabase/          # Supabase client
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript types
```

## Pages

- `/` - Redirects to home
- `/login` - Login page
- `/signup` - Signup page
- `/home` - Home page with featured and trending content
- `/browse` - Content catalog with filtering by genre (Teaching, Sermon, Testimony, etc.)
- `/film/[id]` - Content details page
- `/watch/[id]` - Video player page
- `/watchlist` - User's watchlist
- `/search` - Search Christian content
- `/profile` - User profile
- `/settings` - App settings
- `/admin` - Admin dashboard

## Mock Data

The application currently uses mock data for development featuring Christian content from LoveWorld Ministry. When Supabase credentials are provided, the app is ready to integrate with Supabase for:
- User authentication
- Content data storage (teachings, sermons, testimonies)
- Watchlist management
- Watch history tracking

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features in Detail

### Authentication
- Mock authentication system ready for Supabase Auth integration
- Login and signup pages
- Protected routes middleware

### Content Catalog
- Browse Christian content by genre (Teaching, Sermon, Testimony, Prayer, Healing, etc.)
- Search functionality
- Featured and trending sections
- Content details with speaker/ministry information

### Video Player
- Custom controls
- Play/pause, volume, fullscreen
- Progress tracking
- Next episode prompt for series
- Subtitle support (ready)

### Watchlist
- Add/remove content from watchlist
- View saved teachings, sermons, and testimonies

### Admin Dashboard
- Overview with statistics
- Content management (teachings, sermons, testimonies)
- User management
- Analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Deployment

**🚀 Ready to Deploy!** Your app can be deployed immediately and will work with mock data.

### Quick Deploy Options:

1. **Vercel (Recommended - Easiest)**:
   - Push code to GitHub
   - Go to [vercel.com](https://vercel.com) and import your repo
   - Click Deploy - done in 2 minutes!
   - See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions

2. **Netlify**:
   - Push to GitHub
   - Import to [netlify.com](https://netlify.com)
   - Auto-deploys on every push

3. **Railway**:
   - Push to GitHub
   - Deploy from [railway.app](https://railway.app)
   - Auto-detects Next.js

### Making It Public:

Once deployed, your app will have a public URL like:
- `https://your-project.vercel.app` (Vercel)
- `https://your-project.netlify.app` (Netlify)

You can share this URL with anyone! The app works with mock data out of the box.

**For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

## License

This project is private and proprietary.

