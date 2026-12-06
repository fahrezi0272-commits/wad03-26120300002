import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Navigate, Routes, Route } from "react-router-dom";

import TodoForm from "./components/TodoForm.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";
import Footer from "./components/Footer.jsx";
import Meteors from "./components/Meteors.jsx";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

const filters = [
  { id: "all", label: "Semua" },
  { id: "active", label: "Belum selesai" },
  { id: "completed", label: "Selesai" },
];

// JSONPlaceholder mengirim teks Latin acak (lorem ipsum). Untuk id 1-20 teksnya
// diganti kegiatan berbahasa Indonesia; id lain tetap memakai teks dari API.
const JUDUL_INDONESIA = {
  1: "Membuat daftar belanja mingguan",
  2: "Membalas email yang tertunda",
  3: "Merapikan meja kerja",
  4: "Minum air putih delapan gelas",
  5: "Menyiapkan bahan presentasi untuk rapat hari Senin",
  6: "Membaca satu bab buku yang sedang dibaca",
  7: "Menelepon keluarga di kampung",
  8: "Mencuci pakaian",
  9: "Membayar tagihan listrik dan internet",
  10: "Berolahraga ringan selama 30 menit",
  11: "Menyiram tanaman",
  12: "Mencatat pengeluaran bulan ini",
  13: "Menjadwalkan servis motor",
  14: "Membersihkan kamar dan mengganti seprai",
  15: "Mengerjakan tugas pemrograman web",
  16: "Mencadangkan berkas penting ke penyimpanan awan",
  17: "Membeli bahan masak untuk makan malam",
  18: "Menyusun rencana belajar minggu depan",
  19: "Mengirim formulir pendaftaran online",
  20: "Tidur sebelum jam sepuluh malam",
};

// Id cadangan: crypto.randomUUID() hanya ada di HTTPS/localhost.
function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// Kegiatan yang baru ditambah hanya ada di aplikasi: JSONPlaceholder tidak
// benar-benar menyimpannya, jadi PATCH/DELETE ke id itu pasti gagal.
const isLocalId = (id) => String(id).startsWith("local-");

// HALAMAN UTAMA (klik logo): sapaan + ringkasan
function Home({ todos, loading, error, completedCount, remainingCount }) {
  const show = (value) =>
    loading ? "…" : error && todos.length === 0 ? "–" : value;

  return (
    <section className="home-section">
      <div className="intro">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          HARI INI, PELAN-PELAN SAJA
        </p>

        <h1>
          Yang penting<br />
          mulai <span>tercatat.</span>
        </h1>

        <p className="intro-copy">
          Keluarkan dari kepala, taruh di sini.
          Satu hal pada satu waktu.
        </p>
      </div>

      {/* RINGKASAN */}
      <div className="stats-grid">
        <div className="stat-card">
          <span>Total kegiatan</span>
          <strong>{show(todos.length)}</strong>
        </div>

        <div className="stat-card">
          <span>Belum selesai</span>
          <strong>{show(remainingCount)}</strong>
        </div>

        <div className="stat-card">
          <span>Selesai</span>
          <strong>{show(completedCount)}</strong>
        </div>
      </div>
    </section>
  );
}

// HALAMAN BERANDA: daftar kegiatan dari API
function Beranda({
  todos,
  loading,
  error,
  activeFilter,
  setActiveFilter,
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  visibleTodos,
  completedCount,
  remainingCount,
}) {
  return (
    <section className="home-section">
      <section className="todo-section">
        <div className="section-heading">
          <h1 className="page-title">Daftar kegiatan</h1>
          <span>Kelola harimu ✨</span>
        </div>

        <div className="list-card">
          {/* FORM TAMBAH */}
          <TodoForm onAdd={addTodo} />

          {/* FILTER */}
          <div className="list-toolbar">
            <TodoFilters
              filters={filters}
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />

            <span className="task-count">
              <strong>{remainingCount}</strong> hal tersisa
            </span>
          </div>

          {/* STATUS API */}
          {loading && (
            <p className="api-message">Sedang mengambil data kegiatan...</p>
          )}

          {error && (
            <p className="api-error">{error}</p>
          )}

          {/* DAFTAR KEGIATAN */}
          {!loading && !error && (
            <TodoList
              todos={visibleTodos}
              filter={activeFilter}
              onToggle={toggleTodo}
              onEdit={editTodo}
              onDelete={deleteTodo}
            />
          )}
        </div>

        <p className="progress-note">
          {completedCount} dari {todos.length} kegiatan selesai
        </p>
      </section>

      <p className="bottom-note">
        Kamu tidak harus menyelesaikan semuanya hari ini. ☀
      </p>
    </section>
  );
}

// HALAMAN TENTANG: info website
function Tentang() {
  return (
    <section className="about-section">
      <p className="eyebrow">
        <span className="eyebrow-dot" />
        MENGENAL DAYLIST
      </p>

      <h1>
        Tentang <span>Daylist.</span>
      </h1>

      <p className="intro-copy">
        Daylist adalah ruang kecil untuk mencatat kegiatan,
        mengatur prioritas, dan membantu kamu menjalani
        hari dengan lebih teratur.
      </p>

      <div className="info-grid">
        <div className="info-card">
          <h2>Yang bisa kamu lakukan</h2>
          <ul>
            <li>Menambah kegiatan baru.</li>
            <li>Mengubah teks kegiatan.</li>
            <li>Menandai kegiatan selesai atau belum selesai.</li>
            <li>Menghapus kegiatan.</li>
            <li>Menyaring daftar: Semua, Belum selesai, Selesai.</li>
          </ul>
        </div>

        <div className="info-card">
          <h2>Dari mana datanya?</h2>
          <p>
            Saat dibuka, Daylist mengambil 20 contoh kegiatan dari{" "}
            <a href="https://jsonplaceholder.typicode.com/" target="_blank" rel="noreferrer">
              JSONPlaceholder
            </a>
            , layanan API tiruan untuk belajar. Teks contohnya acak dan
            berbahasa Latin.
          </p>
          <p>
            Perubahan yang kamu buat dikirim ke layanan itu, tetapi tidak
            benar-benar tersimpan di sana. Karena itu daftar kembali ke data
            awal saat halaman dimuat ulang.
          </p>
        </div>

        <div className="info-card">
          <h2>Dibuat dengan</h2>
          <ul>
            <li>React dan Vite</li>
            <li>React Router untuk perpindahan halaman</li>
            <li>CSS biasa</li>
          </ul>
        </div>
      </div>

      <p className="bottom-note">
        Satu langkah kecil tetaplah sebuah langkah. ☀
      </p>
    </section>
  );
}

// APLIKASI UTAMA
export default function App() {
  const [todos, setTodos] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET: MENGAMBIL DATA DARI API
  useEffect(() => {
    const controller = new AbortController();

    async function fetchTodos() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Gagal mengambil data dari server.");
        }

        const data = await response.json();

        const formattedTodos = data.slice(0, 20).map((todo) => ({
          id: String(todo.id),
          text: JUDUL_INDONESIA[todo.id] ?? todo.title,
          completed: todo.completed,
          userId: todo.userId,
        }));

        setTodos(formattedTodos);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Tidak dapat memuat kegiatan. Periksa koneksi internet kamu.");
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTodos();

    return () => controller.abort();
  }, []);

  // HITUNG KEGIATAN
  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const remainingCount = todos.length - completedCount;

  // FILTER KEGIATAN
  const visibleTodos = useMemo(() => {
    if (activeFilter === "active") {
      return todos.filter((todo) => !todo.completed);
    }

    if (activeFilter === "completed") {
      return todos.filter((todo) => todo.completed);
    }

    return todos;
  }, [activeFilter, todos]);

  // POST: TAMBAH KEGIATAN
  async function addTodo(text) {
    const newTodo = {
      userId: 1,
      title: text,
      completed: false,
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTodo),
      });

      if (!response.ok) {
        throw new Error("Gagal menambahkan kegiatan.");
      }

      const data = await response.json();

      setTodos((currentTodos) => [
        {
          id: `local-${createId()}`,
          text: data.title,
          completed: data.completed,
          userId: data.userId,
        },
        ...currentTodos,
      ]);

      setActiveFilter("all");
    } catch (err) {
      alert("Kegiatan gagal ditambahkan. Coba lagi.");
      console.error(err);
    }
  }

  // PATCH: MENGUBAH STATUS KEGIATAN
  async function toggleTodo(id) {
    const currentTodo = todos.find((todo) => todo.id === id);
    if (!currentTodo) return;

    const newStatus = !currentTodo.completed;

    try {
      if (!isLocalId(id)) {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: newStatus,
          }),
        });

        if (!response.ok) {
          throw new Error("Gagal mengubah status kegiatan.");
        }
      }

      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === id
            ? { ...todo, completed: newStatus }
            : todo
        )
      );
    } catch (err) {
      alert("Status kegiatan gagal diubah.");
      console.error(err);
    }
  }

  // PATCH: EDIT KEGIATAN
  async function editTodo(id, text) {
    try {
      if (!isLocalId(id)) {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: text,
          }),
        });

        if (!response.ok) {
          throw new Error("Gagal mengubah kegiatan.");
        }
      }

      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === id
            ? { ...todo, text }
            : todo
        )
      );
    } catch (err) {
      alert("Kegiatan gagal diubah.");
      console.error(err);
    }
  }

  // DELETE: HAPUS KEGIATAN
  async function deleteTodo(id) {
    try {
      if (!isLocalId(id)) {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("Gagal menghapus kegiatan.");
        }
      }

      setTodos((currentTodos) =>
        currentTodos.filter((todo) => todo.id !== id)
      );
    } catch (err) {
      alert("Kegiatan gagal dihapus.");
      console.error(err);
    }
  }

  const todoProps = {
    todos,
    loading,
    error,
    completedCount,
    remainingCount,
  };

  return (
    <main className="page-shell">
      <Meteors number={20} />

      {/* NAVBAR */}
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Daylist, halaman utama">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>daylist</span>
        </Link>

        <nav className="main-nav" aria-label="Menu utama">
          <NavLink to="/beranda">
            Beranda
          </NavLink>

          <NavLink to="/tentang">
            Tentang
          </NavLink>
        </nav>
      </header>

      {/* ROUTING */}
      <Routes>
        <Route path="/" element={<Home {...todoProps} />} />

        <Route
          path="/beranda"
          element={
            <Beranda
              {...todoProps}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              addTodo={addTodo}
              toggleTodo={toggleTodo}
              editTodo={editTodo}
              deleteTodo={deleteTodo}
              visibleTodos={visibleTodos}
            />
          }
        />

        <Route path="/tentang" element={<Tentang />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />

    </main>
  );
}