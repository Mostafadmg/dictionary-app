# Dictionary Web Application

## Overview

This is a dictionary web application that allows users to search for word definitions, phonetics, synonyms, and antonyms. The application features a clean, responsive interface with dark/light theme support and customizable font families. It consumes the Free Dictionary API to fetch word data and presents it in an organized, user-friendly format.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React Context for UI state (theme, fonts)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with hot module replacement

The frontend follows a component-based architecture with clear separation:
- `pages/` - Route-level components (Dictionary, NotFound)
- `components/` - Reusable UI components (Header, SearchBar, WordDefinition, etc.)
- `components/ui/` - shadcn/ui primitives (Button, Input, Dialog, etc.)
- `lib/` - Utilities and context providers (theme, font, query client)
- `hooks/` - Custom React hooks

### Backend Architecture

- **Framework**: Express.js 5 with TypeScript
- **Server**: Node.js HTTP server
- **API Pattern**: RESTful proxy API to external dictionary service

The backend serves as a proxy layer between the frontend and the Free Dictionary API:
- Single endpoint: `GET /api/dictionary/:word`
- Handles error responses and formats them consistently
- Serves the static frontend in production

### Data Flow

1. User enters a word in the search bar
2. Frontend validates input using Zod schema
3. Request sent to Express backend `/api/dictionary/:word`
4. Backend fetches from `https://api.dictionaryapi.dev/api/v2/entries/en/:word`
5. Response parsed and returned to frontend
6. WordDefinition component renders the data

### Build System

- Development: Vite dev server with HMR proxied through Express
- Production: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`
- TypeScript checking via `tsc --noEmit`

## External Dependencies

### Third-Party APIs

- **Free Dictionary API**: `https://api.dictionaryapi.dev/api/v2/entries/en/{word}` - Provides word definitions, phonetics, meanings, synonyms, and antonyms. No authentication required.

### Database

- **PostgreSQL**: Configured via Drizzle ORM with connection through `DATABASE_URL` environment variable
- **Schema Location**: `shared/schema.ts` (currently contains Zod schemas for API response validation)
- **Migrations**: Generated to `./migrations` directory via `drizzle-kit push`

Note: The current implementation uses in-memory storage (`MemStorage` class in `server/storage.ts`) for user data. The Drizzle/PostgreSQL setup is available but not actively used for the dictionary feature.

### Key NPM Packages

- **UI Components**: Radix UI primitives (dialog, dropdown, popover, tabs, etc.)
- **Styling**: Tailwind CSS, class-variance-authority, clsx, tailwind-merge
- **Forms**: react-hook-form, @hookform/resolvers
- **Data Fetching**: @tanstack/react-query
- **Validation**: Zod, drizzle-zod
- **Fonts**: Google Fonts (DM Sans, Geist Mono, Fira Code, Architects Daughter)

### Environment Variables

- `DATABASE_URL`: PostgreSQL connection string (required by drizzle config)
- `NODE_ENV`: Controls development vs production behavior