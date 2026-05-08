import { useState, useEffect } from "react";
import SectionButtons from "./SectionButtons";
import CreateUserForm from "./CreateUserForm";
import UserTable from "./UserTable";

const API = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

export default function AdminPage({ onNavigate }) {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // GET — โหลด users ทั้งหมด
  useEffect(() => {
    fetchUsers();
  }, []);

  function fetchUsers() {
    setLoading(true);
    fetch(API)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }

  // POST — สร้าง user ใหม่
  function handleSave(form) {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        lastname: form.lastName,
        position: form.position,
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to create");
        return res.json();
      })
      .then(newUser => {
        setUsers(prev => [...prev, newUser]); // เพิ่ม user ใหม่ใน list
      })
      .catch(err => setError(err.message));
  }

  // DELETE — ลบ user ตาม id
  function handleDelete(id) {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error("Failed to delete");
        setUsers(prev => prev.filter(u => u.id !== id)); // เอาออกจาก state
      })
      .catch(err => setError(err.message));
  }

  return (
    <div className="page">
      <h1 className="page-title">
        Generation Thailand<br />Home – Admin Section
      </h1>
      <SectionButtons currentPage="admin" onNavigate={onNavigate} />

      <CreateUserForm onSave={handleSave} />

      {loading && <p className="status-text">Loading...</p>}
      {error   && <p className="status-text error">Error: {error}</p>}
      {!loading && !error && (
        <UserTable users={users} showActions={true} onDelete={handleDelete} />
      )}
    </div>
  );
}
