const express =require('express')
const investigationRoutes = require('./routes/investigationRoutes');
const cors=require('cors')
const codeAnalysisRoutes = require('./routes/codeAnalysisRoutes');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const app=express();

app.use(cors());

app.use(express.json({limit:'500kb'}));
app.use('/api/investigations', investigationRoutes);
app.use('/api/code-analysis', codeAnalysisRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.get('/',(req,res)=>{
  res.status(200).json({
    message:"this is first api for checking",
    user:"you are current user"
  })
})

module.exports=app;