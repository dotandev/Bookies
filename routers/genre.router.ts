import { Router } from "express";
import { GenreController } from "../controllers";
import { Authenticator } from "../middlewares";
import { BookiesRouter } from "../types";
import { get } from "mongoose";


const authenticator = new Authenticator();
const genreController = new GenreController();
export const genreAuthRouter = BookiesRouter();
export const genreRouter = Router();


const {
    getGenres,
    createGenre,
    getGenreById,
    updateGenre,
    deleteGenre,
} = genreController;

const {
    authenticate,
    authorize,
    validateRequest
} = authenticator;

genreRouter
    .get("/", getGenres)
    .get("/:genreId", authenticate, getGenreById)

genreAuthRouter
    .post("/", authenticate, createGenre)
    .put("/:genreId", authenticate, updateGenre)
    .delete("/:genreId", authenticate, deleteGenre);


// •⁠  ⁠GET /api/genres (get all genres)
// •⁠  ⁠POST /api/genres (create new genre)
// •⁠  ⁠GET /api/genres/{genreId} (get genre by ID)
// •⁠  ⁠PUT /api/genres/{genreId} (update genre)
// •⁠  ⁠DELETE /api/genres/{genreId} (delete genre)
