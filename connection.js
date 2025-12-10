const mongoose = require('mongoose')

const connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(()=>{
    console.log("MongoDB connected successfully")
}).catch((error) => {
    console.log(`MongoDB connection failed due to error: ${error}`)
})