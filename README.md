# Speed Clip Tracker

A web application for tracking and searching stream clips with rich metadata including locations, streams, and occurrences.

## Features

- **Search clips** by metadata (titles, tags, stream names), semantic meaning, or temporal information
- **Filter** by source platform (YouTube, Twitter, TikTok, Reddit, Shorts), country, and sort by views/likes/date
- **Occurrence grouping** - clips are grouped by the same event across multiple uploads
- **Location tracking** - track where events happened with coordinates and venue information
- **Stream tracking** - organize clips by live stream sessions

## Tech Stack

- **TanStack Start** - Full-stack React framework
- **React 19** with TypeScript
- **TanStack Router** - File-based routing
- **Tailwind CSS** - Styling
- **PostgreSQL** via Kysely/PGLite - Database
- **Better Auth** - Authentication

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test
```

## Project Structure

- `src/routes/` - Page components using TanStack Router file-based routing
- `src/components/` - Reusable UI components
- `src/lib/` - Core libraries including archive data, auth, and database
- `migrations/` - Database migration files

## License

MIT