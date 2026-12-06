const multer =require('multer');

const path=require('path');

const storage = multer.memoryStorage();

const fileFilter=(req,file,cb)=>{
  const allowedExtension=['.log','.txt'];

  const extension=path.extname(file.originalname).toLowerCase();

  if(allowedExtension.includes(extension)){
    cb(null,true);
  }
  else{
    cb(new Error('Only .log and .txt files are allowed'),false);
  }
};

const upload=multer({
  storage,
  fileFilter,
  limits:{
    fileSize: 5 * 1024 * 1024
  }
});

// Handle upload errors
const uploadLogFile = (req, res, next) => {
    upload.single('file')(req, res, (err) => {

        if (err instanceof multer.MulterError) {
            return res.status(400).json({
                success: false,
                message: err.code === 'LIMIT_FILE_SIZE'
                    ? 'File size cannot exceed 5MB'
                    : err.message
            });
        }

        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please upload a log file'
            });
        }

        next();
    });
};

module.exports = uploadLogFile;