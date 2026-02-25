import { useState } from "react";
// function Searchbar({ search, handleSearch }) {
function Searchbar(props) {
  const [searchTerm, setSearchTerm] = useState(props.search);
  const searchTermHandler = (e) => {
    e.preventDefault();
    props.handleSearch(searchTerm);
  }
  return (
    <>
      <form onSubmit={searchTermHandler}>
        <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        <p>You are searching for: {searchTerm}</p>
        <button type="submit">Search</button>
      </form>
    </>
  );
}
export default Searchbar;