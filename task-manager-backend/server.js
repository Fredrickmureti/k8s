const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./db');

//LOAD THE ENVIROMENT VARIABLES FROM .env FILE
dotenv.config();



//CREATE AN EXPRESS APPLICATION
const app = express();

//MIDDLEWARE
app.use(cors());4
app.use(express.json()); //req.body


//===== CRUDE ROUTES =============

//landing route
app.get('/', (req, res) => {
    res.send('Welcome to the Task Manager API');
});
//CREATE A NEW TASK (POST)
app.post('/api/tasks/',  async (req, res) => {
    //extract the data from the request body
    const {title} = req.body;

    try {
        //INSERT THE NEW TASK INTO THE DATABASE
        const result = await pool.query(
            "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
            [title]
        );

        //Return the newly created task as a JSON response
        return res.status(201).json(result.rows[0]); // return the first row
    } catch (error) {
        console.error("Error creating task: ", error.message);
        res.status(500).json({"error": "Internal Server Error, Failed to Create Task" });
    }
});


// READ ALL THE TASKS (GET)
app.get('/api/tasks/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Error fetching tasks: ", error.message);
        res.status(500).json({"error": "Internal Server Error, Failed to Fetch Tasks" });
    }
});

//UPDATE TASK (PUT)
app.put('/api/tasks/:id', async (req, res) => {
    //extract the task id from the request parameters
    const {id} = req.params;
    //extract the updated title from the  request body
    const {title} = req.body;

    try {
        const result = await pool.query(
            "UPDATE tasks SET title = $1 WHERE id = $2 RETURNING *",
            [title, id]
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Error updating task: ", error.message);
        res.status(500).json({"error": "Internal Server Error, Failed to Update Task" });
    }
});

// DELETE Task
app.delete('/api/tasks/:id', async (req, res) => {
    //extract the task id from the request parameters
    const {id} = req.params;
    try {
        await pool.query(
            "DELETE FROM tasks WHERE id = $1",
            [id]
        );
        res.status(200).json({"message": "Task Deleted Successfully"});
    } catch (error) {
        console.error("Error deleting task: ", error.message);
        res.status(500).json({"error": "Internal Server Error, Failed to Delete Task" });
    }
});

const PORT = process.env.PORT || 5000;

//Start the server and listen on the specified port
app.listen(PORT,  () => console.log(`Server is running on port ${PORT}`));


