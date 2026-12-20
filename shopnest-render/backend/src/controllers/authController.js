import bcrypt from "bcrypt";
import { createAccessToken } from "../config/auth.js";
import { User } from "../models/User.js";

const bcryptRounds = 12;
const allowedFields = ["email", "password"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const bcryptHashPattern = /^\$2[aby]\$\d\d\$[./A-Za-z0-9]{53}$/;

function authError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

function readCredentials(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw authError(400, "An email and password are required.");
  }

  const unknownFields = Object.keys(body).filter(
    (field) => !allowedFields.includes(field),
  );
  if (unknownFields.length) {
    throw authError(400, `Unsupported authentication fields: ${unknownFields.join(", ")}.`);
  }

  if (typeof body.email !== "string" || typeof body.password !== "string") {
    throw authError(400, "An email and password are required.");
  }

  const email = body.email.trim().toLowerCase();
  if (email.length > 254 || !emailPattern.test(email)) {
    throw authError(400, "A valid email address is required.");
  }

  const passwordLength = Array.from(body.password).length;
  const passwordBytes = Buffer.byteLength(body.password, "utf8");
  if (passwordLength < 8 || passwordBytes > 72) {
    throw authError(400, "Password must be at least 8 characters and at most 72 bytes.");
  }

  return { email, password: body.password };
}

function publicUser(user) {
  return {
    id: user._id.toString(),
    email: user.email,
    role: user.role === "admin" ? "admin" : "customer",
  };
}

export function getCurrentUser(request, response) {
  response.json({ user: request.user });
}

export async function register(request, response, next) {
  try {
    const { email, password } = readCredentials(request.body);
    if (await User.exists({ email })) {
      throw authError(409, "An account with that email already exists.");
    }

    const passwordHash = await bcrypt.hash(password, bcryptRounds);
    const user = await User.create({ email, password: passwordHash });
    response.status(201).json({
      token: createAccessToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    next(error);
  }
}

export async function login(request, response, next) {
  try {
    const { email, password } = readCredentials(request.body);
    const user = await User.findOne({ email }).select("+password");
    const passwordMatches =
      user &&
      typeof user.password === "string" &&
      bcryptHashPattern.test(user.password) &&
      (await bcrypt.compare(password, user.password));

    if (!passwordMatches) {
      throw authError(401, "Invalid email or password.");
    }

    response.json({
      token: createAccessToken(user._id),
      user: publicUser(user),
    });
  } catch (error) {
    next(error);
  }
}
