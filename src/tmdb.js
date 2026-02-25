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
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erreur:', error);
    }
}

const searchMovie = (searchTitle) => {

    // alert('searchMovie');
    const url = tmdbBaseUrl + "genre/movie/list?language=fr";
    fetchData(url)
        .then(data => {
            // alert(data.genres);
        });
}

export default searchMovie;