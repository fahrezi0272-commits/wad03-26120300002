import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanText = text.trim();
    if (!cleanText) return;
    onAdd(cleanText);
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <span className="form-plus" aria-hidden="true">+</span>
      <label className="sr-only" htmlFor="new-todo">Tambahkan kegiatan</label>
      <input
        id="new-todo"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Apa yang ingin kamu lakukan?"
        maxLength={160}
      />
      <button className="add-button" type="submit" disabled={!text.trim()}>
        Tambah <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
