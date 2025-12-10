require('dotenv').config()
const express = require('express')
const cors = require('cors')
const route = require('./routes')
require('./connection')



const toDoServer = express()
toDoServer.use(cors())
toDoServer.use(express.json())
toDoServer.use(route)



const PORT = 4000 || process.env.PORT



toDoServer.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
})