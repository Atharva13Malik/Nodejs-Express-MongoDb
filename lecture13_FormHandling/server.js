import express from 'express'

const app=express()

app.use(express.urlencoded({extended:true}));  //urlencided ek middleware h 
const port=1000;

app.get('/',(req,res)=>{
  res.render('index.ejs')
})

// Jbb hmm from ko post krenge toh vo particular route meh jaega  ,aur route se database meh save hoga

app.post('/form-submit',(req,res)=>{
  console.log(req.body)  // req.body ,jo form submit kiya h uski body
  res.json({
    message:'Your form has been submitted',
    success:true
  })
})

// Hmm express se data req.body ke through lete h 

app.listen(port,()=>{
  console.log(`Server is running on port: ${port}`)
})