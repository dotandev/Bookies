import bcrypt from "bcryptjs";
import crypto from "crypto";


export class Hasher {
    private saltRounds: number;
    
    constructor(saltRounds: number = 10) {
        this.saltRounds = saltRounds;
    }
    
    public async hashPassword(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(this.saltRounds);
        return bcrypt.hash(password, salt);
    }
    
    public async comparePassword(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
    
    public generateToken(length: number = 32): string {
        return crypto.randomBytes(length).toString("hex");
    }
}