import { request } from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";



const userSchema = new mongoose.Schema({

  email: {
    type: String,
    required: [true, "Email is required for creating a user"],
    trim: true,
    lowercase: true,
    match: [/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, 'Please enter a valid email'],
    unique: [true, "Email already exists"]
  },


  name: {
    type: String,
    required: [true, "name is required for creating an account"],

  },


  password: {
    type: String,
    required: [true, "Password is required for creating an account"],
    minlength: [6, "password should be contain more then 6 characters"],
    select: false
  }

}, {

  timestamps: true

})



//this will save Data of user if it is updated
userSchema.pre("save", async function () {

  if (!this.isModified("password")) {
    return;
  }

  const hash = await bcrypt.hash(this.password, 10)
  this.password = hash

  return;

})

userSchema.methods.comparePassword = async function (password) {

  return await bcrypt.compare(password, this.password)

}

const userModel = mongoose.model("user", userSchema)


export default userModel;