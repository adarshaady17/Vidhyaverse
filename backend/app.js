import express from "express";
import dotenv, { config } from "dotenv";
import ConnectDB, { supabase } from "./util/data.js";

const app=express();
app.use(express.json());
dotenv.config({});

const PORT=process.env.PORT;


await ConnectDB();
app.get("/",(req,res)=>{
  res.send("Hi this is root");
});

app.listen(PORT,()=>{
    console.log(`PORT IS LISTEN ON ${PORT}`);
});