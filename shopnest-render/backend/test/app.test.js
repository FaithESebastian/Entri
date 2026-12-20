import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";
import app from "../src/app.js";

test("root lists the available API endpoints", async () => {
  const server = app.listen(0);
  await once(server, "listening");
  const address = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${address.port}/`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      success: true,
      message: "ShopNest API is running",
      endpoints: {
        health: "GET /api/health",
        auth: [
          "POST /api/auth/register",
          "POST /api/auth/login",
          "GET /api/auth/me",
        ],
        products: [
          "GET /api/products?category=&maxPrice=",
          "GET /api/products/:id",
          "POST /api/products (admin)",
          "PUT /api/products/:id (admin)",
          "DELETE /api/products/:id (admin)",
        ],
        orders: [
          "POST /api/orders",
          "GET /api/orders/my",
          "GET /api/orders/:id",
          "GET /api/orders (admin)",
          "PUT /api/orders/:id/status (admin)",
        ],
      },
    });

    for (const path of [
      "/api/auth/me",
      "/api/orders",
      "/api/orders/65f000000000000000000001",
    ]) {
      const protectedResponse = await fetch(
        `http://127.0.0.1:${address.port}${path}`,
      );
      assert.equal(protectedResponse.status, 401, `${path} must require auth`);
    }
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});

test("CORS allows local Vite and the deployed Netlify origin only", async () => {
  const server = app.listen(0);
  await once(server, "listening");
  const address = server.address();

  try {
    for (const origin of [
      "http://localhost:5173",
      "https://shopnestcart.netlify.app",
    ]) {
      const response = await fetch(`http://127.0.0.1:${address.port}/`, {
        headers: { Origin: origin },
      });

      assert.equal(response.status, 200);
      assert.equal(response.headers.get("access-control-allow-origin"), origin);
    }

    const disallowedResponse = await fetch(
      `http://127.0.0.1:${address.port}/`,
      { headers: { Origin: "https://other-site.netlify.app" } },
    );

    assert.equal(disallowedResponse.status, 403);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
});
