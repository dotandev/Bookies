import { CustomError, CustomSuccess } from "../middlewares";
import { Authors, Books, Genres } from "../models";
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
            for (const authorId of req.body.authors) {
                const author = await Authors.findById(authorId);
                if (!author) {
                    throw new CustomError(404, `Author with id ${authorId} not found`).sendResponse(res);
                }
            }

            for (const genreId of req.body.genres) {
                const genre = await Genres.findById(genreId);
                if (!genre) {
                    throw new CustomError(404, `Genre with id ${genreId} not found`).sendResponse(res);
                }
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
            const bookId = req.params.bookId;
            const updatePayload = req.body;

            const existingBook = await Books.findById(bookId);
            if (!existingBook) {
                return new CustomError(404, "Book not found").sendResponse(res);
            }

            if (updatePayload.authors?.length) {
                for (const authorId of updatePayload.authors) {
                    const authorExists = await Authors.findById(authorId);
                    if (!authorExists) {
                        return new CustomError(404, `Author with id ${authorId} not found`).sendResponse(res);
                    }

                    if (existingBook.authors.includes(authorId)) {
                        return new CustomError(409, `Author with id ${authorId} is already assigned to this book`).sendResponse(res);
                    }
                }
            }

            if (updatePayload.genres?.length) {
                for (const genreId of updatePayload.genres) {
                    const genreExists = await Genres.findById(genreId);
                    if (!genreExists) {
                        return new CustomError(404, `Genre with id ${genreId} not found`).sendResponse(res);
                    }

                    if (existingBook.genres.includes(genreId)) {
                        return new CustomError(409, `Genre with id ${genreId} is already assigned to this book`).sendResponse(res);
                    }
                }
            }

            if (updatePayload.authors) {
                updatePayload.authors = Array.from(new Set([...existingBook.authors, ...updatePayload.authors]));
            }

            if (updatePayload.genres) {
                updatePayload.genres = Array.from(new Set([...existingBook.genres, ...updatePayload.genres]));
            }

            const updatedBook = await Books.findByIdAndUpdate(
                bookId,
                {
                    ...updatePayload,
                    genres: updatePayload.genres ?? existingBook.genres,
                    authors: updatePayload.authors ?? existingBook.authors,
                },
                { new: true }
            ).populate("authors genres");

            if (!updatedBook) {
                return new CustomError(404, "Book not found after update").sendResponse(res);
            }

            return new CustomSuccess(200, "Book updated successfully", updatedBook).sendResponse(res);

        } catch (err) {
            console.error("Update Book Error:", err);
            return new CustomError(500, "Internal Server Error").sendResponse(res);
        }
    }


    public async deleteBook(req: AuthenticatedRequest, res: Response) {
        try {
            const isBookExist = await Books.findById(req.params.bookId);
            if (!isBookExist) {
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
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

    public async getAuthors(req: Request, res: Response) {
        try {
            const isBookExist = await Books.findById(req.params.bookId);
            if (!isBookExist) {
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
            const isAuthorExist = isBookExist.authors.length > 0;
            if (!isAuthorExist) {
                throw new CustomError(404, "No authors found for this book").sendResponse(res);
            }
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
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
            const genreIds = req.body.genreIds || [];
            for (const genreId of genreIds) {
                const genre = await Genres.findById(genreId);
                if (!genre) {
                    throw new CustomError(404, `Genre with id ${genreId} not found`).sendResponse(res);
                }
                if (book.genres.includes(genreId)) {
                    throw new CustomError(409, `Genre with id ${genreId} already assigned to this book`).sendResponse(res);
                }
            }
            book.genres = Array.from(new Set([...book.genres.map(g => g.toString()), ...genreIds]));
            await book.save();
            throw new CustomSuccess(200, "Genres assigned successfully", book).sendResponse(res);
        }
        catch (err) {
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

    public async getGenres(req: Request, res: Response) {
        try {
            const isBookExist = await Books.findById(req.params.bookId);
            if (!isBookExist) {
                throw new CustomError(404, "Book not found").sendResponse(res);
            }
            const isGenreExist = isBookExist.genres.length > 0;
            if (!isGenreExist) {
                throw new CustomError(404, "No genres found for this book").sendResponse(res);
            }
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
