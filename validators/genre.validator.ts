import Joi from "joi";
import { IGenre } from "../types";
import { BaseValidator } from "./base.validator";

export class GenreValidator extends BaseValidator<IGenre> {
  createSchema = Joi.object({
    name: Joi.string().required(),
    userId: Joi.string().required(),
    description: Joi.string().optional(),
    slug: Joi.string().required(),
    iconUrl: Joi.string().optional(),
    color: Joi.string().optional(),
    isFiction: Joi.boolean().optional(),
    parentGenre: Joi.string().allow(null).optional(),
  });

  updateSchema = this.createSchema.fork(
    Object.keys(this.createSchema.describe().keys),
    field => field.optional()
  );
}
