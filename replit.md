# Overview

This is a modern full-stack web application built as a resume/portfolio website using React and Express.js. The application features a clean, responsive design with interactive UI components built using shadcn/ui and Tailwind CSS. The frontend showcases professional information including skills, experience, education, and certificates with smooth animations and mobile-responsive navigation. The backend is set up with Express.js and uses Drizzle ORM for database management with PostgreSQL, though currently implements in-memory storage for user data.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Organized into pages, components, and UI components with clear separation of concerns

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Database Layer**: Drizzle ORM configured for PostgreSQL with type-safe queries
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Middleware**: Request logging, JSON parsing, and error handling middleware
- **Development**: Hot module replacement and development server integration with Vite

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema**: User management schema with username/password fields
- **Migrations**: Drizzle Kit for database schema migrations
- **Current Implementation**: In-memory storage for development with interface ready for database integration
- **Connection**: Neon Database serverless PostgreSQL connection

## Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **User Schema**: Basic user model with ID, username, and password fields
- **Storage Interface**: CRUD operations for user management (getUser, getUserByUsername, createUser)
- **Security**: Form validation using React Hook Form with Zod resolvers

## External Dependencies
- **Database**: Neon Database (PostgreSQL serverless)
- **UI Framework**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS for utility-first styling
- **Development**: Replit integration with runtime error overlay and cartographer plugin
- **Icons**: Lucide React icons and Simple Icons for technology logos
- **Validation**: Zod for schema validation and type inference
- **Date Handling**: date-fns for date manipulation and formatting