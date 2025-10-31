import "./EmptyState.css";

function EmptyState() {
  return (
    <div className="empty-state">
      <img
        src="/search-w.svg"
        alt="search icon"
        width={40}
        height={40}
      />
      <p>search a location</p>
    </div>
  );
}

export default EmptyState;
