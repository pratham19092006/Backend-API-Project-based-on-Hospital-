const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = "Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((value) => value.message)
      .join(", ");
  } else if (err.code === 11000) {
    statusCode = 400;
    message = "Patient ID already exists";
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid patient ID";
  } else if (err.message) {
    message = err.message;
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
};

module.exports = errorHandler;
