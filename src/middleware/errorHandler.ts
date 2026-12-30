import { ErrorRequestHandler } from "express";
import { HttpError } from "../error";

const isDev = process.env.NODE_ENV === "development";

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  console.error(`[${req.method} ${req.originalUrl}]`, err);

  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      error: err.message,
      ...(err.field && { field: err.field }),
      ...(isDev && { stack: err.stack, cause: err.cause }),
    });
  }

  res.status(500).json({
    error:
      isDev && err instanceof Error ? err.message : "Internal Server Error",
    ...(isDev && err instanceof Error && { name: err.name, stack: err.stack }),
  });
};
