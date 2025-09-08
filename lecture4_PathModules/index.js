import path, { extname } from 'path'

//Jopin 2 or more files
const fullPath1=path.join('/path','index.js','file.java');
const fullPath2 = path.join("folder1", "folder2", "file.txt");
console.log(fullPath1);
console.log(fullPath2);


// absolute path
const absolutepath=path.resolve();

console.log("we are currently working on :",absolutepath);

//extension

const ext=path.extname('resume.pdf','document.docs','photo.png');  //can pass only 1 file at a time 
console.log("extname :",ext)

if(extname=='.pdf' || extname=='.docs'|| extname=='.png'){
  console.log("ok")
}else{
  console.log("not supported");
}


//if u want to pass more that one file than use a loop


const files = ['resume.pdf', 'document.docx', 'photo.png'];

for (const file of files) {
  const ext = path.extname(file);
  if (ext === '.pdf' || ext === '.docx' || ext === '.png') {
    console.log(file, "✅ ok");
  } else {
    console.log(file, "❌ not supported");
  }
}

