// TodoApp.js
import React, { useState } from "react";

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const removeTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div style={styles.container}>
      <h2>📝 To-Do List</h2>
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>Add</button>
      </div>
      <ul style={styles.list}>
        {tasks.map((task, index) => (
          <li key={index} style={styles.listItem}>
            {task}
            <button
              onClick={() => removeTask(index)}
              style={styles.removeButton}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "40px", fontFamily: "Arial" },
  inputContainer: { marginBottom: "20px" },
  input: { padding: "8px", width: "200px", marginRight: "10px" },
  addButton: { padding: "8px 12px", cursor: "pointer" },
  list: { listStyle: "none", padding: 0 },
  listItem: {
    background: "#f4f4f4",
    margin: "5px auto",
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  removeButton: {
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "3px",
    padding: "5px 8px",
    cursor: "pointer",
  },
};

export default TodoApp;
