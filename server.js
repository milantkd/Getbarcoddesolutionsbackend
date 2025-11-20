import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js'
import router from './routes/orders.js'


// App Config
const app =express()
const port=process.env.PORT || 4000
connectDB()

// middleware
app.use(express.json())
app.use(cors())

// API endpoints

app.use('/api/orders', router);

app.get('/',(req,res) => {
 res.send('API WORKING') 
})

app.listen (port,()=>console.log('Server Started on PORT')+port)
