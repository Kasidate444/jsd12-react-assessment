import SectionButtons from "./SectionButtons";

export default function HomePage({ onNavigate }) {
  return (
    <div className="page">
      <h1 className="page-title">
        Generation Thailand<br />React – Assessment
      </h1>
      <SectionButtons currentPage="home" onNavigate={onNavigate} />
    </div>
  );
}
