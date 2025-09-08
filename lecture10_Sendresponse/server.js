import express from 'express'
import path from 'path'

const app=express()
const mobileproducts=[
  {title:'iphone-15',price:7500},
    {title:'Oneplus-12',price:4500},
    {title:'Google pixel',price:75000},
]

const carsample=[
  {name:'skoda-slavia',price: "14 Lakh"},
  {name:'Ford',price:"40 Lakh"},
  {name:'Ford',price:"Figo"}
]

//Send REsponse
app.get('/',(req,res)=>{

  const dir=path.resolve();  //path.resolve() returns the absolute path of the current working directory (the folder from which you started your Node process).
  const url=path.join(dir,'./index.html'); 
  //console.log("full path= ",url)

//
//res.send(`<h1> This is your response <h1>`)
res.sendFile(url);  //res.sendFile ye file bhejne ke liye
})


// app.get("/",(req,res)=>{
//   res.json({
//     message:"fetched all products",
//     jo_chahe:"de skte hai",
//     products:mobileproducts,
//     sample:carsample,
//     success:true

//   })

// })

const port=1000

app.listen(port,()=>{
  console.log(`Server is running on ${port}`)
})