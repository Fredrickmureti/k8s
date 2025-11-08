const tasks = [
    {id: 1, title: "Buy groceries", completed: false},
    {id: 2, title: "Walk the dog", completed: true},
    {id: 3, title: "Read a book", completed: false}
]

//Lets filter out the task with id 2

// const updatedTasks = tasks.filter((task) => task.id !== 2);
// console.log(updatedTasks);

//Lets update task props for task 

const updateTask = (tasks, id, newTask, completed) => {
    return tasks.map((task) => {
        if (task.id  === id) {
            return {...task, title: newTask, completed: completed}; // return updated task
        } 
        return task; // return unmodified task if id does not match
    }); 
}
        
const updatedTasks = updateTask(tasks, 1, "Learn Machine Learning", true);
console.log(updatedTasks);