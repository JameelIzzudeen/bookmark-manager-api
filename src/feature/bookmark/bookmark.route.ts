import { Router } from "express";
import * as bookmarkController from "./bookmark.controller";

const router = Router();

router.get("/", (req, res, next) => {
  if (req.query.title !== undefined) {
    return bookmarkController.getBookmarkByName(req, res, next);
  }
  return bookmarkController.getBookmarks(req, res, next);
});
router.get("/:bookmarkId", bookmarkController.getBookmark);

router.post("/", bookmarkController.addBookmark);

router.put("/:bookmarkId/:tagId", bookmarkController.addTagToBookmark);

router.patch("/:bookmarkId", bookmarkController.updateBookmark);

router.delete("/:bookmarkId/:tagId", bookmarkController.removeTagFromBookmark);
router.delete("/:bookmarkId", bookmarkController.deleteBookmark);

export default router;
