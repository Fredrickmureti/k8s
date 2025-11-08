import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/tasks"; // Backend API endpoint

/**
 * Main App component for Task Manager application
 * Manages task state and provides CRUD operations for tasks
 */
function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  /**
   * Fetch all tasks from the backend on component mount
   */
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json()) // Parse the JSON response
      .then(data => setTasks(data)) // Set the tasks state with the fetched data
      .catch(err => console.error("Error fetching tasks:", err)); // Log any errors
  }, []);


  /**
   * Add a new task to the database and update local state
   */
  const addTask = async () => {
    // Validate input
    if (!taskInput.trim()) {
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: taskInput })
      });

      if (!res.ok) {
        throw new Error("Failed to add task");
      }

      const data = await res.json();
      setTasks([...tasks, data]); // Append the new task to the existing tasks
      setTaskInput(""); // Clear the input field
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };
  /**
   * Delete a task from the database and update local state
   * @param {number} id - The ID of the task to delete
   */
  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks(tasks.filter((task) => task.id !== id)); // Remove the deleted task from the state
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };


  /**
   * Update a task's title in the database and local state
   * @param {number} id - The ID of the task to update
   * @param {string} newTitle - The new title for the task
   */
  const updateTask = async (id, newTitle) => {
    // Validate input
    if (!newTitle.trim()) {
      return;
    }

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: newTitle })
      });

      if (!res.ok) {
        throw new Error("Failed to update task");
      }

      setTasks(
        tasks.map((task) => {
          if (task.id === id) {
            return { ...task, title: newTitle };
          }
          return task;
        })
      );
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-500 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">Task Manager</h1>

      <div className="flex mb-4">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Enter a new task..."
          className="border p-2 rounded-l w-64 text-black"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      <ul className="w-80">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="bg-white shadow p-3 mb-3 rounded flex justify-between items-center text-black"
          >
            <EditableTask task={task} updateTask={updateTask} deleteTask={deleteTask} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * EditableTask component for rendering and editing individual tasks
 * @param {Object} task - The task object
 * @param {Function} updateTask - Function to update a task
 * @param {Function} deleteTask - Function to delete a task
 */
function EditableTask({ task, updateTask, deleteTask }) {
  const [isEditing, setIsEditing] = useState(false); // Keep track of the editing state
  const [editInput, setEditInput] = useState(task.title); // State for the edit input value

  return (
    <>
      {isEditing ? (
        <div className="flex w-full justify-between">
          <input
            className="border p-1 flex-1 mr-2 rounded text-black"
            value={editInput}
            onChange={(e) => setEditInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                updateTask(task.id, editInput);
                setIsEditing(false);
              } else if (e.key === "Escape") {
                setEditInput(task.title);
                setIsEditing(false);
              }
            }}
            autoFocus
          />
          <button
            onClick={() => {
              updateTask(task.id, editInput);
              setIsEditing(false);
            }}
            className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <span>{task.title}</span>
          <div>
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-400 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default App;
