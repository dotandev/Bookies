import mongoose, { Schema, model, Types } from "mongoose";
import { IBook } from "../types";

const BookSchema: Schema = new Schema<IBook>(
  {
    title: { type: String, required: true },
    userId: { type: Types.ObjectId, ref: "Users", required: true },
    slug: { type: String, unique: true, required: true },
    description: String,
    coverUrl: String,
    authors: [{ type: Types.ObjectId, ref: "Authors", default: [] }],
    genres: [{ type: Types.ObjectId, ref: "Genres", default: [] }],
    tags: [String],
    edition: {
      isbn: { type: String, required: true },
      publishedYear: Number,
      language: String,
      pages: Number,
      format: {
        type: String,
        enum: ["hardcover", "paperback", "ebook", "audiobook"],
        default: "ebook"
      },
    },
    stats: {
      reads: { type: Number, default: 0 },
      downloads: { type: Number, default: 0 },
      ratings: { type: Number, default: 0 },
      averageRating: { type: Number, default: 0 },
    },
    contributors: [{ type: Types.ObjectId, ref: "Authors" }],
    published: { type: Boolean, default: false },
    publishDate: Date,
    deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Books = model<IBook>("Books", BookSchema);
