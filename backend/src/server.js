import express from "express"
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;



// middleware to parse JSON request bodies
app.use(cors({
    origin : "http://localhost:5173", // Replace with your frontend URL
}));
app.use(express.json());

app.use("/api/notes", rateLimiter ,notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running on PORT:", PORT);
    });
})





