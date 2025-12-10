const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    isCompleted:{
        type:String,
        default:'active'
    },
    createdAt:{
        type:Date,
        default: Date.now
    }

})

const tasks = mongoose.model('tasks', taskSchema)

module.exports = tasks