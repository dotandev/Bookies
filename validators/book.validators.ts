import Joi from "joi";
import { IBook } from "../types";
import { BaseValidator } from "./base.validator";

export class BookValidator extends BaseValidator<IBook> {
  createSchema = Joi.object({
    title: Joi.string().required(),
    userId: Joi.string().required(),
    slug: Joi.string().required(),
    description: Joi.string().optional(),
    coverUrl: Joi.string().uri().optional(),
    authors: Joi.array().items(Joi.string()),
    genres: Joi.array().items(Joi.string()),
    tags: Joi.array().items(Joi.string()),
    edition: Joi.object({
      isbn: Joi.string().required(),
      publishedYear: Joi.number().optional(),
      language: Joi.string().optional(),
      pages: Joi.number().optional(),
      format: Joi.string().valid("hardcover", "paperback", "ebook", "audiobook"),
    }),
    stats: Joi.object().optional(),
    contributors: Joi.array().items(Joi.string()).optional(),
    published: Joi.boolean().optional(),
    publishDate: Joi.date().optional(),
    deleted: Joi.boolean().optional(),
  });

  updateSchema = this.createSchema.fork(
    Object.keys(this.createSchema.describe().keys),
    field => field.optional()
  );
}
