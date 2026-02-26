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
        `${tmdbBaseUrl}list?language=fr&session_id=${sessionId}`,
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


// modifier une liste
// PUT non fonctionnel dans l'api tmbd v3
/*
const updateList = async (listId, name, description = "", sessionId) => {
    const response = await fetch(
        `${tmdbBaseUrl}list/${listId}?session_id=${sessionId}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                accept: "application/json",
                Authorization: "Bearer " + apiToken,
            },
            body: JSON.stringify({
                name,
                description,
                public: false,
            }),
        }
    );

    return await response.json();
};
*/


// supprimer une liste
const deleteList = async (listId, sessionId) => {
    const response = await fetch(
        `${tmdbBaseUrl}list/${listId}?session_id=${sessionId}`,
        {
            method: "DELETE",
            headers: {
                accept: "application/json",
                Authorization: "Bearer " + apiToken,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        console.error("Erreur suppression:", data);
        throw new Error("Impossible de supprimer la playlist");
    }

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

// récupérer tous les films d'une liste
const getListDetails = async (listId) => {
    const response = await fetch(
        `${tmdbBaseUrl}list/${listId}?language=fr`,
        {
            headers: {
                accept: "application/json",
                Authorization: "Bearer " + apiToken,
            },
        }
    );

    const data = await response.json();
    return data;
};

// recherche de film
const searchMovie = async (searchTitle, page = 1) => {
    // const url = tmdbBaseUrl + "genre/movie/list?language=fr";
    const url = `${tmdbBaseUrl}search/movie?language=fr&query=${searchTitle}&page=${page}`;
    const data = await fetchData(url);
    return data?.results || [];
}

// recherche de trailer
const searchTrailer = async (movieId) => {
    const url = `${tmdbBaseUrl}movie/${movieId}/videos?language=fr`;
    const data = await fetchData(url);
    return data?.results || [];
}



// AUTH

const createRequestToken = async () => {
    const response = await fetch(
        `${tmdbBaseUrl}authentication/token/new`,
        {
            headers: {
                accept: "application/json",
                Authorization: "Bearer " + apiToken,
            },
        }
    );

    const data = await response.json();
    return data.request_token;
};

const createSession = async (requestToken) => {
    const response = await fetch(
        `${tmdbBaseUrl}authentication/session/new`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + apiToken,
            },
            body: JSON.stringify({
                request_token: requestToken,
            }),
        }
    );

    if (!response.ok) {
        const error = await response.json();
        console.error("Session error:", error);
        return null;
    }

    const data = await response.json();
    return data.session_id;
};

const getAccountDetails = async (sessionId) => {
    const response = await fetch(
        `${tmdbBaseUrl}account?session_id=${sessionId}`,
        {
            headers: {
                accept: "application/json",
                Authorization: "Bearer " + apiToken,
            },
        }
    );

    return await response.json();
};

const deleteSession = async (sessionId) => {
    const response = await fetch(
        `https://api.themoviedb.org/3/authentication/session?api_key=${import.meta.env.VITE_TMDB_API_KEY}`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                session_id: sessionId
            })
        }
    );

    return await response.json();
};

export {
    searchMovie,
    searchTrailer,
    getAccountLists,
    createList,
    getListDetails,
    deleteList,
    addMovieToTmdbList,
    removeMovieFromTmdbList,
    createRequestToken,
    createSession,
    getAccountDetails,
    deleteSession
};