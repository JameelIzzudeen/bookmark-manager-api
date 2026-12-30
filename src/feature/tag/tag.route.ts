import { Router } from "express";
import * as tagController from "./tag.controller";

const router = Router();

router.post("/", tagController.createNewTag);

router.get("/", (req, res, next) => {
  if (req.query.name !== undefined) {
    return tagController.getTagByName(req, res, next);
  }
  return tagController.getTags(req, res, next);
});

router.delete("/:tagId", tagController.deleteTag);

export default router;
