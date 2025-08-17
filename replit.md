# Bahía Beach Club - Restaurant Web Application

## Overview

This is a modern web application for Bahía Beach Club, a beachfront restaurant in Cabarete, Dominican Republic. The application provides a comprehensive digital experience featuring menu browsing, event listings, gallery viewing, reservations, and restaurant information. Built with a full-stack TypeScript architecture, the app emphasizes a premium, vibrant aesthetic that reflects the restaurant's Caribbean beach club atmosphere.

## Recent Changes (January 17, 2025)

✓ Completed full beach club web application with PWA-ready architecture
✓ Implemented comprehensive data schema with strong TypeScript types
✓ Created vibrant beach-themed design system with aqua, coral, and sunset colors
✓ Built responsive navigation with glass effect and mobile menu
✓ Developed full-featured pages: Home, Menu, Events, Gallery, About, Reservations
✓ Added interactive components: RSVP forms, reservation booking, image gallery
✓ Integrated sample Caribbean menu data with signature dishes
✓ Created beach party event listings with attendance tracking
✓ Implemented contact information and social media integration
✓ Fixed all TypeScript compilation errors and LSP diagnostics
✓ **Configured for Cloudflare Pages deployment with serverless functions**
✓ **Created production-ready build process and deployment documentation**

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with **React 18** and **TypeScript**, utilizing modern React patterns and hooks. The application uses **Wouter** for lightweight client-side routing instead of React Router, providing a simpler navigation system. **Vite** serves as the build tool and development server, offering fast hot module replacement and optimized builds.

The UI is constructed with **shadcn/ui components** built on top of **Radix UI primitives**, providing accessible, customizable components. **Tailwind CSS** handles styling with a custom design system featuring beach-themed colors (aqua, sunset orange, sandy neutrals, coral, deep teal, charcoal). The design system uses CSS custom properties for theming and includes custom animations and hover effects.

State management is handled through **TanStack Query (React Query)** for server state management, eliminating the need for complex state management libraries like Redux. React Hook Form with Zod validation manages form state and validation.

### Backend Architecture
The server uses **Express.js** with TypeScript in ESM format. The API follows RESTful conventions with endpoints for menu items, events, reservations, event RSVPs, and gallery images. The server implements middleware for request logging, JSON parsing, and error handling.

The storage layer uses an in-memory implementation (`MemStorage`) that implements a common `IStorage` interface, making it easy to swap for database implementations later. All data models are strongly typed using TypeScript interfaces generated from the database schema.

### Data Storage Solution
The application is configured for **PostgreSQL** using **Drizzle ORM** for type-safe database operations. The schema defines tables for users, menu items, events, reservations, event RSVPs, and gallery images. **Drizzle Kit** handles database migrations and schema management.

Database configuration uses environment variables for connection strings, and the schema includes proper relationships, constraints, and default values. The setup supports both development and production environments.

### Authentication & Authorization
The codebase includes user table structure suggesting planned authentication implementation, though the current implementation focuses on public-facing features. Session management appears to be configured with PostgreSQL session storage.

### API Structure
RESTful endpoints are organized by resource:
- `/api/menu` - Menu item operations with category filtering
- `/api/events` - Event management and RSVP functionality  
- `/api/reservations` - Table reservation system
- `/api/gallery` - Image gallery with category support

All endpoints include proper error handling, request validation using Zod schemas, and TypeScript type safety throughout the request/response cycle.

### Component Architecture
The frontend follows a modular component structure:
- **UI Components**: Reusable shadcn/ui components in `/components/ui/`
- **Feature Components**: Business logic components like `MenuItemCard`, `EventCard`, `ReservationForm`
- **Layout Components**: Navigation, Footer, and page structure components
- **Pages**: Route-level components for each main section

Custom hooks abstract API interactions (`useMenu`, `useEvents`, `useReservations`) and provide reusable logic for mobile detection and toast notifications.

## External Dependencies

### Core Framework Dependencies
- **React 18** with TypeScript for the frontend application
- **Express.js** for the backend API server
- **Vite** for build tooling and development server
- **Wouter** for client-side routing

### UI and Styling
- **Tailwind CSS** for utility-first styling
- **shadcn/ui** component library built on Radix UI primitives
- **Radix UI** for accessible, unstyled UI components
- **Lucide React** for consistent iconography
- **class-variance-authority** and **clsx** for conditional styling

### Data Management
- **Drizzle ORM** with PostgreSQL dialect for database operations
- **@neondatabase/serverless** for PostgreSQL database connectivity
- **TanStack React Query** for server state management and caching
- **React Hook Form** with **@hookform/resolvers** for form handling
- **Zod** for schema validation and type safety

### Development and Build Tools
- **TypeScript** for type safety across the entire stack
- **ESBuild** for server-side bundling in production
- **PostCSS** with Autoprefixer for CSS processing
- **@replit/vite-plugin-runtime-error-modal** for development error handling

### Planned Integrations
The application architecture suggests planned integrations for:
- **Instagram Basic Display API** for gallery content from @bahiabeachclub.cab
- **Google Calendar API** for event management and calendar integration
- **Push notification services** for reservation reminders and promotions
- **Social sharing APIs** for Facebook and Instagram integration
- **Email services** for reservation confirmations and communications

The modular architecture makes it straightforward to add these integrations as the application evolves.

## Cloudflare Deployment Configuration

The application is now fully configured for Cloudflare Pages deployment with:

### Static Site Optimization
- **Vite Build**: Optimized production build with asset chunking and compression
- **Security Headers**: CSP, XSS protection, and CORS configuration in `_headers`
- **SPA Routing**: Client-side routing support with `_redirects` configuration
- **PWA Features**: Service worker ready, mobile-optimized, installable web app

### Serverless Functions
- **API Endpoints**: Full REST API implemented as Cloudflare Pages Functions
- **Data Layer**: In-memory storage with sample Caribbean menu and events data
- **CORS Support**: Cross-origin requests enabled for frontend-backend communication
- **Performance**: Edge-deployed functions for global low-latency responses

### Deployment Tools
- **Wrangler CLI**: Cloudflare's deployment tool configured in `wrangler.toml`
- **Build Scripts**: Custom build process for Cloudflare Pages optimization
- **Documentation**: Complete deployment guide in `cloudflare-deployment.md`

### Production Features
- **CDN Distribution**: Global content delivery via Cloudflare's network
- **Automatic HTTPS**: SSL certificates and security headers configured
- **Custom Domains**: Ready for bahiabeachclub.com or custom domain setup
- **Analytics Ready**: Cloudflare Web Analytics integration prepared