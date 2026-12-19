import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { verifyAccessToken } from "../config/auth.js";
import { User } from "../models/User.js";

function unauthorized(next, message) {
  const error = new Error(message);
  error.statusCode = 401;
  error.errorCode = "UNAUTHORIZED";
  next(error);
}

export async function authenticate(request, response, next) {
  const authorization = request.get("authorization") || "";
  const match = /^Bearer\s+(\S+)$/i.exec(authorization);
  if (!match) {
    unauthorized(next, "A bearer token is required.");
    return;
  }

  let payload;
  try {
    payload = verifyAccessToken(match[1]);
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      unauthorized(next, "The bearer token is invalid or expired.");
      return;
    }
    next(error);
    return;
  }

  if (
    !payload ||
    typeof payload === "string" ||
    typeof payload.sub !== "string" ||
    !mongoose.isValidObjectId(payload.sub)
  ) {
    unauthorized(next, "The bearer token is invalid or expired.");
    return;
  }

  try {
    const user = await User.findById(payload.sub)
      .select("email role")
      .lean();
    if (!user) {
      unauthorized(next, "The bearer token is invalid or expired.");
      return;
    }

    request.user = {
      id: user._id.toString(),
      email: user.email,
      role: user.role === "admin" ? "admin" : "customer",
    };
    next();
  } catch (error) {
    next(error);
  }
}
