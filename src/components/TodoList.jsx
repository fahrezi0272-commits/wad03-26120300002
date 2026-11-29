import TodoItem from "./TodoItem.jsx";

const emptyMessages = {
  all: {
    title: "Belum ada yang dicatat.",
    detail: "Tambahkan kegiatan pertamamu di atas.",
  },
  active: {
    title: "Semua sudah beres!",
    detail: "Nikmati jeda kecilmu. Kamu pantas mendapatkannya.",
  },
  completed: {
    title: "Belum ada yang selesai.",
    detail: "Satu langkah kecil tetaplah sebuah langkah.",
  },
};

export default function TodoList({ todos, filter, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) {
    const message = emptyMessages[filter];
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <p>{message.title}</p>
        <span>{message.detail}</span>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
