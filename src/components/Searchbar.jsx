import { useState, useEffect } from "react";
import { searchMovie } from "../tmdb";

function Searchbar({ addMovieToPlaylist }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Recherche automatique quand query change
  useEffect(() => {
    if (query.length < 3) {
      setResults([]);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      const movies = await searchMovie(query);
      setResults(movies || []);
      setLoading(false);
    };

    // Petit debounce simple
    const timeout = setTimeout(fetchMovies, 400);

    return () => clearTimeout(timeout);
  }, [query]);


  const handleSelectMovie = (movie) => {
    addMovieToPlaylist(movie);
    setQuery("");
    setResults([]);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Rechercher un film..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Recherche...</p>}

      {results.length > 0 && (
        <ul>
          {results.map((movie) => (
            <li
              key={movie.id}
              onClick={() => handleSelectMovie(movie)}
              style={{ cursor: "pointer" }}
            >
              {movie.title} ({movie.release_date?.slice(0, 4)})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  /*
  <input
    list="movies"
    value={query}
    onChange={(e) => handleSearch(e.target.value)}
  />

  <datalist id="movies">
    {results.map(movie => (
      <option
        key={movie.id}
        value={movie.id}
        label={movie.title}
      />
    ))}
  </datalist>

      
  <form onSubmit={searchTermHandler}>
    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
    <p>You are searching for: {searchTerm}</p>
    <button type="submit">Search</button>
  </form>
  */
}
export default Searchbar;