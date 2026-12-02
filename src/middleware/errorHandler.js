
const errorHandler = (err, req, res, next) => {
  console.error("API Error:", err.message);

  // Handle invalid JSON request bodies.
  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    "body" in err
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body.",
    });
  }

  // Handle errors with an explicitly provided status code.
  const statusCode =
    Number.isInteger(err.statusCode) &&
    err.statusCode >= 400 &&
    err.statusCode <= 599
      ? err.statusCode
      : 500;

  // Return a safe error response.
  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error. Please try again later."
        : err.message,
  });
};

module.exports = errorHandler;
