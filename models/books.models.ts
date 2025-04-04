import mongoose, { Schema } from "mongoose";
import { IBook } from "../types/book";

const BookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: "Author", required: true },
  genre: { type: Schema.Types.ObjectId, ref: "Genre", required: true },
});

export const Books = mongoose.model<IBook>("Book", BookSchema);
