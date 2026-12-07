import express from "express";
import dotenv from "dotenv";
import connectDB from "./configs/db.js";
dotenv.config();

const app = express();
app.use(express.json());

connectDB();

// check health
app.get("/", (req, res) => {
    res.status(200).json({ message: "Server is running" });
});


const PORT = process.env.PORT || 3001;
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});