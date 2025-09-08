//console.log("File Handling");

import { error } from 'console';
import {readFile , writeFile, appendFile,mkdir} from 'fs/promises'  //

//read File
const read_File=async(fileName)=>{
  const data=await readFile(fileName,"utf-8");
  console.log(data);
};

//read_File('sample.txt');

//create File
const create_File=async(fileName,content)=>{
  await (writeFile(fileName,content));
  console.log("File Created Successfully");
}

//create_File("ai.py','this is a testing File");
 await console.log(create_File('app.jsx',"This is a testing File"));  //await function returns promise only thats why Promise{<Pending>} is appearing in terminal


 //Add Content to File

 const AppendFile= async(fileName,content)=>{
  await appendFile(fileName,content);
  console.log("extra content added successfully");
 }

 appendFile('App.jsx',"This is extra content \n");


 //Create Folder or Directory

 const create_dir=async(dir)=>{
  await mkdir(dir,{recursive:true});
 }
 create_dir('Study');

 const create_dir2=async(dir)=>{
  try{
   await mkdir(dir,{recursive:true});
  }catch{
   console.log(error);
  }
 }

create_dir2('src/components/py') //src ke andar components aur componenets ke andar py




