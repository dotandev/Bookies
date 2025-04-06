import { Router } from "express";
import { AuthorController } from "../controllers";
import { Authenticator } from "../middlewares";
import { BookiesRouter } from "../types";


const authenticator = new Authenticator();
const authorController = new AuthorController();
export const authorAuthRouter = BookiesRouter();
export const authorRouter = Router();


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

authorRouter
.get("/", getAuthors)
.get("/:authorId", authenticate, getAuthorById)

authorAuthRouter
.post("/", authenticate, createAuthor)
.put("/:authorId", authenticate, updateAuthor)
.delete("/:authorId", authenticate, deleteAuthor);


// •⁠  ⁠GET /api/authors (get all authors)
// •⁠  ⁠POST /api/authors (create new author)
// •⁠  ⁠GET /api/authors/{authorId} (get author by ID)
// •⁠  ⁠PUT /api/authors/{authorId} (update author)
// •⁠  ⁠DELETE /api/authors/{authorId} (delete author)
