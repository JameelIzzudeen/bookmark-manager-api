import { Router } from "express";
import * as tagController from "./tag.controller";

const router = Router();

router.post("/", tagController.createNewTag);

router.get("/", tagController.getTagByName);

router.delete("/:tagId", tagController.deleteTag);

export default router;
