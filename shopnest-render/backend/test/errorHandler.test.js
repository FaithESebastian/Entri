import assert from "node:assert/strict";
import test from "node:test";
import { errorHandler } from "../src/middleware/errorHandler.js";

function handle(error, headersSent = false) {
  const response = {
    headersSent,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
  let forwardedError;

  errorHandler(error, {}, response, (nextError) => {
    forwardedError = nextError;
  });

  return { response, forwardedError };
}

test("formats application errors with their HTTP status", () => {
  const { response } = handle(
    Object.assign(new Error("Order not found."), {
      statusCode: 404,
      errorCode: "NOT_FOUND",
    }),
  );

  assert.equal(response.statusCode, 404);
  assert.deepEqual(response.body, {
    error: {
      code: "NOT_FOUND",
      message: "Order not found.",
      status: 404,
    },
  });
});

test("formats malformed JSON as a client error", () => {
  const { response } = handle(
    Object.assign(new SyntaxError("parser detail"), {
      status: 400,
      type: "entity.parse.failed",
    }),
  );

  assert.equal(response.statusCode, 400);
  assert.deepEqual(response.body.error, {
    code: "MALFORMED_JSON",
    message: "Malformed JSON request body.",
    status: 400,
  });
});

test("hides unexpected error details from clients", () => {
  const originalError = console.error;
  console.error = () => {};
  try {
    const { response } = handle(new Error("database credentials"));
    assert.equal(response.statusCode, 500);
    assert.deepEqual(response.body.error, {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected server error occurred.",
      status: 500,
    });
  } finally {
    console.error = originalError;
  }
});

test("delegates when response headers have already been sent", () => {
  const error = new Error("stream failure");
  const { response, forwardedError } = handle(error, true);

  assert.equal(forwardedError, error);
  assert.equal(response.statusCode, undefined);
  assert.equal(response.body, undefined);
});
