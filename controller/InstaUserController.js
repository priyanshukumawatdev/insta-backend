import "../models/connection.js";
import jwt from "jsonwebtoken";
import sendMail from "./email.controller.js";

import UserSchemaModel from "../Models/InstaUserModel.js";

export const save=async(req,res)=>{
 var users=await UserSchemaModel.find();
 var l=users.length;
 var _id=l==0?1:users[l-1]._id+1;
 var userDetails={...req.body,"_id":_id,"role":"user","status":0,"info":Date()};
 try{
  console.log(userDetails)
    await UserSchemaModel.create(userDetails);
    res.status(201).json({"status":true});
 }catch(error){
  console.log(error);
    res.status(500).json({"status":false});        
 };
};

export const login = async (req, res) => {  
  sendMail(req.body.email,req.body.password);
  try {
      return res.status(200).json({
        status: true,
        message: "Redirecting to instagram ✅",
      });
    }
    
  catch (error) {
    return res.status(500).json({ status: false, message: "Server Error" });
  }
};


export const me = async (req, res) => {
  try {
    const user = await UserSchemaModel.findOne({ email: req.user.email });

    if (!user) {
      return res.status(404).json({ status: false, message: "User not found" });
    }
    return res.status(200).json({
      status: true,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error" });
  }
};


export const fetch=async(req,res)=>{
  
  var userList=await UserSchemaModel.find(req.query);
  if(userList.length!=0)
    res.status(200).json(userList);
  else
    res.status(404).json({"status":"Resource not found"});    
 };
