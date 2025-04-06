import { Document, ObjectId } from "mongoose";

export interface IAuthorSocials {
  twitter?: string;
  website?: string;
  instagram?: string;
  linkedin?: string;
}

export interface IAuthor extends Document {
  _id: ObjectId;
  userId: ObjectId;
  name: string;
  uniqueName: string;
  bio: string;
  photoUrl?: string;
  dob?: Date;
  nationality?: string;
  genres: ObjectId[]; 
  isVerified: boolean;
  socialLinks?: IAuthorSocials;
  awards?: string[];
  totalBooksPublished: number;
  followers: number;
  createdAt: Date;
  updatedAt: Date;
}
