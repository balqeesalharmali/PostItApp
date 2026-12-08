import mongoose from "mongoose";
const UserSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    ProfilePic:{
        type:String,
        default:"",
    }
});
const UserModel= mongoose.model("userinfos"/*table name*/,UserSchema);
export default UserModel;
