# TariffSense - Smart Tariff & Export Analyzer

## Overview

TariffSense is a government data analysis platform designed for Indian policy makers and business analysts to evaluate export competitiveness across key industrial sectors. The application calculates a Competitiveness Index (CI) using the TECA (Tariff Export Competitiveness Algorithm) based on tariff rates, export growth, import dependency, and global demand metrics. Users can analyze individual sectors, compare performance across industries, and track historical trends to inform trade policy decisions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router. The application features five main routes:
- Dashboard (`/`) - Overview of all sectors with key metrics
- New Analysis (`/analyze`) - Form-based CI calculation interface  
- History (`/history`) - Historical analysis records
- Sectors (`/sectors`) - Sector management and browsing
- Compare (`/compare`) - Side-by-side sector comparison

**UI Component System**: Radix UI primitives with shadcn/ui styling (New York variant). The design adapts IBM Carbon Design System principles for data-heavy enterprise applications, emphasizing clarity and government-grade professionalism. Custom components include:
- `CompetitivenessGauge` - Semicircular gauge visualization for CI scores
- `AnalysisChart` - Recharts-based line and bar charts for trend analysis
- `MetricCard` - Statistical summary cards with optional trend indicators
- `SectorCard` - Sector overview cards with quick analysis actions

**State Management**: TanStack Query (React Query) for server state synchronization with optimistic updates and automatic cache invalidation. Form state managed with React Hook Form and Zod validation.

**Styling**: Tailwind CSS with custom theme extending base colors to include Indian flag-inspired palette (Saffron, India Blue, Ashoka Green). Supports light/dark mode with CSS variables for semantic color tokens.

**Rationale**: This stack provides type-safe development, excellent performance with minimal bundle size, and a professional design system suitable for government applications. The component architecture enables rapid iteration while maintaining visual consistency.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript, serving both API endpoints and the built frontend in production.

**API Design**: RESTful endpoints following resource-based conventions:
- `GET/POST /api/sectors` - Sector CRUD operations
- `GET/POST /api/analyses` - Analysis CRUD operations  
- `GET /api/sectors/:id` - Individual sector retrieval
- `GET /api/analyses/sector/:sectorId` - Filtered analysis queries

**Data Access Layer**: Repository pattern implemented via `DatabaseStorage` class providing abstraction over database operations. This enables easier testing and potential database migration without changing business logic.

**Validation**: Input validation using Zod schemas defined in shared schema file, ensuring type safety across client and server boundaries.

**Development Setup**: Vite middleware integration for hot module replacement during development. Production builds bundle server code with esbuild and serve static assets from `dist/public`.

**Rationale**: Express provides a minimal, flexible foundation. The storage abstraction layer and shared validation schemas reduce duplication and maintain consistency between frontend and backend.

### Data Storage

**Database**: PostgreSQL accessed via Neon serverless driver for edge-compatible connections. Connection pooling configured for optimal performance.

**ORM**: Drizzle ORM chosen for its lightweight footprint, excellent TypeScript inference, and SQL-like query builder. Schema defined in `shared/schema.ts` for type sharing.

**Schema Design**:
- `sectors` table: Stores baseline metrics for each industrial sector (tariff rates, export growth, import dependency, global demand)
- `analyses` table: Records individual CI calculations with full input parameters, computed index, and AI-generated suggestions/interpretations

**Migrations**: Drizzle Kit manages schema migrations with PostgreSQL dialect. Push-based workflow suitable for rapid development.

**Data Seeding**: `server/seed.ts` populates initial sectors (Textiles, Electronics, Pharmaceuticals, Automotive, Chemicals, Agriculture) with representative baseline data.

**Rationale**: PostgreSQL provides ACID compliance and JSON support for future extensibility. Drizzle's type inference eliminates runtime schema mismatch errors while maintaining SQL transparency. The schema separates baseline sector data from individual analyses, enabling historical tracking and comparative analysis.

## External Dependencies

### UI Component Library
- **Radix UI**: Headless accessible component primitives (@radix-ui/react-* packages)
- **shadcn/ui**: Pre-styled component implementations built on Radix
- **Recharts**: Chart visualization library for data trends and comparisons
- **Lucide React**: Icon library for consistent iconography

### Form Management
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation for type-safe form inputs and API contracts
- **@hookform/resolvers**: Zod integration for React Hook Form

### Data Fetching
- **TanStack Query**: Server state management with automatic caching and synchronization
- **Wouter**: Lightweight client-side routing

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Class Variance Authority**: Type-safe component variant management
- **clsx/tailwind-merge**: Conditional className utilities

### Database & ORM
- **@neondatabase/serverless**: PostgreSQL client optimized for serverless/edge environments
- **Drizzle ORM**: Type-safe SQL query builder
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the entire stack
- **tsx**: TypeScript execution for server runtime
- **esbuild**: JavaScript bundler for production server code

### Fonts
- **Google Fonts**: Inter (headings and body), JetBrains Mono (data/metrics)

### Additional Utilities
- **date-fns**: Date formatting and manipulation
- **nanoid**: Unique ID generation
- **ws**: WebSocket library for Neon database connections