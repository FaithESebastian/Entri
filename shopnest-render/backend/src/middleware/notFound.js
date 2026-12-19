export function notFoundHandler(request, response, next) {
  const error = new Error("API route not found.");
  error.statusCode = 404;
  error.errorCode = "NOT_FOUND";
  next(error);
}
