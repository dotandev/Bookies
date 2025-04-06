import { Request, Response } from "express";
import { CustomError, CustomSuccess } from "../middlewares";
import { Genres } from "../models";
import { AuthenticatedRequest, IGenre } from "../types";


export class GenreController {

    public async getGenres(req: Request, res: Response) {
        try {
            const { page = 1, limit = 10 } = req.query;
            console.log("page", page);
            const genres = await Genres.find()
                .limit(Number(limit))
                .skip((Number(page) - 1) * Number(limit))
            if (!genres) {
                throw new CustomError(404, "Genres not found").sendResponse(res);
            }
            console.log("genres", genres);
            const totalGenres = await Genres.countDocuments();
            const totalPages = Math.ceil(totalGenres / Number(limit));
            let data = {
                totalGenres,
                totalPages,
                currentPage: Number(page),
                genres,
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async getGenreById(req: Request, res: Response) {
        try {
            const genre = await Genres.findById(req.params.genreId);
            if (!genre) {
                throw new CustomError(404, "Genre not found").sendResponse(res);
            }
            const data = {
                genre,
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async createGenre(req: AuthenticatedRequest, res: Response) {
        try {
            const isGenreExist = await Genres.findOne({ slug: req.body.slug, userId: req.user.userId });
            if (!req.body.slug) {
                throw new CustomError(400, "Slug is required").sendResponse(res);
            }
            if (isGenreExist) {
                throw new CustomError(409, "Genre already exists").sendResponse(res);
            }
            const genre = new Genres({
                ...req.body,
                userId: req.user.userId,
            });
            await genre.save();
            const data = {
                genre,
            }
            throw new CustomSuccess(201, "Genre created successfully", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async updateGenre(req: AuthenticatedRequest, res: Response) {
        try {
            const genre = await Genres.findByIdAndUpdate(req.params.genreId, req.body, { new: true });
            if (!genre) {
                throw new CustomError(404, "Genre not found").sendResponse(res);
            }
            const data = {
                genre,
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async deleteGenre(req: AuthenticatedRequest, res: Response) {
        try {
            const genre = await Genres.findByIdAndDelete(req.params.genreId);
            if (!genre) {
                throw new CustomError(404, "Genre not found").sendResponse(res);
            }
            const data = {
                message: "Genre deleted successfully",
            }
            throw new CustomSuccess(200, "Success", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }
}
