import React, { useState, useEffect } from "react";
import "./App.css";
import { FiTrash2 } from "react-icons/fi";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState(()=>{
    let todoData = localStorage.getItem("ReactApp");
    if(!todoData){
      return [];
    }else{
      return JSON.parse(todoData);
    }
  });
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date().toLocaleString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const addTodo = () => {
    const task = input.trim();
    if (!task) return;

    if (todos.includes(task)) {
      alert("This record already exists try another one!!");
      return;
    }

    setTodos([...todos, task]);
    setInput("");
  };

  const deleteTodo = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  localStorage.setItem("ReactApp" , JSON.stringify(todos))

  return (
    <div className="app">
      <h1 className="heading">Todo Application</h1>

      <p className="date-time">{dateTime}</p>

      <div className="input-section">
        <input
          type="text"
          value={input}
          placeholder="Enter your task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodo();
          }}
        />

        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((item, index) => (
          <li key={index}>
            {item}

            <FiTrash2
              className="delete-icon"
              onClick={() => deleteTodo(index)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
