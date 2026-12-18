import express from "express";
import connectToDatabase from "./config/db.js";

const app = express();

app.use(express.json());

await connectToDatabase();

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ShopNest API is running successfully"
  });
});

// Your API routes here

app.listen(process.env.PORT || 5000, () => {
  console.log("Server is running");
});