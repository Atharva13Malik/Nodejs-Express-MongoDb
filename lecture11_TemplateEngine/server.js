import express from 'express'

const app=express();

let products=[
  {title:'iphone-16',price:75000},
  {title:'galaxy s24 ultra',price:95000},
  {title:'POCO -F1',price:12000},
  {title:'Sony Live pro',price:13000}

]

app.get('/',(req,res)=>{
  let name='Ram'
  res.render('index.ejs',{name,products}) //ejs file ke liye res.render
})

const port=1000;

// app.get('/cars',(req,res)=>{
//   let Name='Cars'
//   res.render('index.ejs',{Name})
// })

app.listen(port,()=>{
console.log(`Server is running on ${port}`);



})
