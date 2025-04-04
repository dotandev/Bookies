import { IBook } from "../types/book";
import { IValidator } from "../types/validators";


export class BookValidator implements Partial<IValidator<IBook>> {

    async validateDelete(id: string): Promise<void> {
        if (!id) {
            throw new Error("ID is required");
        }
    }

    async validateGet(id: string): Promise<void> {
        if (!id) {
            throw new Error("ID is required");
        }
    }

    async validateGetAll(): Promise<void> {}
}