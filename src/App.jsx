import { useState, useEffect } from "react";
import {
  Plus,
  Trash2,
  Pencil,
  Check,
  Search,
  Sun,
  Moon,
  ListTodo,
  CalendarDays,
} from "lucide-react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });

  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (!task.trim()) return;

    if (editId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, title: task, priority } : todo,
        ),
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          title: task,
          priority,
          completed: false,
          date: new Date().toLocaleDateString(),
        },
      ]);
    }

    setTask("");
    setPriority("Medium");
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const editTask = (todo) => {
    setTask(todo.title);
    setPriority(todo.priority);
    setEditId(todo.id);
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && todo.completed) ||
      (filter === "Pending" && !todo.completed);

    const matchesSearch = todo.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="container">
        <header>
          <div className="logo">
            <ListTodo size={30} />
            <h1>TaskFlow</h1>
          </div>

          <button className="theme-btn" onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </header>

        <section className="welcome">
          <h2>Manage your daily tasks.</h2>
          <p>Stay organized, focused and productive.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{todos.length}</h2>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>
        </section>

        <section className="input-card">
          <h3>{editId !== null ? "Edit Task" : "Add New Task"}</h3>

          <div className="input-row">
            <input
              type="text"
              placeholder="What do you need to do?"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button className="add-btn" onClick={addTask}>
              <Plus size={18} />
              {editId !== null ? "Update" : "Add Task"}
            </button>
          </div>
        </section>

        <section className="task-section">
          <div className="task-heading">
            <h3>My Tasks</h3>
            <span>{todos.length} tasks</span>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search your tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="todo-list">
            {filteredTodos.length === 0 ? (
              <div className="empty">
                <ListTodo size={40} />
                <p>No tasks found. Add your first task!</p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <div className="todo-item" key={todo.id}>
                  <button
                    className={todo.completed ? "check done" : "check"}
                    onClick={() => toggleComplete(todo.id)}
                  >
                    {todo.completed && <Check size={16} />}
                  </button>

                  <div className="todo-content">
                    <h4 className={todo.completed ? "completed" : ""}>
                      {todo.title}
                    </h4>

                    <div className="todo-meta">
                      <span
                        className={`priority ${todo.priority.toLowerCase()}`}
                      >
                        {todo.priority}
                      </span>
                      <span>
                        <CalendarDays size={13} />
                        {todo.date || "Today"}
                      </span>
                    </div>
                  </div>

                  <div className="actions">
                    <button onClick={() => editTask(todo)}>
                      <Pencil size={17} />
                    </button>
                    <button onClick={() => deleteTask(todo.id)}>
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <footer>Made with React.js | TaskFlow © 2026</footer>
      </div>
    </div>
  );
}

export default App;
