import "../css/SearchBar.css";

function SearchBar() {
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Search for products..."
            />

            <button>Search</button>
        </div>
    );
}

export default SearchBar;