const apiToken = import.meta.env.VITE_TMDB_API_KEY;
const tmdbBaseUrl = "https://api.themoviedb.org/3/";
const options = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: "Bearer " + apiToken,
    },
};

const fetchData = async (url) => {
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
        const jsonResponse = await response.json();
        return jsonResponse;
    } catch (error) {
        console.error('Erreur:', error);
    }
}

// récupérer les listes de l'utilisateur
const getAccountLists = async (accountId, sessionId) => {
    const url =
        `${tmdbBaseUrl}account/${accountId}/lists?session_id=${sessionId}`;

    const data = await fetchData(url);
    return data?.results || [];
};

// créer une liste
const createList = async (name, description, sessionId) => {
    const response = await fetch(
        `${tmdbBaseUrl}list?session_id=${sessionId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + apiToken,
            },
            body: JSON.stringify({
                name,
                description,
                language: "fr",
            }),
        }
    );

    const data = await response.json();
    return data;
};

// ajouter un film à une liste 
const addMovieToTmdbList = async (listId, movieId, sessionId) => {
    await fetch(
        `${tmdbBaseUrl}list/${listId}/add_item?session_id=${sessionId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + apiToken,
            },
            body: JSON.stringify({
                media_id: movieId,
            }),
        }
    );
};

// supprimer un film
const removeMovieFromTmdbList = async (listId, movieId, sessionId) => {
    await fetch(
        `${tmdbBaseUrl}list/${listId}/remove_item?session_id=${sessionId}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + apiToken,
            },
            body: JSON.stringify({
                media_id: movieId,
            }),
        }
    );
};

// recherche de film
const searchMovie = async (searchTitle, page = 1) => {
    // const url = tmdbBaseUrl + "genre/movie/list?language=fr";
    const url = tmdbBaseUrl + `search/movie?language=fr&query=${searchTitle}&page=${page}`;
    const data = await fetchData(url);
    return data?.results || [];
}

// recherche de trailer
const searchTrailer = async (movieId) => {
    const url = tmdbBaseUrl + `movie/${movieId}/videos?language=fr`;
    const data = await fetchData(url);
    return data?.results || [];
}

export {
    searchMovie,
    searchTrailer,
    getAccountLists,
    createList,
    addMovieToTmdbList,
    removeMovieFromTmdbList
};