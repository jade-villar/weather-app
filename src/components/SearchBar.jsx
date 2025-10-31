import "./SearchBar.css";

function SearchBar({ loading, searchQuery, setSearchQuery, fetchData }) {
  
  function saveSearchQuery(event) {
    setSearchQuery(event.target.value);
  }
  
  return (
    <header>
      <form onSubmit={fetchData} className="form">
        <input
          type="text"
          placeholder={loading ? "Fetching weather..." : "Search location"}
          className="form__input"
          value={searchQuery}
          onChange={saveSearchQuery}
          disabled={loading}
          autoFocus
        />
        <button type="submit" className="form__button" onClick={fetchData}>
          <img src="/search-w.svg" alt="search icon" width={20} height={20} />
        </button>
      </form>
    </header>
  );
}

export default SearchBar;
