import { Request, Response } from "express";
import { AuthenticatedRequest, IUser } from "../types";
import { CustomError, CustomSuccess } from "../middlewares";
import { UserService } from "../services";
import { Users } from "../models";
import { Hasher, JWTController } from "../utils";


// export const userService = new UserService<IUser>(Users);
const hasher = new Hasher('secretkhwahelj;42fe30ucehbj3ug3g3cgcvycy73crygcyg8c9cxBKXCBII328');
const jwtController = new JWTController();

// const user = new UserService<IUser>(Users);

export class UserController {
    // constructor(private userService: UserService<IUser>) {
    //     this.userService = userService;
    // }

    public async CreateUser(req: Request, res: Response) {
        try {
            const { email, password, username, firstName, lastName } = req.body as IUser;
            console.log(req.body);
            const existingUser = await Users.findOne({ email });
            console.log(existingUser);
            if (existingUser) {
                throw new CustomError(400, "User already exists");
            }
            const isUsernameTaken = await Users.findOne({ username });
            if (isUsernameTaken) {
                throw new CustomError(400, "Username already taken");
            }
            console.log("hashing password");
            const hashedPassword = hasher.hashPassword(password);
            console.log(hashedPassword);
            const newUser = new Users({
                firstName,
                lastName,
                email,
                username,
                password: hashedPassword,
            });
            console.log("saving user");
            await newUser.save();
            console.log("user saved");
            const data = {
                userId: newUser._id,
                email: newUser.email,
            }
            throw new CustomSuccess(201, "User created successfully", data).sendResponse(res);
        } catch (error) {
            throw new CustomError(500, "Internal Server Error");
        }
    }

    public async LoginUser(req: Request, res: Response) {
        try {
            const { email, password } = req.body as IUser;
            const user = await Users.findOne({ email });
            if (!user) {
                throw new CustomError(401, "Invalid credentials");
            }
            const isPasswordValid = hasher.verifyPassword(
                password,
                user.password
            );
            if (!isPasswordValid) {
                throw new CustomError(401, "Invalid credentials");
            }
            console.log("password verified");
            const token = jwtController.signAccessToken({
                userId: user._id as string,
                email: user.email,
            });
            res.status(200).json({ token });
        } catch (error) {
            throw new CustomError(500, "Internal Server Error");
        }
    }
}
