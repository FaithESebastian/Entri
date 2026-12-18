# ShopNest - Full-Stack E-commerce App

Module-End Assignment 4: a ShopNest React frontend connected to an Express,
MongoDB, and JWT backend.

## Features

- Product listing and detail APIs, with optional category and maximum-price
  filters.
- User registration and login with bcrypt password hashing and JWT
  authentication.
- Admin-only product creation, update, and deletion.
- Authenticated order creation and history, with admin-only status updates.
- Centralized API error handling and an origin allowlist for CORS.

## Project structure

```text
frontend/
  src/            React application
  public/         Static assets
  products.json   Bundled fallback catalog
  netlify.toml    Netlify build and SPA routing configuration
backend/
  config/       Database and environment configuration
  controllers/  Authentication, product, and order handlers
  middleware/   Authentication and error handling
  models/       User, product, and order schemas
  routes/       Express API routes
  scripts/      Product seeding and admin promotion
  products.json Product catalog used by the seed script
postman/        ShopNest API Postman collection
```

The frontend and backend each keep a catalog copy so either deployable folder
works independently. Keep `frontend/products.json` and `backend/products.json`
in sync when updating the catalog.

## Requirements

- Node.js 18 or newer
- MongoDB, either local or hosted

## Local setup

From the project directory, create a local environment file and install the
frontend dependencies:

```sh
Copy-Item backend\.env.example .env
cd frontend
npm install
Copy-Item .env.example .env
```

Set the root `.env` values for your local backend. The backend reads this file
from the project root.

```dotenv
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/shopnest
JWT_SECRET=replace-with-a-random-secret-of-at-least-32-characters
JWT_EXPIRES_IN=1d
CORS_ORIGINS=http://localhost:5173,https://your-site.netlify.app
```

Generate a private secret for `JWT_SECRET` with:

```sh
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Install backend dependencies and seed the product catalog from the project
directory:

```sh
cd backend
npm install
npm run seed
```

Start the backend from `backend/`:

```sh
npm run dev
```

In another terminal, start the frontend from `frontend/`:

```sh
cd frontend
npm run dev
```

The frontend is available at `http://localhost:5173` and proxies `/api` to the
backend at `http://localhost:5001`. `GET http://localhost:5001/api/health`
checks the API.

## API endpoints

All endpoints are prefixed with `/api`.

| Method | Path                 | Access        | Description                                               |
| ------ | -------------------- | ------------- | --------------------------------------------------------- |
| POST   | `/auth/register`     | Public        | Register a user with `name`, `email`, and `password`      |
| POST   | `/auth/login`        | Public        | Log in with `email` and `password`                        |
| GET    | `/auth/me`           | Authenticated | Get the current user                                      |
| GET    | `/products`          | Public        | List products; optional `category` and `maxPrice` filters |
| GET    | `/products/:id`      | Public        | Get a product                                             |
| POST   | `/products`          | Admin         | Create a product                                          |
| PUT    | `/products/:id`      | Admin         | Update a product                                          |
| DELETE | `/products/:id`      | Admin         | Delete a product                                          |
| POST   | `/orders`            | Authenticated | Create an order                                           |
| GET    | `/orders/my`         | Authenticated | Get the current user's populated orders                   |
| PUT    | `/orders/:id/status` | Admin         | Set an order status                                       |

Send authenticated requests with the header
`Authorization: Bearer <token>`. Public registration creates a regular user.
To promote an account to admin from a trusted local shell, run from `backend/`:

```sh
npm run promote-admin -- user@example.com
```

Create an order by sending product IDs and quantities; the API looks up product
names and prices and calculates the total:

```json
{
  "items": [{ "productId": "<product-id>", "quantity": 2 }]
}
```

Order statuses are `pending`, `shipped`, and `delivered`. Errors use the
structured response shape `{ "error": { "code": "...", "message": "..." } }`.

## Postman

Import `postman/ShopNest API.postman_collection.json` into Postman. Its
`baseUrl` collection variable defaults to `http://localhost:5001/api`. After
deploying the backend, set it to the live API base URL ending in `/api`.

## Deployment

Deploy the frontend and backend as separate services. MongoDB Atlas is a hosted
database service, not a folder to upload; the backend connects to it using the
private `MONGODB_URI` environment variable.

### Netlify frontend

Create a Netlify site from this repository and set its base directory to
`faithesebastian/Module-End-Assignment-4/frontend` (or `frontend/` if the
assignment folder is the repository root). `frontend/netlify.toml` configures
the build command (`npm run build`), publish directory (`dist`), and SPA route
fallback. It currently sets `VITE_API_BASE_URL` to
`https://cart-294e.onrender.com/api`; change that value if the Render service
URL changes.

In Render, set `CORS_ORIGINS` to the exact deployed Netlify site origin (for
example, `https://your-shop.netlify.app`) so browser requests are allowed.

### MongoDB Atlas

Create an Atlas cluster and database user, then add the Render service's
outbound IP addresses to the Atlas network access list. Copy the Atlas
connection string into Render as `MONGODB_URI`; replace any placeholders with
the actual database user, password, and database name. Do not put this URI in
frontend variables or commit it to the repository.

### Render backend

The repository includes a Render Blueprint at `render.yaml`. Create a Render
Web Service from the current `Fazifazz/Students_Assignments` repository, using:

- **Root Directory:** `faithesebastian/Module-End-Assignment-4/backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`

Set these environment variables privately in Render:

- `MONGODB_URI`: your MongoDB Atlas connection string
- `JWT_SECRET`: a new random secret of at least 32 characters
- `CORS_ORIGINS`: the exact deployed Netlify origin (for example
  `https://your-shop.netlify.app`); add `http://localhost:5173` only if local
  browser development still needs API access

After the backend is deployed and connected to Atlas, seed the catalog once by
running `npm run seed` in the Render service shell. The seed data is
`backend/products.json`.

Deploy the frontend after setting `VITE_API_BASE_URL`. Never commit `.env`
files or put database credentials in the Postman collection. A MongoDB URI
with credentials was previously present in the environment example; rotate
that Atlas database user's password before using the cluster.
