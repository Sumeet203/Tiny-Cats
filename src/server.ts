import dotenv from "dotenv"
dotenv.config();
import app from "./app.ts";
import { connectDB } from "./config/db.ts";

connectDB();

const port = process.env.PORT;

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})