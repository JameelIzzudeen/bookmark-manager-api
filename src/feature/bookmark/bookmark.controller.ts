import { RequestHandler } from "express";
import * as bookmarkService from "./bookmark.service";
import { BadRequestError, NotFoundError, ConflictError } from "../../error";
import { DatabaseError } from "pg";

const constraintFields: Record<string, string> = {
  bookmarks_url_key: "URL",
};

export const getBookmarks: RequestHandler = async (_req, res, next) => {
  try {
    const response = await bookmarkService.findAllBookmarksWithTags();
    if (!response) {
      throw new NotFoundError("No Data Found");
    }
    return res.status(200).json(response);
  } catch (err) {
    next(err);
  }
};

export const getBookmark: RequestHandler = async (req, res, next) => {
  try {
    const id = Number(req.params.bookmarkId);
    if (!id) {
      throw new BadRequestError("Bad Request");
    }
    const response = await bookmarkService.findBookmarkById(id);
    if (!response) {
      throw new NotFoundError("No Data Found");
    }
    return res.status(200).json(response);
  } catch (err) {
    next(err);
  }
};

export const getBookmarkByName: RequestHandler = async (req, res, next) => {
  try {
    const title = String(req.query.title);
    const response = await bookmarkService.findBookmarkByName(title);
    return res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

export const addBookmark: RequestHandler = async (req, res, next) => {
  try {
    const { title, url } = req.body;
    if (!title || !url) {
      throw new BadRequestError("Bad Reqest");
    }

    const response = await bookmarkService.createBookmark(title, url);

    if (!response) {
      throw new BadRequestError("Something bad happen");
    }
    res.status(201).end();
  } catch (err) {
    if (err instanceof DatabaseError && err.code === "23505") {
      return next(
        new ConflictError("URL already exist", {
          field: constraintFields[err.constraint ?? ""],
          cause: err,
        }),
      );
    }
    next(err);
  }
};

export const addTagToBookmark: RequestHandler = async (req, res, next) => {
  try {
    const bookmark_id = Number(req.params.bookmarkId);
    const tag_id = Number(req.params.tagId);
    const response = await bookmarkService.addTag(bookmark_id, tag_id);
    return response ? res.status(201).json(response) : res.status(204).end();
  } catch (error: any) {
    if (error.code === "23503")
      return next(new NotFoundError("Tag or bookmark not found"));
    next(error);
  }
};

export const removeTagFromBookmark: RequestHandler = async (req, res, next) => {
  try {
    const bookmark_id = Number(req.params.bookmarkId);
    const tag_id = Number(req.params.tagId);
    const response = await bookmarkService.removeTag(bookmark_id, tag_id);
    if (!response) throw new NotFoundError("Bookmark Tag not found");
    res.status(204).end();
  } catch (error: any) {
    next(error);
  }
};

export const deleteBookmark: RequestHandler = async (req, res, next) => {
  try {
    const bookmark_id = Number(req.params.bookmarkId);
    const response = await bookmarkService.deleteBookmark(bookmark_id);
    if (!response) throw new NotFoundError("Bookmark not found");
    return res.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const updateBookmark: RequestHandler = async (req, res, next) => {
  try {
    const bookmark_id = Number(req.params.bookmarkId);
    const { title, url } = req.body;
    const response = await bookmarkService.updateBookmark(
      bookmark_id,
      title,
      url,
    );
    if (!response) {
      throw new NotFoundError("Bookmark not found");
    }
    return res.status(204).end();
  } catch (error) {
    next(error);
  }
};
