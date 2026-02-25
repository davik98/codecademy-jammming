import { useState } from 'react';
function Playlists({ playlists, removeFromPlaylists, addToPlaylists, selectPlaylistId }) {

    const [newPlaylist, setNewPlaylist] = useState('');

    const handleClickAdd = (e) => {
        if (newPlaylist === '') {
            return;
        }
        addToPlaylists(newPlaylist);
        setNewPlaylist('');
    }

    return (
        <>
            <h2>Playlists</h2>
            {
                playlists.length === 0 ? (
                    <p>Créez une playlist</p>
                ) : (
                    <ul className="playlists">
                        {playlists.map((item) => {
                            return (
                                <li key={'playlist' + item.id}>
                                    <button onClick={() => selectPlaylistId(item.id)}>{item.id} {item.name}</button>
                                    <button onClick={() => removeFromPlaylists(item.id)}>&times;</button>
                                </li>
                            );
                        })}
                    </ul>
                )
            }
            <h2>Créer une playlist</h2>
            <input type="text" id="newPlaylist" onChange={(e) => setNewPlaylist(e.target.value)} value={newPlaylist} placeholder="Nom de la playlist" />
            <button type="submit" onClick={handleClickAdd}> Créer</button >
        </>

    )
}

export default Playlists;