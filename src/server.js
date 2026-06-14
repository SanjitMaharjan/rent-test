import express from "express"
import dotenv  from "dotenv"
import connectDB from "./config/db.js"
import app from "./app.js"

dotenv.config();
connectDB();

const PORT = 3010;

app.listen(PORT,()=>{
    console.log(`Server running at ${PORT}`)
})