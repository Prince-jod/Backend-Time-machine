require('dotenv').config();
const connectDb=require('./config/db');
const app=require('./app');

const PORT =process.env.PORT || 4000

const startServer=async ()=>{
  try{
  await connectDb();

  app.listen(PORT,()=>{
    console.log("server is running on ",PORT);
  })
  }
  catch(err){
    console.error(`server startup failed`,err.message);
    process.exit(1);
  }
}
startServer();