const multer=require('multer')
const path = require("path");
const fs = require("fs")

// Storage engine for multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      // go one folder up from middleware → backend root
    const dir = path.join(__dirname, "..", "uploads");
    
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueName =  file.originalname;
    cb(null, uniqueName);
  }
});
const multerConfig=multer({storage})
module.exports = multerConfig