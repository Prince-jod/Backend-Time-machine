const express =require('express')

const cors=require('cors')

const app=express();

app.use(cors());

app.use(express.json());

app.get('/',(req,res)=>{
  res.status(200).json({
    message:"this is first api for checking",
    user:"you are current user"
  })
})

module.exports=app;