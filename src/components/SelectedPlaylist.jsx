// import { useEffect, useState } from 'react';
import Searchbar from './Searchbar';

function SelectedPlaylist({ playlists, selectedPlaylistId }) {
    if (playlists.length === 0) return null;

    if (!selectedPlaylistId) {
        return <p>Sélectionnez une playlist</p>;
    }

    const selectedPlaylist = playlists.find(p => p.id === selectedPlaylistId);

    return (<>
        <h2>Now playing {selectedPlaylist.name}</h2>
        <ul>
            {selectedPlaylist.items.map((item) => (
                <li key={item.id}>{item.title}</li>
            ))}
        </ul>
        <h2>Ajouter un titre</h2>
        <Searchbar />
    </>);
}

export default SelectedPlaylist;