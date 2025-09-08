// How Mongo Db is connected through atlas with with express

import express from 'express'
import mongoose from 'mongoose';

const app=express();

const port =1000;
mongoose.connect("mongodb+srv://atharvasanjaymalik_db_user:uDqLBZhJLyrMFHoc@cluster0.13wdhvj.mongodb.net/",{
  dbName:"NodeJs Mastery Course"
}
).then(()=>{
  console.log("Mongo Db Connected")})
  .catch((err)=>{console.log(err)})


app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
})