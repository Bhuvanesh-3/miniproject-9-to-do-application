import React, { useState, useEffect, useRef } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const inputRef = useRef();

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const text = inputRef.current.value.trim();
    if (text) {
      const newTask = {
        id: Date.now(),
        text,
        completed: false,
      };
      setTasks([newTask, ...tasks]);
      inputRef.current.value = "";
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const startEdit = (id) => {
    setEditingId(id);
  };

  const saveEdit = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText.trim() } : task
      )
    );
    setEditingId(null);
  };

  const getFilteredTasks = () => {
    if (filter === "completed") return tasks.filter((task) => task.completed);
    if (filter === "incomplete") return tasks.filter((task) => !task.completed);
    return tasks;
  };

  return (
    <div className="todo-container">
      <style>{`
        .todo-container {
          display: flex;
          justify-content: center;
          padding: 2rem;
          background: #f2f4f8;
          min-height: 100vh;
        }

        .todo-app {
          background: #fff;
          width: 100%;
          max-width: 500px;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        h2 {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .todo-input {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .todo-input input {
          flex: 1;
          padding: 0.6rem;
          font-size: 1rem;
          border: 1px solid #ccc;
          border-radius: 6px;
        }

        .todo-input button {
          padding: 0.6rem 1rem;
          font-size: 1rem;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .filter-buttons {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .filter-buttons button {
          padding: 0.4rem 1rem;
          border: 1px solid #ccc;
          border-radius: 20px;
          cursor: pointer;
          background: white;
        }

        .filter-buttons .active {
          background: #007bff;
          color: white;
          border-color: #007bff;
        }

        .todo-list {
          list-style: none;
          padding: 0;
        }

        .todo-list li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid #eee;
        }

        .todo-list li span {
          flex: 1;
          cursor: pointer;
        }

        .todo-list li.done span {
          text-decoration: line-through;
          color: gray;
        }

        .todo-list li input[type="text"] {
          flex: 1;
          padding: 0.4rem;
          font-size: 1rem;
        }

        .todo-list li button {
          background: none;
          border: none;
          color: #cc0000;
          font-size: 1.2rem;
          cursor: pointer;
        }

        @media (max-width: 600px) {
          .todo-app {
            padding: 1rem;
          }

          .todo-input input,
          .todo-input button {
            font-size: 0.9rem;
          }
        }
      `}</style>

      <div className="todo-app">
        <h2>📝 Todo List</h2>

        <div className="todo-input">
          <input
            type="text"
            ref={inputRef}
            placeholder="Enter a task..."
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <div className="filter-buttons">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
          <button
            className={filter === "incomplete" ? "active" : ""}
            onClick={() => setFilter("incomplete")}
          >
            Incomplete
          </button>
        </div>

        <ul className="todo-list">
          {getFilteredTasks().map((task) => (
            <li key={task.id} className={task.completed ? "done" : ""}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              {editingId === task.id ? (
                <input
                  type="text"
                  defaultValue={task.text}
                  autoFocus
                  onBlur={(e) => saveEdit(task.id, e.target.value)}
                />
              ) : (
                <span onDoubleClick={() => startEdit(task.id)}>
                  {task.text}
                </span>
              )}
              <button onClick={() => deleteTask(task.id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
