import { Document, ObjectId } from "mongoose";

export interface IBookStats {
  reads: number;
  downloads: number;
  ratings: number;
  averageRating: number;
}

export interface IBookEdition {
  isbn: string;
  publishedYear: number;
  language: string;
  pages: number;
  format: "hardcover" | "paperback" | "ebook" | "audiobook";
}

export interface IBook extends Document {
  _id: ObjectId;
  userId: ObjectId;
  title: string;
  slug: string;
  description: string;
  coverUrl: string;
  authors: ObjectId[];
  genres: ObjectId[];
  tags: string[];
  edition: IBookEdition;
  stats: IBookStats;
  published: boolean;
  publishDate?: Date;
  contributors?: ObjectId[]; // e.g. co-authors, editors
  deleted?: boolean;
  createdAt: Date;
  updatedAt: Date;
}
