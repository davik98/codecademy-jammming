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

const searchMovie = async (searchTitle, page = 1) => {
    // const url = tmdbBaseUrl + "genre/movie/list?language=fr";
    const url = tmdbBaseUrl + `search/movie?language=fr&query=${searchTitle}&page=${page}`;
    const data = await fetchData(url);
    return data?.results || [];
}

export default searchMovie;