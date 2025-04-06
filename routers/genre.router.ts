import { Router } from "express";
import { GenreController } from "../controllers";
import { Authenticator, createValidatorMiddleware } from "../middlewares";
import { BookiesRouter } from "../types";
import { GenreValidator } from "../validators/genre.validator";


const authenticator = new Authenticator();
const genreController = new GenreController();
export const genreAuthRouter = BookiesRouter();
export const genreRouter = Router();
const genreValidator = new GenreValidator()
const genreValidatorMiddleware = createValidatorMiddleware(genreValidator)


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

const {
    validateId
} = genreValidatorMiddleware

genreRouter
    .get("/", getGenres)
    .get("/:genreId", authenticate, validateId(":genreId"), getGenreById)

genreAuthRouter
    .post("/", authenticate, createGenre)
    .put("/:genreId", authenticate, validateId(":genreId"), updateGenre)
    .delete("/:genreId", authenticate, validateId(":genreId"), deleteGenre);


// •⁠  ⁠GET /api/genres (get all genres)
// •⁠  ⁠POST /api/genres (create new genre)
// •⁠  ⁠GET /api/genres/{genreId} (get genre by ID)
// •⁠  ⁠PUT /api/genres/{genreId} (update genre)
// •⁠  ⁠DELETE /api/genres/{genreId} (delete genre)
