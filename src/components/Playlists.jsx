import { useState } from 'react';
function Playlists({
    playlists,
    removeFromPlaylists,
    addToPlaylists,
    selectPlaylistId,
    renamePlaylist
}) {

    const [newPlaylist, setNewPlaylist] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editingName, setEditingName] = useState('');

    const handleClickAdd = (e) => {
        if (newPlaylist === '') {
            return;
        }
        addToPlaylists(newPlaylist);
        setNewPlaylist('');
    }

    const handleRename = (id) => {
        if (editingName.trim() === '') return;

        renamePlaylist(id, editingName);
        setEditingId(null);
        setEditingName('');
    };

    return (
        <>
            <h2>Playlists</h2>
            {playlists.length === 0 ? (
                <p>Créez une playlist</p>
            ) : (
                <ul className="playlists">
                    {playlists.map((item) => (
                        <li key={'playlist' + item.id}>

                            {editingId === item.id ? (
                                <>
                                    <input
                                        value={editingName}
                                        onChange={(e) => setEditingName(e.target.value)}
                                    />
                                    <button onClick={() => handleRename(item.id)}>💾</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => selectPlaylistId(item.id)}>
                                        {item.name}
                                    </button>

                                    <button onClick={() => {
                                        setEditingId(item.id);
                                        setEditingName(item.name);
                                    }}>
                                        ✏️
                                    </button>
                                </>
                            )}

                            <button onClick={() => removeFromPlaylists(item.id)}>
                                &times;
                            </button>

                        </li>
                    ))}
                </ul>
            )}

            <h2>Créer une playlist</h2>
            <input type="text" id="newPlaylist" onChange={(e) => setNewPlaylist(e.target.value)} value={newPlaylist} placeholder="Nom de la playlist" />
            <button type="submit" onClick={handleClickAdd}> Créer</button >
        </>

    )
}

export default Playlists;