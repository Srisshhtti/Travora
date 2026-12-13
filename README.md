# Travora — AI-Powered Travel Planner

Plan your next journey with **Travora**, a full-stack travel planning application that uses Google Gemini AI to generate personalised, day-by-day travel itineraries based on destination, budget, travel preferences, and interests.

Travora allows users to create an account, generate travel plans, and manage their saved itineraries through a responsive web interface.

> **Note:** Travora is a travel-planning application, not a booking platform. AI-generated recommendations and estimated costs are informational and should be independently verified before travelling.

---

## Overview

Travora brings together modern web technologies and generative AI to simplify the travel-planning process.

Users can:
- Create an account and securely authenticate.
- Choose a destination and specify travel preferences.
- Generate personalised itineraries using Google Gemini.
- View and manage previously generated trips.
- Update itinerary titles and delete saved trips.
- Access their travel plans through a responsive interface.

## Key Features

### AI-Powered Itinerary Generation
- Generates structured, day-by-day travel plans using Google Gemini.
- Uses destination and user-specified travel preferences to build prompts.
- Parses and validates AI-generated JSON responses before processing them.
- Saves successfully generated itineraries for future access.

### Authentication and User Management
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API endpoints.
- User-specific itinerary access.

### Itinerary Management
- View all saved itineraries from the dashboard.
- Open individual itinerary details.
- Update itinerary titles.
- Delete saved travel plans.
- Enforce ownership checks at the API level.

### Security and Reliability
- Request validation and centralised error handling.
- Security headers.
- CORS origin restrictions.
- API rate limiting.
- Parameterised PostgreSQL queries.
- Server-side handling of Gemini API credentials.

### Responsive User Interface
- Modern forest-green and warm-neutral design.
- Responsive layouts for different screen sizes.
- Reusable React components.
- Clear navigation and feedback states.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router |
| Styling | Tailwind CSS |
| Backend | Node.js 20, Express.js |
| Database | PostgreSQL |
| Database Hosting | Supabase |
| Authentication | JWT, bcryptjs |
| AI Integration | Google Gemini API, `@google/genai` |
| Containerisation | Docker, Docker Compose |
| CI | GitHub Actions |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

---

## Application Architecture

Travora follows a client-server architecture in which the React frontend communicates with the Express backend through REST APIs.

```text
                 USER
                   |
                   v
          React + Vite Frontend
              (Vercel)
                   |
                   | REST API Requests
                   v
          Node.js + Express API
                (Render)
             /           \
            /             \
           v               v
     PostgreSQL        Google Gemini
      (Supabase)          API
           |               |
           v               v
     User Accounts     AI-Generated
     & Itineraries      Itineraries
```

**Request flow:**

1. The user interacts with the React application.
2. The frontend sends requests to the Express REST API.
3. Authentication middleware validates protected requests.
4. The backend communicates with PostgreSQL to manage user and itinerary data.
5. For itinerary generation, the backend sends the user's preferences to Google Gemini.
6. The generated response is validated and stored in the database.
7. The frontend displays the resulting itinerary.

---

## Project Structure

```text
Travora/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── backend/
│   ├── db/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── test/
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── Dockerfile
│   ├── vercel.json
│   └── package.json
│
├── .env.example
├── .gitignore
├── docker-compose.yml
├── render.yaml
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or later
- npm
- PostgreSQL 14 or later, or Docker Desktop
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Srisshhtti/Travora.git
cd Travora
```

### 2. Configure Environment Variables

Create local environment files using the provided examples.

**Root directory:**

```bash
cp .env.example .env
```

**Backend:**

```bash
cd backend
cp .env.example .env
```

**Frontend:**

```bash
cd ../frontend
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item` instead of `cp` if needed.

Update the environment variables with your local configuration. Never commit actual `.env` files or API credentials.

### 3. Configure PostgreSQL

Create a PostgreSQL database named `travora`.

For local Docker-based development, the root environment file is used by Docker Compose.

Start the database:

```bash
docker compose up -d postgres
```

The local database is configured to use port `5433`.

### 4. Configure and Start the Backend

```bash
cd backend
npm ci
npm run migrate
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

Health endpoint:

```text
http://localhost:5000/health
```

### 5. Configure and Start the Frontend

Open another terminal:

```bash
cd frontend
npm ci
npm run dev
```

The frontend runs at:

```text
http://localhost:3000
```

Configure `VITE_API_URL` to point to the backend API, including the `/api` suffix:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Environment Variables

### Backend Configuration

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `DB_HOST` | Database host for local configuration |
| `DB_PORT` | PostgreSQL port |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `JWT_EXPIRES_IN` | JWT expiration duration |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_MODEL` | Gemini model identifier |
| `CORS_ORIGIN` | Allowed frontend origin or comma-separated origins |
| `RATE_LIMIT_WINDOW_MS` | API rate-limiting window |
| `RATE_LIMIT_MAX` | Maximum requests within the rate-limit window |
| `DB_POOL_MAX` | Maximum database connection pool size |
| `AI_GENERATION_LIMIT` | Limit for itinerary-generation requests |

### Frontend Configuration

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL, including `/api` |

**Security:** Vite exposes variables prefixed with `VITE_` to the browser. Never place Gemini API keys, database credentials, or JWT secrets in frontend environment variables.

Refer to the `.env.example` files for the exact configuration expected by each application component.

---

## API Endpoints

The backend exposes REST APIs for authentication, user profiles, and itinerary management.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/health` | API health check | No |
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Authenticate a user | No |
| GET | `/api/auth/me` | Retrieve authenticated user | Yes |
| GET | `/api/users/profile` | Retrieve user profile | Yes |
| PUT | `/api/users/profile` | Update user profile | Yes |
| POST | `/api/itineraries/generate` | Generate and save an itinerary | Yes |
| GET | `/api/itineraries` | Retrieve saved itineraries | Yes |
| GET | `/api/itineraries/:id` | Retrieve a specific itinerary | Yes |
| PUT | `/api/itineraries/:id` | Update an itinerary | Yes |
| DELETE | `/api/itineraries/:id` | Delete an itinerary | Yes |

Protected endpoints require a valid JWT authentication token.

---

## Testing and Continuous Integration

Travora uses GitHub Actions to automate backend checks and frontend production builds.

The CI workflow runs on pushes and pull requests targeting the `main` branch.

**Backend checks:**
- Install dependencies using `npm ci`.
- Execute automated tests using `npm test`.
- Verify backend JavaScript syntax.

**Frontend checks:**
- Install dependencies using `npm ci`.
- Generate a production build using `npm run build`.

Run the checks locally:

**Backend:**

```bash
cd backend
npm ci
npm test
```

**Frontend:**

```bash
cd frontend
npm ci
npm run build
```

---

## Docker Deployment

Travora includes Dockerfiles for the frontend and backend, along with a root-level Docker Compose configuration.

To build and start the application stack:

```bash
docker compose up -d --build
```

To stop the containers:

```bash
docker compose down
```

The local Docker setup exposes the application through the configured NGINX reverse proxy on port `8080`.

---

## Production Deployment

Travora supports a deployment architecture using three services:

| Service | Platform | Responsibility |
|---|---|---|
| Frontend | Vercel | React application hosting |
| Backend | Render | Express API hosting |
| Database | Supabase | Managed PostgreSQL |

### 1. Database — Supabase

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute the database schema from `backend/db/schema.sql`.
4. Obtain the PostgreSQL connection string.
5. Configure it as `DATABASE_URL` in Render.

Keep database credentials private.

### 2. Backend — Render

1. Create a new Blueprint in Render.
2. Connect the GitHub repository.
3. Allow Render to detect `render.yaml`.
4. Configure the required environment variables:
   - `DATABASE_URL`
   - `GEMINI_API_KEY`
   - `JWT_SECRET`
   - `CORS_ORIGIN`
5. Deploy the backend service.

Verify the health endpoint:

```text
https://YOUR-RENDER-SERVICE.onrender.com/health
```

Render's free services may spin down after periods of inactivity, resulting in slower initial responses.

### 3. Frontend — Vercel

1. Import the GitHub repository into Vercel.
2. Set the root directory to `frontend`.
3. Select Vite as the framework preset.
4. Configure the build command:

```bash
npm run build
```

5. Set the output directory to:

```text
dist
```

6. Add the environment variable:

```env
VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api
```

7. Deploy the frontend.

The included `frontend/vercel.json` handles SPA route fallback for client-side navigation.

### 4. Configure CORS

After deployment, copy the frontend's Vercel URL and configure it as `CORS_ORIGIN` in Render.

Use the exact frontend origin without a trailing slash.

### 5. Continuous Deployment

- **GitHub Actions:** Runs automated checks on pushes and pull requests.
- **Vercel:** Can automatically deploy updates from the configured Git branch.
- **Render:** Can automatically deploy backend updates from the configured Git branch.

Production credentials should always remain in the respective hosting providers' environment settings.

---

## Security Considerations

- Passwords are hashed using bcrypt before storage.
- Protected routes require JWT authentication.
- Database queries use parameterised statements.
- Itinerary operations are scoped to the authenticated user.
- API credentials are handled on the backend.
- CORS and rate limiting help restrict unwanted requests.
- HTTPS should be enabled in production.

The current frontend stores JWT tokens in browser local storage. A future security improvement would be migrating to secure, HttpOnly cookies with appropriate CSRF protection.

---

## Current Scope and Future Improvements

Travora currently focuses on personalised itinerary generation and saved-trip management.

Potential future improvements include:

- Automated API integration and end-to-end testing.
- More comprehensive itinerary editing.
- Integration with verified maps and travel information providers.
- Live weather and location-based recommendations.
- Better monitoring, logging, and operational observability.
- More robust handling of AI response failures and generation limits.

Travora does not currently provide confirmed flight or hotel bookings, real-time booking availability, or guaranteed travel prices.

---

## License

This project is available for educational and portfolio purposes. Add a license to the repository if you intend to grant explicit reuse or distribution permissions.

