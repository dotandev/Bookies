import mongoose, { Schema, model, Types } from "mongoose";
import { IAuthor } from "../types";

const AuthorSchema: Schema = new Schema<IAuthor>(
  {
    name: { type: String, required: true },
    userId: { type: Types.ObjectId, ref: "Users", required: true },
    uniqueName: { type: String, required: true, unique: true },
    bio: { type: String },
    photoUrl: { type: String },
    dob: { type: Date },
    nationality: { type: String },
    genres: [{ type: Types.ObjectId, ref: "Genre" }],
    isVerified: { type: Boolean, default: false },
    socialLinks: {
      twitter: String,
      website: String,
      instagram: String,
      linkedin: String,
    },
    awards: [String],
    totalBooksPublished: { type: Number, default: 0 },
    followers: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Authors = model<IAuthor>("Authors", AuthorSchema);
