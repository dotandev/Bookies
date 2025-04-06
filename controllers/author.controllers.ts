import { CustomError, CustomSuccess } from "../middlewares";
import { Authors, Books, Genres } from "../models";
import { AuthenticatedRequest, IBook } from "../types";
import { Request, Response } from "express";

export class AuthorController {

    public async getAuthors(req: Request, res: Response) {
        try {
            const { page = 1, limit = 10 } = req.query;
            console.log("page", page);
            const authors = await Authors.find()
                .limit(Number(limit))
                .skip((Number(page) - 1) * Number(limit))
            if (!authors) {
                throw new CustomError(404, "Authors not found").sendResponse(res);
            }
            console.log("Authors", authors);
            const totalAuthors = await Authors.countDocuments();
            const totalPages = Math.ceil(totalAuthors / Number(limit));
            let data = {
                totalAuthors,
                totalPages,
                currentPage: Number(page),
                authors,
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async getAuthorById(req: Request, res: Response) {
        try {
            const author = await Authors.findById(req.params.authorId);
            if (!author) {
                throw new CustomError(404, "Author not found").sendResponse(res);
            }
            const data = {
                author,
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async createAuthor(req: AuthenticatedRequest, res: Response) {
        try {
            const { genres } = req.body;
            if (!req.body.uniqueName) {
                throw new CustomError(400, "Unique name is required").sendResponse(res);
            }
            const isAuthorExist = await Authors.findOne({ uniqueName: req.body.uniqueName, userId: req.user.userId });
            if (isAuthorExist) {
                throw new CustomError(409, "Author already exists").sendResponse(res);
            }
            for (const genreId of genres) {
                const genre = await Genres.findById(genreId);
                if (!genre) {
                    throw new CustomError(404, `Genre with id ${genreId} not found`).sendResponse(res);
                }
            }
            const author = new Authors({
                ...req.body,
                userId: req.user.userId,
            });
            await author.save();
            const data = {
                author,
            }
            throw new CustomSuccess(201, "Author created successfully", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async updateAuthor(req: AuthenticatedRequest, res: Response) {
        try {
            const author = await Authors.findByIdAndUpdate(req.params.authorId, req.body, { new: true });
            if (!author) {
                throw new CustomError(404, "Author not found").sendResponse(res);
            }
            const data = {
                author,
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async deleteAuthor(req: AuthenticatedRequest, res: Response) {
        try {
            const author = await Authors.findByIdAndDelete(req.params.authorId);
            if (!author) {
                throw new CustomError(404, "Author not found").sendResponse(res);
            }
            const data = {
                message: "Author deleted successfully",
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }
}
