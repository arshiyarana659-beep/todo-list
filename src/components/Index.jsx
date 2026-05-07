import { useState } from "react";
import "../App.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function Index() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Input change
  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  // Add or update task
  const handleAdd = () => {
    if (inputValue.trim() === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].text = inputValue;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: inputValue, completed: false }]);
    }

    setInputValue("");
  };
   // Edit task
  const handleEdit = (index) => {
    setInputValue(tasks[index].text);
    setEditIndex(index);
  };

  
  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

 

  
  const handleToggle = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  return (
    <div className="app-container">
      <div className="todo-container">
        <h1 className="title">Task Manager</h1>

        
        <form
          className="input-section"
          onSubmit={(e) => {
            e.preventDefault(); 
            handleAdd();
          }}
        >
          <input
            type="text"
            className="task-input"
            placeholder="Enter task..."
            value={inputValue}
            onChange={handleChange}
          />
          <button type="submit" className="add-btn">
            {editIndex !== null ? "Update" : "Add Task"}
          </button>
        </form>

        
        <ul className="task-list">
          {tasks.map((task, index) => (
            <li
              key={index}
              className={`todo-item ${task.completed ? "completed" : ""}`}
            >
              <div className="todo-left">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(index)}
                />
                <span>{task.text}</span>
              </div>

              <div className="todo-actions">
                <FaEdit
                  className="edit-btn"
                  onClick={() => handleEdit(index)}
                />
                <FaTrash
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Index;