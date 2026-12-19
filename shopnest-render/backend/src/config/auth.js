import jwt from "jsonwebtoken";

const issuer = "shopnest-api";
const audience = "shopnest-client";

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 bytes.");
  }
  return secret;
}

export function createAccessToken(userId) {
  return jwt.sign({}, getJwtSecret(), {
    algorithm: "HS256",
    audience,
    expiresIn: "1h",
    issuer,
    subject: String(userId),
  });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, getJwtSecret(), {
    algorithms: ["HS256"],
    audience,
    issuer,
  });
}
