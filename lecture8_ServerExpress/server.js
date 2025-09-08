//Routing in Express

import express from 'express'

const app=express();

app.get('/',(req,res)=>{
  res.send("You are requested for home route");
})

app.get('/srk',(req,res)=>{
  res.send("Here is the some infor about srk")
})

const port=2000

app.listen(port,()=>{
  console.log(`Server is running on ${port}`)
})