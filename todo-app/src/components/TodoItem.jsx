import { useState } from "react";

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function saveEdit(event) {
    event.preventDefault();
    const cleanText = draft.trim();
    if (!cleanText) return;
    onEdit(todo.id, cleanText);
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraft(todo.text);
    setIsEditing(false);
  }

  return (
    <li className={`todo-item${todo.completed ? " is-completed" : ""}`}>
      <button
        aria-label={todo.completed ? `Tandai ${todo.text} belum selesai` : `Tandai ${todo.text} selesai`}
        aria-pressed={todo.completed}
        className="check-button"
        onClick={() => onToggle(todo.id)}
        type="button"
      >
        {todo.completed && <span aria-hidden="true">✓</span>}
      </button>

      {isEditing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <label className="sr-only" htmlFor={`edit-${todo.id}`}>Ubah kegiatan</label>
          <input
            autoFocus
            id={`edit-${todo.id}`}
            maxLength={160}
            onChange={(event) => setDraft(event.target.value)}
            value={draft}
          />
          <button className="item-action save-action" disabled={!draft.trim()} type="submit">
            Simpan
          </button>
          <button className="item-action" onClick={cancelEdit} type="button">
            Batal
          </button>
        </form>
      ) : (
        <>
          <span className="todo-text">{todo.text}</span>
          <div className="item-actions">
            <button
              aria-label={`Ubah ${todo.text}`}
              className="icon-button"
              onClick={() => {
                setDraft(todo.text);
                setIsEditing(true);
              }}
              title="Ubah kegiatan"
              type="button"
            >
              <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                <path d="m13.7 4.3 2 2M4 16l3.6-.8 8.6-8.6a1.4 1.4 0 0 0-2-2l-8.6 8.6L4 16Z" />
              </svg>
            </button>
            <button
              aria-label={`Hapus ${todo.text}`}
              className="icon-button delete-action"
              onClick={() => onDelete(todo.id)}
              title="Hapus kegiatan"
              type="button"
            >
              <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
                <path d="M5.5 6.5h9m-8 0 .5 9h6l.5-9m-5.5 0v-2h3v2m-2.5 3v4m2-4v4" />
              </svg>
            </button>
          </div>
        </>
      )}
    </li>
  );
}
