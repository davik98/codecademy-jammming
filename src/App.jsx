import { useEffect, useState } from 'react'
import './App.css'
import Searchbar from './components/Searchbar';
import Searchresult from './components/Searchresult';
import searchMovie from './tmdb';
import { generateId } from './utilities';
import Playlists from './components/Playlists';
import SelectedPlaylist from './components/SelectedPlaylist';


function App() {

  // const [count, setCount] = useState(0);
  // const [search, setSearch] = useState('init search');
  // const [result, setResult] = useState([]);
  // const [playlists, setPlaylists] = useState([]);

  /*
  // reçoit la recherche depuis Searchbar
  const handleSearch = (search) => {
    setSearch(search);
    alert("submitted " + search);
  }

  // useEffect qui rafraichit la recherche à chaque fois qu'elle change
  useEffect(() => {
    alert('useEffect');
    searchMovie();
  }, [search]);

  // reçoit les films à ajouter à la playlist en cours
  const addToPlaylist = (movies) => {
    //setSearch(search);
    alert("add movies to playlist " + movies);
  }
  */

  /*
  TODO
  Mettre en place un générateur d'id pour les paylists
  */

  const [playlists, setPlaylists] = useState([{ id: generateId(), name: 'Rock', items: [] }, { id: generateId(), name: 'Reggae', items: [] }]);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);

  // Supprimer une playlist
  const removeFromPlaylists = (id) => {
    setPlaylists((prev) => prev.filter((t) => t.id !== id));
    if (selectedPlaylistId === id) {
      setSelectedPlaylistId(null);
    }
  }

  // Créer une playlist
  const addToPlaylists = (playlist) => {
    setPlaylists((prev) => {
      return [{ id: generateId(), name: playlist, items: [{ id: 1, title: 'oui' }, { id: 2, title: 'non' }] }, ...prev];
    });
  }

  // Sélectionner une playlist
  const selectPlaylistId = (id) => {
    setSelectedPlaylistId(id);
  }

  const addMovieToPlaylist = (item) => {


  }

  return (
    <>
      <h1>Jammming</h1>
      <div className="content">
        <Playlists playlists={playlists} removeFromPlaylists={removeFromPlaylists} addToPlaylists={addToPlaylists} selectPlaylistId={selectPlaylistId} />
      </div>
      <div className="content">
        <SelectedPlaylist playlists={playlists} selectedPlaylistId={selectedPlaylistId} addMovieToPlaylist={addMovieToPlaylist} />
      </div>
      <div className="content">
        <h2>Player</h2>
      </div>
    </>
    /*
    <Searchbar search={search} handleSearch={handleSearch} />
    <Searchresult search={search} result={result} addToPlaylist={addToPlaylist} />
    */
  )
}

export default App;
