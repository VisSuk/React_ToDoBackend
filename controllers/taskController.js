const tasks = require("../models/taskModel")

exports.getAllTaskContoller = async (req, res) => {
    
    try {
        
        const allTasks = await tasks.find()
        res.status(200).json(allTasks)

    } catch (error) {
        res.status(500).json(error)
    }


}

exports.addTaskController = async(req, res) => {

    console.log("Inside Add Task Controller")
    const {title} = req.body
    console.log(title)

    try {
        
        const existingTask = await tasks.findOne({title})
        console.log(existingTask)
        if(existingTask){
            res.status(401).json("Task already exists")
        }
        else{

            console.log("Inside add task")
            const newTask = new tasks({
                title
            })
            console.log(newTask)

            await newTask.save()
            res.status(200).json(newTask)

        }

    } catch (error) {
        res.status(500).json(error)
    }

}

exports.editTaskTitleController = async(req, res) => {

    console.log("inside Edit Task Controller")
    const {id} = req.params
    const {title} = req.body

    console.log(id, title)

    try {
        
        const updateTask = await tasks.findOneAndUpdate({_id:id},{
            title
        },{new:true})

        res.status(200).json(updateTask)

    } catch (error) {
        res.status(500).json(error)
    }

}

exports.editStatusController = async(req, res) => {

    console.log("inside Edit Status Controller")
    const {id} = req.params
    const {isCompleted} = req.body

    console.log(id, isCompleted)

    try {
        
        const updateTask = await tasks.findOneAndUpdate({_id:id},{
            isCompleted
        },{new:true})

        res.status(200).json(updateTask)

    } catch (error) {
        res.status(500).json(error)
    }

}

exports.deleteTaskController = async(req, res) => {

    const {id} = req.params

    await tasks.findByIdAndDelete({_id:id})
    res.status(200).json("Task Deleted")

}