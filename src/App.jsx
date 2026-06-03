import { useEffect, useState } from "react";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      return JSON.parse(savedTodos);
    }

    return [];
  });

  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  const editTodo = (id) => {
    const selectedTodo = todos.find((todo) => todo.id === id);

    const newTask = prompt("Edit your task:", selectedTodo.text);

    if (newTask === null) {
      return;
    }

    if (newTask.trim() === "") {
      alert("Task cannot be empty");
      return;
    }

    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, text: newTask };
      } else {
        return todo;
      }
    });

    setTodos(updatedTodos);
  };

  const toggleComplete = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      } else {
        return todo;
      }
    });

    setTodos(updatedTodos);
  };

  const clearAllTodos = () => {
    const confirmClear = confirm("Are you sure you want to delete all tasks?");

    if (confirmClear) {
      setTodos([]);
    }
  };

  const filteredTodos = todos.filter((todo) => {
  const matchesSearch = todo.text
    .toLowerCase()
    .includes(searchText.toLowerCase());

  if (filterStatus === "completed") {
    return matchesSearch && todo.completed;
  }

  if (filterStatus === "pending") {
    return matchesSearch && !todo.completed;
  }

  return matchesSearch;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="app">
      <div className="todo-card">
        <h1>React Todo App</h1>

        <TodoForm task={task} setTask={setTask} addTodo={addTodo} />

        <input
          className="search-input"
          type="text"
          placeholder="Search tasks..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <div className="filter-buttons">
        <button
          className={filterStatus === "all" ? "active-filter" : ""}
          onClick={() => setFilterStatus("all")}
        >
          All
        </button>

        <button
          className={filterStatus === "pending" ? "active-filter" : ""}
          onClick={() => setFilterStatus("pending")}
        >
          Pending
        </button>

        <button
          className={filterStatus === "completed" ? "active-filter" : ""}
          onClick={() => setFilterStatus("completed")}
        >
          Completed
        </button>
      </div>

        <h2>My Tasks ({filteredTodos.length})</h2>

        <p className="task-summary">
          Completed: {completedCount} | Pending: {pendingCount}
        </p>

        {todos.length > 0 && (
          <button className="clear-btn" onClick={clearAllTodos}>
            Clear All
          </button>
        )}

        {todos.length === 0 ? (
          <p className="empty-message">No tasks yet. Add your first task!</p>
        ) : filteredTodos.length === 0 ? (
          <p className="empty-message">No matching tasks found.</p>
        ) : (
          <ul className="todo-list">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                editTodo={editTodo}
                deleteTodo={deleteTodo}
                toggleComplete={toggleComplete}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;