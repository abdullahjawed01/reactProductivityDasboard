import mongoose  from "mongoose";

import dotenv from "dotenv"

dotenv.config()

async function db(){
    try {
        
    
    let URI = process.env.DB_URI
    await mongoose.connect(URI)
    console.log("Server is connected");} catch (error) {
        console.log(error);
        
    }
}

db()