import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";
import { getJwtSecret } from "./config/auth.js";
import { connectToDatabase } from "./config/database.js";

const port = Number(process.env.PORT || 5001);
const host = process.env.HOST || "127.0.0.1";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

try {
  getJwtSecret();
} catch (error) {
  console.error("Invalid authentication configuration.", error);
  process.exitCode = 1;
}

if (process.exitCode !== 1) {
  try {
    await connectToDatabase();
  } catch (error) {
    console.error("Unable to connect to MongoDB.", error);
    process.exitCode = 1;
  }
}

if (process.exitCode !== 1) {
  const server = app.listen(port, host, () => {
    console.log(`ShopNest API listening on http://${host}:${port}.`);
  });

  server.on("error", async (error) => {
    console.error(`Unable to start ShopNest API on ${host}:${port}.`, error);
    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      console.error("Unable to disconnect from MongoDB cleanly.", disconnectError);
    }
    process.exitCode = 1;
  });

  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.once(signal, () => {
      server.close(async (error) => {
        if (error) {
          console.error("Unable to close the HTTP server cleanly.", error);
          process.exitCode = 1;
        }

        try {
          await mongoose.disconnect();
        } catch (disconnectError) {
          console.error("Unable to disconnect from MongoDB cleanly.", disconnectError);
          process.exitCode = 1;
        }
      });
    });
  }
}
