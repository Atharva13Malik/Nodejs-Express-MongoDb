import express from 'express'
import mongoose from 'mongoose'

mongoose.connect("mongodb+srv://atharvasanjaymalik_db_user:uDqLBZhJLyrMFHoc@cluster0.13wdhvj.mongodb.net/",{
  dbName:"NodeJs Mastery Course",
}).then(()=>console.log("Mongo Db connected..!")).catch((err)=>{console.log(err)})

const app=express();

const port=1000;

app.listen(port,()=>{console.log(`Server is running on port ${port}`)});