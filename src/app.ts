import express from "express";
import bookmarkRoute from "./feature/bookmark/bookmark.route";
import tagRoute from "./feature/tag/tag.route";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(express.json());

app.use("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "api healthy",
  });
});

app.use("/api/v1/bookmark", bookmarkRoute);
app.use("/api/v1/tag", tagRoute);
app.use(errorHandler);

export default app;
