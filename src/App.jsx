import { useEffect, useState } from 'react'
import './App.css'
import { generateId } from './utilities';
import Playlists from './components/Playlists';
import SelectedPlaylist from './components/SelectedPlaylist';
import Player from './Player';
import { getAccountLists, createRequestToken, createSession, getAccountDetails, createList, getListDetails, deleteList, addMovieToTmdbList, removeMovieFromTmdbList, deleteSession } from "./tmdb";


function App() {

  // LOGIN TMDB
  // auth session tmdb
  const [sessionId, setSessionId] = useState(
    localStorage.getItem("tmdb_session")
  );
  const [accountId, setAccountId] = useState(
    localStorage.getItem("tmdb_account")
  );

  // bouton login
  const handleLogin = async () => {
    const requestToken = await createRequestToken();
    console.log(`requestToken ${requestToken}`);
    window.location.href =
      `https://www.themoviedb.org/authenticate/${requestToken}?redirect_to=${window.location.origin}`;
  };

  // retour après login
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const approved = params.get("approved");
    const requestToken = params.get("request_token");

    if (!approved || !requestToken) return;

    // Empêche double exécution en dev et le deny qui s'en suit
    if (sessionId) return;

    handleCreateSession(requestToken);
  }, []);

  // création de session
  const handleCreateSession = async (requestToken) => {
    const session = await createSession(requestToken);

    if (!session) return;

    setSessionId(session);
    localStorage.setItem("tmdb_session", session);

    const account = await getAccountDetails(session);

    setAccountId(account.id);
    localStorage.setItem("tmdb_account", account.id);

    window.history.replaceState({}, document.title, "/");
  };

  // déconnexion
  const handleLogout = async () => {
    try {
      await deleteSession(sessionId);

      // Reset du state
      setSessionId(null);
      setAccountId(null);
      setPlaylists([]);
      setSelectedPlaylistId(null);

      // localStorage
      localStorage.removeItem("tmdb_session");
      localStorage.removeItem("tmdb_account");

    } catch (error) {
      console.error("Erreur logout:", error);
    }
  };

  // charge les listes tmdb au démarrage
  const [playlists, setPlaylists] = useState([]);
  useEffect(() => {
    loadLists();
  }, [sessionId, accountId]);

  // fonction de chargement des listes, déportée du useEffect pour l'utiliser lors du renommage de liste
  const loadLists = async () => {
    if (!sessionId || !accountId) return;
    const lists = await getAccountLists(accountId, sessionId);
    const formatted = lists.map(list => ({
      id: list.id,
      name: list.name,
      items: []
    }));

    setPlaylists(formatted);
  };


  // charge le contenu de la playlist en cours
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  useEffect(() => {
    if (!selectedPlaylistId) return;

    const loadListItems = async () => {
      const data = await getListDetails(selectedPlaylistId);

      setPlaylists(prev =>
        prev.map(p =>
          p.id === selectedPlaylistId
            ? { ...p, items: data.items }
            : p
        )
      );
    };

    loadListItems();

  }, [selectedPlaylistId]);
  const [playMovieId, setPlayMovieId] = useState(null);

  // PLAYLISTS
  // Créer une playlist
  const addToPlaylists = async (playlistName) => {
    const newList = await createList(
      playlistName,
      "Liste créée depuis mon app",
      sessionId
    );

    setPlaylists(prev => [
      {
        id: newList.list_id, // id TMDB réel
        name: playlistName,
        items: []
      },
      ...prev
    ]);
  };

  // modifier une playlist
  const renamePlaylist = async (id, newName) => {
    // récupérer l’ancienne liste
    const oldList = await getListDetails(id);
    // créer nouvelle liste
    const newList = await createList(newName, "", sessionId);
    // copier les films
    for (const movie of oldList.items) {
      await addMovieToTmdbList(newList.list_id, movie.id, sessionId);
    }
    // supprimer ancienne
    await deleteList(id, sessionId);
    // refresh
    await loadLists();
    // sélectionner nouvelle
    setSelectedPlaylistId(newList.list_id);
  };

  // Supprimer une playlist
  const removeFromPlaylists = async (id) => {
    try {
      // Supprimer sur TMDB
      await deleteList(id, sessionId);

      // Mettre à jour le state React
      setPlaylists((prev) => prev.filter((t) => t.id !== id));

      // Reset si sélectionnée
      if (selectedPlaylistId === id) {
        setSelectedPlaylistId(null);
      }

    } catch (error) {
      console.error("Erreur suppression playlist:", error);
    }
  };



  // FILMS
  // ajouter un film a une playlist
  const addMovieToPlaylist = async (movie) => {
    if (!selectedPlaylistId || !sessionId) return;

    await addMovieToTmdbList(
      selectedPlaylistId,
      movie.id,
      sessionId
    );

    setPlaylists(prev =>
      prev.map(p =>
        p.id === selectedPlaylistId
          ? { ...p, items: [...p.items, movie] }
          : p
      )
    );

    console.log("Ajout TMDB:", selectedPlaylistId, movie.id);
  };

  // Supprimer un film de la playlist sélectionnée
  const removePlaylistMovie = async (movieId) => {
    if (!selectedPlaylistId) return;

    await removeMovieFromTmdbList(
      selectedPlaylistId,
      movieId,
      sessionId
    );

    setPlaylists(prev =>
      prev.map(p =>
        p.id === selectedPlaylistId
          ? {
            ...p,
            items: p.items.filter(item => item.id !== movieId)
          }
          : p
      )
    );
    setPlayMovieId(null);
  };

  return (
    <>
      {!sessionId && (
        <button onClick={handleLogin}>
          Se connecter à TMDB
        </button>
      )}
      {sessionId && <p>Connecté à TMDB ✅ <button onClick={handleLogout}>Se déconnecter</button></p>}
      <h1>Jammming</h1>
      <div>
        <Player
          playMovieId={playMovieId} />
      </div>
      <div className="content">
        <Playlists
          playlists={playlists}
          removeFromPlaylists={removeFromPlaylists}
          addToPlaylists={addToPlaylists}
          selectPlaylistId={setSelectedPlaylistId}
          renamePlaylist={renamePlaylist}
        />
      </div>
      <div className="content">
        <SelectedPlaylist
          playlists={playlists}
          selectedPlaylistId={selectedPlaylistId}
          addMovieToPlaylist={addMovieToPlaylist}
          selectMovieToPlay={setPlayMovieId}
          removePlaylistMovie={removePlaylistMovie} />
      </div>
    </>
  )
}

export default App;
