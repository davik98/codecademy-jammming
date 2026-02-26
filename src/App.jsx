import { useEffect, useState } from 'react'
import './App.css'
import { generateId } from './utilities';
import Playlists from './components/Playlists';
import SelectedPlaylist from './components/SelectedPlaylist';
import Player from './Player';
import { getAccountLists } from "./tmdb";


function App() {

  const [playlists, setPlaylists] = useState([{ id: generateId(), name: 'Rock', items: [] }, { id: generateId(), name: 'Reggae', items: [] }]);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [playMovieId, setPlayMovieId] = useState(null);

  // PLAYLISTS
  // Créer une playlist
  const addToPlaylists = (playlist) => {
    setPlaylists((prev) => {
      return [{ id: generateId(), name: playlist, items: [] }, ...prev];
    });
  }
  // Supprimer une playlist
  const removeFromPlaylists = (id) => {
    setPlaylists((prev) => prev.filter((t) => t.id !== id));
    if (selectedPlaylistId === id) {
      setSelectedPlaylistId(null);
    }
  }
  // Sélectionner une playlist
  const selectPlaylistId = (id) => {
    setSelectedPlaylistId(id);
  }

  // FILMS
  // ajouter un film a une playlist
  const addMovieToPlaylist = (movie) => {
    if (!selectedPlaylistId) return;
    setPlaylists(prev =>
      prev.map(p =>
        p.id === selectedPlaylistId
          ? {
            ...p,
            items: [...p.items, movie]
          }
          : p
      )
    );
  };
  // Supprimer un film de la playlist sélectionnée
  const removePlaylistMovie = (id) => {
    if (!selectedPlaylistId) return;
    setPlaylists(prev =>
      prev.map(p =>
        p.id === selectedPlaylistId
          ? {
            ...p,
            items: p.items.filter(item => item.id !== id)
          }
          : p
      )
    );
  }
  // Lire un film
  const selectMovieToPlay = (id) => {
    setPlayMovieId(id);
  }


  return (
    <>
      <h1>Jammming</h1>
      <div className="content">
        <Playlists
          playlists={playlists}
          removeFromPlaylists={removeFromPlaylists}
          addToPlaylists={addToPlaylists}
          selectPlaylistId={selectPlaylistId} />
      </div>
      <div className="content">
        <SelectedPlaylist
          playlists={playlists}
          selectedPlaylistId={selectedPlaylistId}
          addMovieToPlaylist={addMovieToPlaylist}
          selectMovieToPlay={selectMovieToPlay}
          removePlaylistMovie={removePlaylistMovie} />
      </div>
      <div className="content">
        <Player
          playMovieId={playMovieId} />
      </div>
    </>
  )
}

export default App;
