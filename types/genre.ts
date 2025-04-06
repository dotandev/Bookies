import { Document, ObjectId } from "mongoose";

export interface IGenre extends Document {
  name: string;
  userId: ObjectId;
  _id: ObjectId;
  description?: string;
  slug: string;
  iconUrl?: string;
  color?: string;
  isFiction: boolean;
  parentGenre?: string; 
  createdAt: Date;
  updatedAt: Date;
}
