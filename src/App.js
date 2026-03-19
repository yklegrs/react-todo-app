import { useState, useEffect } from "react";
import "./App.css"

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    if (inputValue.trim() === ""){
      return;
    }
    setTasks([...tasks, { text: inputValue, completed: false }]);
    setInputValue("");
  }

  function handleRemove(index) {
    setTasks(tasks.filter((task, i) => i !== index));
  }

  function handleComplete(index) {
    setTasks(tasks.map((task, i) => {
      if (i === index) {
        return { ...task, completed: true };
      } 
      else {
        return task;
      }
    }));
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className= "main">
      <h1 className="title-heading">My Todo list</h1>
      <input className="input-font"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter a task..."
      />
      
      <button className= "btn-add" onClick={handleAdd}>Add</button>
      <ul className = "task-list">
        {tasks.map((task, index) => (
          <li className= "task-item" style={{ textDecoration: task.completed ? "line-through" : "none" }}>
            <span className="task-text">{task.text}</span>
            <button className= "btn-remove" onClick={() => handleRemove(index)}>Remove</button>
            <button className = "btn-completed" onClick={() => handleComplete(index)}>Completed</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;