import mongoose from "mongoose";

function connectDB() {

  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("server connected to DB")
    })
    .catch(err => {
      console.log("server is not connected to DB")
      process.exit(1)
    })
}


export default connectDB; 