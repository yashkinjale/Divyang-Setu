// Single source of truth for the JWT signing secret.
// In production the secret MUST come from the environment; a hardcoded
// fallback would let anyone forge login tokens.
const DEV_FALLBACK = "dev-only-insecure-secret";

const getJwtSecret = () => {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable is not set");
  }
  return DEV_FALLBACK;
};

module.exports = { getJwtSecret };
