// import { useEffect, useState } from 'react';
import Searchbar from './Searchbar';

function SelectedPlaylist({ playlists, selectedPlaylistId, addMovieToPlaylist, selectMovieToPlay, removePlaylistMovie }) {
    if (playlists.length === 0) return null;

    if (selectedPlaylistId === null) {
        return <p>Sélectionnez une playlist</p>;
    }

    const selectedPlaylist = playlists.find(p => p.id === selectedPlaylistId);

    return (<>
        <h2>Now playing {selectedPlaylist.name}</h2>
        <ul>
            {selectedPlaylist.items.map((item) => (
                <li key={item.id}>
                    <button onClick={() => selectMovieToPlay(item.id)}>{item.title}</button>
                    <button onClick={() => removePlaylistMovie(item.id)}>&times;</button>
                </li>
            ))}
        </ul>
        <h2>Ajouter un titre</h2>
        <Searchbar addMovieToPlaylist={addMovieToPlaylist} />
    </>);
}

export default SelectedPlaylist;