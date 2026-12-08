//middle ware to communicate with server database
import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import UserModel from "./Models/UserModel.js";
import bcrypt from "bcrypt";
import PostModel from "./Models/Posts.js";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";




const app=express();
app.use(express.json({limit:"10mb"}));
app.use(cors());
const connectionString=`mongodb+srv://msbakista2_db_user:admin@postitcluster.xilb8wy.mongodb.net/`;
mongoose.connect(connectionString);

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use("/uploads", express.static(__dirname + "/uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); 
  },
});

const upload = multer({ storage: storage });


app.post("/registerUser",async(req,res)=>{
    try{
        const name= req.body.name;
        const email= req.body.email;
        const password= req.body.password;
        const hashedpassword= await bcrypt.hash(password,10);
        const user= new UserModel({
            name:name,
            email:email,
            password:hashedpassword,
        });
        await user.save();
        res.send({user:user,msg:"added!"});
    }catch(error){
        res.status(500).json({error:"An Error Occured!"});
    }
});

app.post("/login",async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await UserModel.findOne({email:email});
        if(!user){
            return res.status(500).json({error: "User not found."});
        }
        console.log(user);
        const passwordMatch = await bcrypt.compare(password,user.password);

        if(!passwordMatch){
            return res.status(401).json({error: "Authentication failed"});
        }
        res.status(200).json({user,message:"Success."})
    } catch(err){
        res.status(500).json({error:err.message});
        
    
    throw err;

    }
});

app.post("/logout",async(req,res)=>{
    res.status(200).json({message:"Logged out successfully"});
});

app.post("/savePost", async (req, res) => {
    try {
      const postMsg = req.body.postMsg;
      const email = req.body.email;
  
      const post = new PostModel({
        postMsg: postMsg,
        email: email,
      });
  
      await post.save();
      res.send({ post: post, msg: "Added." });
    } catch (error) {
      res.status(500).json({ error: "An error occurred" });
    }
  });

  app.get("/getPosts",async(req,res)=>{
    try{
        const posts = await PostModel.find({}).sort({createdAt:-1});
        const countPost = await PostModel.countDocuments({});
        res.send({posts:posts, count:countPost});
    }catch(err){
        console.error(err);
        res.status(500).json({error:"An error occured"});
    }
  });

  app.delete("/deletePost/:id",async(req,res)=>{
    try{
        const id=req.params.id;
        const deletedPost = await PostModel.findByIdAndDelete(id);

        if(!deletedPost){
            return res.status(404).json({msg:"Post not found."});
        }
        res.send ({post:deletedPost,msg:"Deleted succcessfully."});
    }catch(error){
        res.status(500).json({error:"An error occurred."});
    }
  })

  app.put("/updateUserProfile/:email/",async(req,res)=>{
    
    const email = req.params.email;
    const { name, password, ProfilePic } = req.body;

    try{
        const userToUpdate = await UserModel.findOne({email});

        if (!userToUpdate){
            return res.status(404).json({error:"User Not Found"});
        }

         userToUpdate.name=name;

        if(password && password !== userToUpdate.password){
             userToUpdate.password = await bcrypt.hash(password,10);
            
        }

        if (ProfilePic) {
          const base64Data = ProfilePic.replace(
        /^data:image\/\w+;base64,/,
        ""
      );
      const extension = ProfilePic.match(
              /^data:image\/(\w+);base64,/
            )?.[1];
      
            if (!extension) {
              return res.status(400).json({ error: "Invalid image format" });
            }
      
            const filename = Date.now() + "." + extension;
      
            const uploadPath = path.join(__dirname, "uploads");
      
            if (!fs.existsSync(uploadPath)) {
              fs.mkdirSync(uploadPath, { recursive: true });
            }
      
            fs.writeFileSync(
              path.join(uploadPath, filename),
              Buffer.from(base64Data, "base64")
            );
             if (userToUpdate.ProfilePic) {
                    const oldFilePath = path.join(
                      uploadPath,
                      userToUpdate.ProfilePic
                    );
            
                    if (fs.existsSync(oldFilePath)) {
                      fs.unlinkSync(oldFilePath);
                    }
                  }
            
                  userToUpdate.ProfilePic = filename;
                }
        
        console.log("Name:", name);
        console.log("Password received:", !!password);
        console.log("Profile picture received:", !!ProfilePic);
        console.log("Profile picture length:", ProfilePic?.length);
        console.log("User:", userToUpdate);
            await userToUpdate.save();

            res.send({
              user: userToUpdate,
              msg: "Updated successfully"
            });
    }catch(error){
        res.status(500).json({error:error.message});
    }
  });


//listening for any request from the client 
app.listen(3001,()=>{
    console.log("you are connected!");
});
