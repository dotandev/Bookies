import { Router } from "express";
import { BookController } from "../controllers";
import { Authenticator, createValidatorMiddleware } from "../middlewares";
import { AuthenticatedRequest, BookiesRouter, IBook } from "../types";
import { BookValidator } from "../validators";

const authenticator = new Authenticator();
export const bookController = new BookController();
export const authBookRouter = BookiesRouter();
export const bookRouter = Router();
const bookValidator = new BookValidator();
const bookValidatorMiddleware = createValidatorMiddleware(bookValidator);


const {
    getBooks,
    createBook,
    getBookById,
    getBookBySlug,
    updateBook,
    deleteBook,
    assignAuthors,
    assignGenres,
    removeAuthors,
    removeGenres,
    getAuthors,
    getGenres,
} = bookController;

const {
    authenticate,
} = authenticator;

const {
    validateCreate,
    validateUpdate,
    validateId
} = bookValidatorMiddleware;

let req: AuthenticatedRequest
let res: Response

bookRouter
    .get("/", getBooks)
    .get("/:bookId", validateId(":bookId"), getBookById)
    .get("/slug/:slug", getBookBySlug)
    .get("/:bookId/authors", validateId(":bookId"), getAuthors)
    .get("/:bookId/genres", validateId(":bookId"), getGenres);

authBookRouter
    .post("/", authenticate, validateCreate(), createBook)
    .put("/:bookId", authenticate, validateUpdate(), updateBook)
    .delete("/:bookId", authenticate, validateId(":bookId"), deleteBook)
    .patch("/:bookId/authors", authenticate, validateId(":bookId"), assignAuthors)
    .patch("/:bookId/genres", authenticate, validateId(":bookId"), assignGenres)
    .delete("/:bookId/authors", authenticate, validateId(":bookId"), removeAuthors)
    .delete("/:bookId/genres", authenticate, validateId(":bookId"), removeGenres)







// •⁠  ⁠GET /api/books (get all books)
// •⁠  ⁠POST /api/books (create new book)
// •⁠  ⁠GET /api/books/{bookId} (get book by ID)
// •⁠  ⁠PUT /api/books/{bookId} (update book)
// •⁠  ⁠DELETE /api/books/{bookId} (delete book)

//⁠Relationship Management - Assign authors and genres to books


// •⁠  ⁠POST /api/books/{bookId}/authors (assign authors to book)
// •⁠  ⁠POST /api/books/{bookId}/genres (assign genres to book)
// •⁠  ⁠DELETE /api/books/{bookId}/authors (remove authors from book)
// •⁠  ⁠DELETE /api/books/{bookId}/genres (remove genres from book)
// •⁠  ⁠GET /api/books/{bookId}/authors (get authors of a book)
// •⁠  ⁠GET /api/books/{bookId}/genres (get genres of a book)
