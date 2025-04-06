import { CustomError, CustomSuccess } from "../middlewares";
import { Authors, Books } from "../models";
import { AuthenticatedRequest, IBook } from "../types";
import { Request, Response } from "express";


export class BookController {
    public async getBooks(req: Request, res: Response) {
        try {
            const { page = 1, limit = 10 } = req.query;
            const books = await Books.find()
                .limit(Number(limit))
                .skip((Number(page) - 1) * Number(limit))
                .populate("authors genres");
            const totalBooks = await Books.countDocuments();
            const totalPages = Math.ceil(totalBooks / Number(limit));
            let data = {
                totalBooks,
                totalPages,
                currentPage: Number(page),
                books,
            }

            throw new CustomSuccess(200, "Books fetched successfully", data).sendResponse(res);

        } catch (error) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }


    public async createBook(req: AuthenticatedRequest, res: Response) {
        try {
            const isBookExist = await Books.findOne({ slug: req.body.slug, userId: req.user.userId });
            console.log("isBookExist", isBookExist);
            if (isBookExist) {
                throw new CustomError(409, "Book already exists").sendResponse(res);
            }
            const book = new Books({
                ...req.body,
                userId: req.user.userId,
                authors: req.body.authors || [],
            });
            await book.save();
            throw new CustomSuccess(201, "Book created successfully", book).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error", err).sendResponse(res);
        }
    }

    public async getBookById(req: Request, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId).populate("authors genres");
            if (!book) {
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
            throw new CustomSuccess(200, "Book fetched successfully", book).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async getBookBySlug(req: Request, res: Response) {
        try {
            const book = await Books.findOne({ slug: req.params.slug }).populate("authors genres");
            if (!book) {
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
            throw new CustomSuccess(200, "Book fetched successfully", book).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async updateBook(req: AuthenticatedRequest, res: Response) {
        try {
            const updated = await Books.findByIdAndUpdate(req.params.bookId, req.body, {
                new: true,
            }).populate("authors genres");
            if (!updated) {
                throw new CustomError(404, "Book not found");
            }
            throw new CustomSuccess(200, "Book updated successfully", updated).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async deleteBook(req: AuthenticatedRequest, res: Response) {
        try {
            const deleted = await Books.findByIdAndDelete(req.params.bookId);
            if (!deleted) {
                throw new CustomError(404, "Book not found");
            }
            throw new CustomSuccess(200, "Book deleted successfully", deleted).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async assignAuthors(req: AuthenticatedRequest, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId);
            if (!book) {
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
            const authorIds = req.body.authorIds || [];
            console.log("authorIds", authorIds);
            for (const authorId of authorIds) {
                const author = await Authors.findById(authorId);
                if (!author) {
                    throw new CustomError(404, `Author with id ${authorId} not found`).sendResponse(res);
                }
                if (book.authors.includes(authorId)) {
                    throw new CustomError(409, `Author with id ${authorId} already assigned to this book`).sendResponse(res);
                }
            }
            book.authors = Array.from(new Set([...book.authors.map(a => a.toString()), ...authorIds]));
            await book.save();
            throw new CustomSuccess(200, "Authors assigned successfully", book).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async removeAuthors(req: AuthenticatedRequest, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId);
            if (!book) {
                throw new CustomError(404, "Book not found");
            }

            const idsToRemove = req.body.authorIds as string[] || [] as string[];
            book.authors = book.authors.filter(a => !idsToRemove.includes(a.toString()));
            await book.save();
            
            throw new CustomSuccess(200, "Authors removed successfully", book).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async getAuthors(req: AuthenticatedRequest, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId).populate("authors");
            if (!book) {
                throw new CustomError(404, "Book not found");
            }
            throw new CustomSuccess(200, "Authors fetched successfully", book.authors).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async assignGenres(req: AuthenticatedRequest, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId);
            if (!book) {
                throw new CustomError(404, "Book not found");
            }
            const genreIds = req.body.genreIds || [];
            book.genres = Array.from(new Set([...book.genres.map(g => g.toString()), ...genreIds]));
            await book.save();
            
            throw new CustomSuccess(200, "Genres assigned successfully", book).sendResponse(res);

        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async removeGenres(req: AuthenticatedRequest, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId);
            if (!book) {
                throw new CustomError(404, "Book not found");
            }

            const idsToRemove = req.body.genreIds || [];
            book.genres = book.genres.filter(g => !idsToRemove.includes(g.toString()));
            await book.save();

            throw new CustomSuccess(200, "Genres removed successfully", book).sendResponse(res);

        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }

    public async getGenres(req: AuthenticatedRequest, res: Response) {
        try {
            const book = await Books.findById(req.params.bookId).populate("genres");
            if (!book) {
                throw new CustomError(404, "Book not found");
            }
            throw new CustomSuccess(200, "Genres fetched successfully", book.genres).sendResponse(res);
        } catch (err) {
            throw new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }
}
