export default function Navbar({ currentPage, onNavigate }) {
  return (
    <nav className="navbar">
      <span
        className={`nav-link${currentPage === "home" || currentPage === "user" || currentPage === "admin" ? " active" : ""}`}
        onClick={() => onNavigate("home")}
      >
        Home
      </span>
      <span
        className={`nav-link${currentPage === "owner" ? " active" : ""}`}
        onClick={() => onNavigate("owner")}
      >
        Owner
      </span>
    </nav>
  );
}
