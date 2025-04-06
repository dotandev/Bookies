import { Router } from "express";
import { AuthorController } from "../controllers";
import { Authenticator, createValidatorMiddleware } from "../middlewares";
import { BookiesRouter } from "../types";
import { AuthorValidator } from "../validators/author.validator";


const authenticator = new Authenticator();
const authorController = new AuthorController();
export const authorAuthRouter = BookiesRouter();
export const authorRouter = Router();
const authorValidator = new AuthorValidator();
const authorValidatorMiddleware = createValidatorMiddleware(authorValidator);


const {
    getAuthors,
    createAuthor,
    getAuthorById,
    updateAuthor,
    deleteAuthor,
} = authorController;

const {
    authenticate,
    authorize,
    validateRequest
} = authenticator;

const {
    validateId,
    validateCreate,
    validateUpdate,
} = authorValidatorMiddleware

authorRouter
.get("/", getAuthors)
.get("/:authorId", authenticate, validateId(":authorId"), getAuthorById)

authorAuthRouter
.post("/", authenticate, createAuthor)
.put("/:authorId", authenticate, validateId(":authorId"), updateAuthor)
.delete("/:authorId", authenticate, validateId(":authorId"), deleteAuthor);


// •⁠  ⁠GET /api/authors (get all authors)
// •⁠  ⁠POST /api/authors (create new author)
// •⁠  ⁠GET /api/authors/{authorId} (get author by ID)
// •⁠  ⁠PUT /api/authors/{authorId} (update author)
// •⁠  ⁠DELETE /api/authors/{authorId} (delete author)
