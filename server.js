import express from 'express'
import dotenv from 'dotenv'
import connectedDB from './config/db.js'
import productRouter from './router/product.js'
import userRouter from './router/userRouter.js'
import orderRouter from './router/orderRouter.js'
import cors from 'cors'
const app = express()

// env
dotenv.config()

// middleware
app.use(cors())
app.use(express.json())

app.use('/images', express.static('upload'))


//  DB connect database
connectedDB()

// api
app.get("/", (req,res)=>{
    res.status(200).json({success:true, message: "welcome Api"})
})
app.use('/api/product',productRouter)
app.use('/api/user',userRouter)
app.use('/api/order',orderRouter)
const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`server is listening on PORT ${PORT}`)
})