import app from "./app.js";
import { config } from "./config/env.js";
import connectToDatabase from "./config/db.js";

await connectToDatabase();

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});