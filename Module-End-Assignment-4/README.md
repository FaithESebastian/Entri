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
backend/
  config/       Database and environment configuration
  controllers/  Authentication, product, and order handlers
  middleware/   Authentication and error handling
  models/       User, product, and order schemas
  routes/       Express API routes
  scripts/      Product seeding and admin promotion
src/            React frontend
postman/        ShopNest API Postman collection
```

## Requirements

- Node.js 18 or newer
- MongoDB, either local or hosted

## Local setup

Install the frontend dependencies from the project directory:

```sh
npm install
```

Create a `.env` file in the project root. Keep real credentials out of source
control. The backend loads this root-level file.

```dotenv
VITE_API_BASE_URL=/api
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/shopnest
JWT_SECRET=replace-with-a-random-secret-of-at-least-32-characters
JWT_EXPIRES_IN=1d
CORS_ORIGINS=http://localhost:5173,https://your-site.netlify.app
```

For a hosted MongoDB database, use its connection string for `MONGODB_URI`.
Generate a secret for `JWT_SECRET` with:

```sh
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Install backend dependencies and seed the product catalog:

```sh
cd backend
npm install
npm run seed
```

Start the backend from `backend/`:

```sh
npm run dev
```

In another terminal, start the frontend from the project root:

```sh
npm run dev
```

The frontend is available at `http://localhost:5173`. The backend listens on
port `5001` by default; `GET http://localhost:5001/api/health` checks its
health.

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

## Render deployment

The project is in the `Module-End-Assignment-4` subdirectory of the
`FaithESebastian/Entri` repository. When creating a Render Blueprint, set its
Blueprint file path to `Module-End-Assignment-4/render.yaml`. To configure the
API service manually, create a Render Web Service and use:

- **Root Directory:** `Module-End-Assignment-4/backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`

The root directory must contain the backend `package.json`; do not set it to
the frontend `src` directory. If Render reports that it cannot find
`package.json`, check the service's **Root Directory** and ensure it is
`Module-End-Assignment-4/backend`.

Set these environment variables privately in Render:

- `MONGODB_URI`: your hosted MongoDB connection string
- `JWT_SECRET`: a new random secret of at least 32 characters
- `CORS_ORIGINS`: `http://localhost:5173` and the exact deployed Netlify origin,
  comma-separated

Render provides the public service URL after deployment. Set the frontend's
`VITE_API_BASE_URL` to that URL ending in `/api`, then rebuild and redeploy the
frontend. Never commit `.env` files or put database credentials in the
Postman collection.
