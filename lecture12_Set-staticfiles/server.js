import express from 'express'
import path from 'path'


const app=express();

app.use(express.static(path.join(path.resolve(),'public')))
// (express.static) => built-in middleware in Express that serves static files

// 



app.get('/',(req,res)=>{
res.render('index.ejs')
})

const port=1000;

app.listen(port,()=>{
console.log(`Server is running on the ${port}`)
})