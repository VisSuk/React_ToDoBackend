const express = require('express')
const taskController = require('./controllers/taskController')


const route = new express.Router()

//GET ALL TASKS
route.get('/get-alltasks', taskController.getAllTaskContoller)

//ADD TASK
route.post('/addTask', taskController.addTaskController)

//EDIT TASK TITLE
route.put('/edit-tasktitle/:id', taskController.editTaskTitleController)

//EDIT TASK STATUS
route.put('/edit-taskstatus/:id', taskController.editStatusController)

//DELETE TASK
route.delete('/delete-task/:id', taskController.deleteTaskController )

module.exports = route