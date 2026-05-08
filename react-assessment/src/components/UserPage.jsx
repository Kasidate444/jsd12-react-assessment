import { useState, useEffect } from "react";
import SectionButtons from "./SectionButtons";
import UserTable from "./UserTable";

const API = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

export default function UserPage({ onNavigate }) {
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // ดึงข้อมูลจาก API ตอน component โหลด
  useEffect(() => {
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
  }, []); // [] = รันแค่ครั้งเดียวตอน mount

  return (
    <div className="page">
      <h1 className="page-title">
        Generation Thailand<br />Home – User Section
      </h1>
      <SectionButtons currentPage="user" onNavigate={onNavigate} />

      {loading && <p className="status-text">Loading...</p>}
      {error   && <p className="status-text error">Error: {error}</p>}
      {!loading && !error && <UserTable users={users} showActions={false} />}
    </div>
  );
}
