import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from "cookie-parser"; 
import InstaRouter from './routes/InstaRouter.js';
dotenv.config();
const app = express();

app.use(cors({
  credentials:true,  origin:['http://localhost:5173']
}));

app.use(cookieParser());
app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true }));


app.use("/insta_user", InstaRouter);

app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});