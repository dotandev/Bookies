import { Request, Response } from "express";
import { BookService } from "../services/books.services";
import { IBook } from "../types/book";
import { Books } from "../models/books.models";

export const bookService = new BookService<IBook>(Books);

export class BooksController {
    constructor(private bookService: BookService<IBook>) {
        this.bookService = bookService;
    }

    public async getBooks(_req: Request, res: Response) {
        const books = await this.bookService.findAll();
        res.json(books);
    }

    public async getBookById(req: Request, res: Response) {
        const book = await this.bookService.findById(req.params.bookId);
        book ? res.json(book) : res.status(404).json({ error: "Book not found" });
    }

    public async createBook(req: Request, res: Response) {
        const book = await this.bookService.create(req.body);
        res.status(201).json(book);
    }

    public async updateBook(req: Request, res: Response) {
        const book = await this.bookService.update(req.params.bookId, req.body);
        book ? res.json(book) : res.status(404).json({ error: "Book not found" });
    }

    public async deleteBook(req: Request, res: Response) {
        const deleted = await this.bookService.delete(req.params.bookId);
        deleted ? res.json({ message: "Deleted successfully" }) : res.status(404).json({ error: "Book not found" });
    }
}
