import { useState } from "react";
import { globalStyles } from "./components/styles";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import UserPage from "./components/UserPage";
import AdminPage from "./components/AdminPage";
import OwnerPage from "./components/OwnerPage";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <style>{globalStyles}</style>
      <Navbar currentPage={page} onNavigate={setPage} />
      {page === "home"  && <HomePage onNavigate={setPage} />}
      {page === "user"  && <UserPage onNavigate={setPage} />}
      {page === "admin" && <AdminPage onNavigate={setPage} />}
      {page === "owner" && <OwnerPage />}
    </>
  );
}
