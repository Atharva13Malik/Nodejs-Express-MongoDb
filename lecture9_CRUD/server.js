import express from 'express'

const app=express();

// C=> Create => POST 
// R=> Read=> GET
// U=> Get=> PUT 
// D=> Delete =>DELETE 

app.get('/suman',(req,res)=>{
  res.send("This is response");
})




const port=2000;
app.listen(port,()=>{
  console.log(`Server is Running on port ${port}`);
})