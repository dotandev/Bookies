import { UserController } from "../controllers";
import { Authenticator } from "../middlewares";

const authenticator = new Authenticator();
const userController = new UserController();
import { BookiesRouter } from "../types";


export const userRouter = BookiesRouter();




const {
    CreateUser,
    LoginUser,
} = userController;

const {
    authenticate,
    authorize,
    validateRequest
} = authenticator;

userRouter
    .post("/register", CreateUser)
    .post("/login", LoginUser)


// ⁠POST /api/register (user registration)
// •⁠  ⁠POST /api/login (user login)



