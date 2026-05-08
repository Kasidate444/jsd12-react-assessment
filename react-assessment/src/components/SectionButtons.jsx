export default function SectionButtons({ currentPage, onNavigate }) {
  return (
    <div className="section-buttons">
      <button
        className={`section-btn${currentPage === "user" ? " active-btn" : ""}`}
        onClick={() => onNavigate("user")}
      >
        User Home Section
      </button>
      <button
        className={`section-btn${currentPage === "admin" ? " active-btn" : ""}`}
        onClick={() => onNavigate("admin")}
      >
        Admin Home Section
      </button>
    </div>
  );
}
