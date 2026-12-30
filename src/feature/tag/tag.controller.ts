import { RequestHandler } from "express";
import * as tagService from "./tag.service";
import { BadRequestError, ConflictError, NotFoundError } from "../../error";

export const createNewTag: RequestHandler = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      throw new BadRequestError("Missing Tag Name");
    }
    const response = await tagService.createTag(name);

    return res.status(201).json(response);
  } catch (error: any) {
    if (error.code === "23505") {
      return next(new ConflictError("Tag already exist"));
    }
    next(error);
  }
};

export const deleteTag: RequestHandler = async (req, res, next) => {
  try {
    const tag_id = Number(req.params.tagId);
    const response = await tagService.deleteTag(tag_id);
    if (!response) throw new NotFoundError("Tag not found");
    res.status(204).end();
  } catch (error: any) {
    next(error);
  }
};

export const getTags: RequestHandler = async (req, res, next) => {
  try {
    const response = await tagService.findAllTag();
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

export const getTagByName: RequestHandler = async (req, res, next) => {
  try {
    const name = String(req.query.name);
    if (!name) {
      throw new BadRequestError("Bad Request");
    }
    const response = await tagService.findTagByName(name);
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};
