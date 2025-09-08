import mongoose from "mongoose";


//ye user ka schema h ,yani konse konse column aayege user ke database table me
const anyNameSchema=new mongoose.Schema({
  name: {type:String,required:true
  },
  email: {type:String,required:true ,unique:true},
  password:{type:String,
    required:true
  },
  age:{type:Number,required:true},
  contact:{type:Number},
  createdAt:{
    type:Date,
    default:Date.now
  }
})  // required true mtlb ,ye field necessary h 

export const UserModel=mongoose.model("users",anyNameSchema);

