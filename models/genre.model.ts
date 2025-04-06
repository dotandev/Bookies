import mongoose, { Schema, model } from "mongoose";
import { IGenre } from "../types";

const GenreSchema = new Schema<IGenre>({
  name: { type: String, required: true, unique: true },
  userId: { type: mongoose.Types.ObjectId, ref: "Users", required: true },
  description: String,
  slug: { type: String, required: true, unique: true },
  iconUrl: String,
  color: String,
  isFiction: { type: Boolean, default: false },
  parentGenre: { type: String, default: null },
},
  { timestamps: true }
);

export const Genres = model<IGenre>("Genres", GenreSchema);
