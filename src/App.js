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
      } else {
        return task;
      }
    }));
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className= "main">
      <h1>My Todo list</h1>
      <input className="task-font"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter a task..."
      />
      
      <button className= "button" onClick={handleAdd}>Add</button>
      <ul className = "task-list">
        {tasks.map((task, index) => (
          <li style={{ textDecoration: task.completed ? "line-through" : "none" }}>
            {task.text}
            <button className= "button" onClick={() => handleRemove(index)}>Remove</button>
            <button className = "button" onClick={() => handleComplete(index)}>Completed</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;