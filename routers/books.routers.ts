import express from "express";
import { BooksController, bookService } from "../controllers/books.controllers";
import { BookService } from "../services/books.services";
import { Books } from "../models/books.models";
import { Authenticator } from "../middlewares/auth";
import { IBook } from "../types/book";


const authenticator = new Authenticator();
const booksController = new BooksController(bookService);
export const booksRouter = express.Router();


const {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} = booksController;

const {
    authenticate,
    authorize,
    validateRequest
} = authenticator;

booksRouter.get("/", getBooks).post("/", authenticate, createBook).get("/search", authenticate, getBooks).put(":bookId", authenticate, updateBook).delete("/:bookId", authenticate, deleteBook);


