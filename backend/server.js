import 'dotenv/config';
import express from "express";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cookieParser from 'cookie-parser';
import cors from 'cors'
import cacheInstance from './services/cache.services.js';
import { authMiddleWare } from './middleware/auth.Middleware.js';

let app = express();

cacheInstance.on('connect', ()=>{
    console.log('redis connected successfully')
})

cacheInstance.on('error', (err)=> {
    console.log('redis error', err)
})

app.set('view engine', 'ejs')

app.get('/test-redis', async (req,res)=>{
    await cacheInstance.set("hello" , "Assalamualaikum Liyari" , "EX" , 10)
    return res.send("Redis is working")
})

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))



app.use(express.urlencoded({ extended: true }));

app.get('/', (req,res)=>{
    return res.render('index.ejs')
})

app.get('/email-page' , (req,res)=>{
    return res.render('mail.ejs')
})



app.use('/api/auth' , authRoutes);
app.use('/api/products' , productRoutes)

app.get("/home", authMiddleWare, (req, res) => {
  return res.send("agyaaa... home");
});

connectDB()




app.listen(3000 , ()=> {
    console.log("this server is running on port 3000");
})