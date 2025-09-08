import http from 'http'

const port=1000;

const server=http.createServer((req,res)=>{
//res.end('<h1>Your request has been accepted</h1>')
console.log(req);

if(req.url=='/wdm'){
  res.end("Welcome to web dev");
}
else if(req.url==='/srk'){
  res.end("We are not able to show anything here");
}
else{
  res.end("Invalid request")
}
})

server.listen(port,()=>{
  console.log(`port is running on ${port}`)
})