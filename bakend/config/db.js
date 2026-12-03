const mongoose =require('mongoose');

const connectDb=async ()=>{
  try{
    await mongoose.connect(process.env.MONGO_URI);

    console.log("database has been connected")
  }
  catch(err){
    console.error('mongo connection failed',err.message);
    process.exit(1);
  }
}
module.exports=connectDb;