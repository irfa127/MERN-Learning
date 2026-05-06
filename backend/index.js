import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./db_config/db.js";
import Product from "./model/product.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6000;

// middleware
app.use(express.json());
app.use(cors());

 
 app.post("/api" ,async(req, res)=>{
      const {name , price, description} = req.body

      try{
        const newProduct =  await Product({name , price, description})
        await newProduct.save()
        res.json({message:"Product successfull"}).status(201)

      }
      catch(err){
        res.json({message:err.message}).status(400)
      }

 })

 
// routes
app.get("/", async(req, res) => {
    try{
        const newProduct =  await Product.find({})
        res.json({message:"Product successfull" , data:newProduct}).status(200)
      }
      catch(err){
        res.json({message:err.message}).status(400)
      }
});




// start server AFTER DB connect
 
app.listen(PORT, () => {
    connectDB()
    console.log(`http://localhost:${PORT}`);
});
 