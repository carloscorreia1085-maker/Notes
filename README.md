# FullStack Notes Application

This is a Full-Stack Single Page Application (SPA) that allows users to create, read, update, delete, archive and categorize notes. The project is split into a separated backend and frontend architecture.

User:Tester
password:123456
## Features

### Phase 1: Core Navigation & Notes
- User Authentication (Register/Login using JWT).
- Create, edit, and delete notes.
- Archive and unarchive notes.
- View lists of active and archived notes separately.

### Phase 2: Categorization & Filtering
- Add and remove categories (tags) to/from notes.
- Filter notes by specific categories.

## Technology Stack & Requirements

### Environments & Tools Required
To run this project, make sure you have installed on your system:
- **Node.js**: v22.14.0 (or > v18.x recommended)
- **npm**: v10.9.2 (or compatible)
- **Bash / zsh**: Suitable for running the `.sh` script on MacOS/Linux/WSL.

### Application Architecture
- **Frontend** (`/frontend` folder)
  - Built with **React** (v19.2) and **Vite** (v8.0).
  - TypeScript used for robust type safety.
  - Standalone SPA requesting data directly from the REST API.
  
- **Backend** (`/backend` folder)
  - Built with **NestJS** (v11.0).
  - Layered architecture strictly followed: `Controllers`, `Services`, and `PrismaService` (Repository equivalent).
  - Data mapping and schema migrations provided by **Prisma ORM** (v5.22).
  - Exposes RESTful API endpoints for the client-side app.
  
- **Database**
  - **PostgreSQL** hosted remotely on **Supabase**.
  - Connecting through Prisma with connection pooling. The `.env` file for the backend connects directly to this cloud database.

## Running the Application

### Option A: Using the `run.sh` script (Recommended for Linux/macOS/Git Bash)

At the root of the project, execute the launcher script. It will install all dependencies, generate the Prisma Client, and start both the Backend (port 3000) and Frontend (port 5173) in parallel.

```bash
# Make the script executable first (if needed)
chmod +x run.sh

# Run the app
./run.sh
```

### Option B: Manual Startup

If you prefer to start them manually or if you are in a standard Windows Command Prompt (cmd) without Bash:

**1. Set up Backend:**
```bash
cd backend
npm install
npx prisma generate
npm run start:dev
```
*(The backend runs on `http://localhost:3000`)*

**2. Set up Frontend:**
```bash
cd frontend
npm install
npm run dev
```
*(The frontend runs on `http://localhost:5173`)*

## Default Credentials / Test User
If you want to test the functionalities quickly without registering a new account, you can use the default test credentials.

> Since we provide a standard Registration screen, you could also register any account to start with a clean slate!

## Important Notes
- The Database is hosted on Supabase and the URL is already present in `backend/.env`. Therefore, there is no need to manually instantiate a local docker-compose for PostgreSQL, nor to manually push the Prisma DB schema (it is already synced to the cloud instance).
- The project follows a purely decoupled API format, no server-side rendering forms part of this solution.
