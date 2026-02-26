import { useState, useEffect } from 'react';
import { searchTrailer } from './tmdb';

function Player({ playMovieId }) {
    console.log(playMovieId);
    const [trailerKey, setTrailerKey] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!playMovieId) return;

        const fetchTrailers = async () => {
            setLoading(true);

            const trailers = await searchTrailer(playMovieId);

            if (trailers && trailers.length > 0) {
                const youtubeTrailer = trailers.find(
                    (video) => video.site === "YouTube"
                );

                if (youtubeTrailer) {
                    setTrailerKey(youtubeTrailer.key);
                } else {
                    setTrailerKey(null);
                }
            } else {
                setTrailerKey(null);
            }

            setLoading(false);
        };

        // Petit debounce simple
        const timeout = setTimeout(fetchTrailers, 400);

        return () => clearTimeout(timeout);
    }, [playMovieId]);

    if (!playMovieId) return null;

    return (
        <div>
            <h2>Player</h2>
            {loading && <p>Chargement du trailer...</p>}

            {!loading && trailerKey && (
                <iframe
                    width="560"
                    height="315"
                    src={`https://www.youtube.com/embed/${trailerKey}`}
                    title="YouTube trailer"
                    frameBorder="0"
                    allowFullScreen
                />
            )}

            {!loading && !trailerKey && (
                <p>Aucun trailer YouTube disponible.</p>
            )}
        </div>
    );
}

export default Player;