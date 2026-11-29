import { useEffect, useMemo, useState } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";

const STORAGE_KEY = "daylist.todos";
const filters = [
  { id: "all", label: "Semua" },
  { id: "active", label: "Belum selesai" },
  { id: "completed", label: "Selesai" },
];

function readTodos() {
  try {
    const savedTodos = window.localStorage.getItem(STORAGE_KEY);
    if (!savedTodos) return [];

    const parsedTodos = JSON.parse(savedTodos);
    if (!Array.isArray(parsedTodos)) {
      throw new TypeError("Data kegiatan tersimpan bukan sebuah daftar.");
    }

    return parsedTodos.filter(
      (todo) =>
        todo &&
        typeof todo.id === "string" &&
        typeof todo.text === "string" &&
        typeof todo.completed === "boolean",
    );
  } catch (error) {
    console.error("Tidak dapat memuat kegiatan dari penyimpanan lokal.", error);
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(readTodos);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error("Tidak dapat menyimpan kegiatan ke penyimpanan lokal.", error);
    }
  }, [todos]);

  const completedCount = todos.filter((todo) => todo.completed).length;
  const remainingCount = todos.length - completedCount;
  const visibleTodos = useMemo(() => {
    if (activeFilter === "active") return todos.filter((todo) => !todo.completed);
    if (activeFilter === "completed") return todos.filter((todo) => todo.completed);
    return todos;
  }, [activeFilter, todos]);

  function addTodo(text) {
    setTodos((currentTodos) => [
      { id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() },
      ...currentTodos,
    ]);
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function editTodo(id, text) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) => (todo.id === id ? { ...todo, text } : todo)),
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed));
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Daylist, beranda">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>daylist</span>
        </a>
        <span className="topbar-note">ruang kecil untuk hal-hal besar</span>
      </header>

      <section className="todo-app" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> HARI INI, PELAN-PELAN SAJA</p>
          <h1 id="page-title">Yang penting<br />mulai <span>tercatat.</span></h1>
          <p className="intro-copy">
            Keluarkan dari kepala, taruh di sini. Satu hal pada satu waktu.
          </p>
        </div>

        <div className="list-card">
          <TodoForm onAdd={addTodo} />

          <div className="list-toolbar">
            <TodoFilters
              filters={filters}
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />
            <span className="task-count">
              <strong>{remainingCount}</strong> {remainingCount === 1 ? "hal" : "hal"} tersisa
            </span>
          </div>

          <TodoList
            todos={visibleTodos}
            filter={activeFilter}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={deleteTodo}
          />

          <footer className="list-footer">
            <span>
              {todos.length === 0
                ? "Mulai dari satu hal kecil."
                : `${completedCount} dari ${todos.length} kegiatan selesai`}
            </span>
            {completedCount > 0 && (
              <button className="clear-button" onClick={clearCompleted} type="button">
                Hapus yang selesai
              </button>
            )}
          </footer>
        </div>

        <p className="bottom-note">Kamu tidak harus menyelesaikan semuanya hari ini. ☀</p>
      </section>
    </main>
  );
}
