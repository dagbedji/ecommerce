import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import cors from "cors";

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection with MongoDB
mongoose
  .connect("mongodb+srv://sossoukarels_db_user:Emagnon94@cluster0.svvpxn2.mongodb.net/ecommerce")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log(error));

//multer configuration 
const storage = multer.diskStorage({
  destination: 'uploads/images/',
  filename:(req, file, cb) =>{
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage: storage });
//creating upload endpoint for the configuration
app.use('/images', express.static('upload/images'))
app.post('/upload', upload.single('product'), (req, res) =>{
  res.json({
    success:1,
    image_url: `http://localhost:${port}/images/$req.file.filename`

  })

})

// Test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});