import express, { Application, Express } from "express";
import { Database } from "./utils/db";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { config } from "./config/config";
import { booksRouter } from "./routers/books.routers";


const database = new Database(config.db.mongo);

const {
    connectMongo,
} = database;


const app: Application = express();
const PORT = process.env.PORT || 3000;



app.use(cors());

app.use(morgan("dev"));

app.use(helmet());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.use("/api/books", router);
app.get("/", (req, res) => {
    res.send("Welcome to the Book API");
});

(async () => {
    try {
        await connectMongo();
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error);
    }
})();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
