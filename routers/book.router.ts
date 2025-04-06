import { Request, Router } from "express";
import { BookController } from "../controllers";
import { Authenticator } from "../middlewares";
import { AuthenticatedRequest, BookiesRouter, IBook } from "../types";
import { Books } from "../models";
import { get } from "mongoose";

const authenticator = new Authenticator();
export const bookController = new BookController();
export const authBookRouter = BookiesRouter();
export const bookRouter = Router();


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
    
    validateRequest
} = authenticator;

let req: AuthenticatedRequest
let res: Response

bookRouter
    // .get("/", getBooks)
    // .get("/:bookId", getBookById)
    // .get("/slug/:slug", getBookBySlug)
    
authBookRouter    
    // .post("/", authenticate, createBook)
    .put(":bookId", authenticate, updateBook)
    .delete("/:bookId", authenticate, deleteBook)
    .patch("/:bookId/authors", authenticate, assignAuthors)
    .patch("/:bookId/genres", authenticate, assignGenres)
    .delete("/:bookId/authors", authenticate, removeAuthors)
    .delete("/:bookId/genres", authenticate, removeGenres)
    .get("/:bookId/authors", authenticate, getAuthors)
    .get("/:bookId/genres", authenticate, getGenres);
    

    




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
