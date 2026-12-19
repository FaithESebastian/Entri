export function requireAdmin(request, response, next) {
  if (request.user?.role !== "admin") {
    const error = new Error("Admin access is required.");
    error.statusCode = 403;
    error.errorCode = "FORBIDDEN";
    next(error);
    return;
  }

  next();
}
