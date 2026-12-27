import axios from "axios";

// THE AXIOS INSTANCE WILL BE USED TO MAKE REQUESTS TO THE SERVER
const axiosInstance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
});

axiosInstance.interceptors.request.use(
    async (config) => {
            config.headers['Authorization'] = `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOWU4MTM0N2QyMjkyMTgyNGVhMjY3OGJiNzE1NTFmZiIsIm5iZiI6MTcyNzUyNTk4MC4yNDY0MTksInN1YiI6IjY2ZTJhMzVlMDAwMDAwMDAwMGI5MTIzYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NoyDnqPHn9CZYc8YPZfXU5T37bOYDkdycjRQ5swuVg8`;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// GET POPULAR MOVIE FUNCTION
// UPCOMING SECTION
async function fetchHomeData() {

    try {
        const response1 = await axiosInstance.get('/trending/all/day');
        const response2 = await axiosInstance.get('/trending/movie/week');
        const response3 = await axiosInstance.get('/trending/tv/week');

        const rData1 = response1.data.results;
        const rData2 = response2.data.results;
        const rData3 = response3.data.results;

        if (response1.status == "200" && response2.status == "200" && response3.status == "200") {
            return [rData1, rData2, rData3];
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// MOVIE SECTION
async function fetchMoviesData() {

    try {
        const response1 = await axiosInstance.get('/movie/now_playing');
        const response2 = await axiosInstance.get('/movie/popular');
        const response3 = await axiosInstance.get('/movie/top_rated');

        const rData1 = response1.data.results;
        const rData2 = response2.data.results;
        const rData3 = response3.data.results;

        if (response1.status == "200") {
            return [rData1, rData2, rData3];
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// TV SHOWS SECTION
async function fetchTvShowsData() {

    try {
        const response1 = await axiosInstance.get('/tv/top_rated');
        const response2 = await axiosInstance.get('/tv/on_the_air');
        const response3 = await axiosInstance.get('/tv/popular');

        const rData1 = response1.data.results;
        const rData2 = response2.data.results;
        const rData3 = response3.data.results;

        if (response1.status == "200" && response2.status == "200" && response3.status == "200") {
            return [rData1, rData2, rData3];
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// UPCOMING SECTION
async function fetchUpcomingData() {

    try {
        const response1 = await axiosInstance.get('/trending/all/day');
        const response2 = await axiosInstance.get('/movie/upcoming' ,{
            params: {
                page: 3
            }
        });
        const response3 = await axiosInstance.get('/tv/airing_today');

        const rData1 = response1.data.results;
        const rData2 = response2.data.results;
        const rData3 = response3.data.results;

        if (response1.status == "200" && response2.status == "200" && response3.status == "200") {
            return [rData1, rData2, rData3];
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// GET MOVIE & SERIES BY NAME FUNCTION
async function getByName(name) {
    try {
        const response = await axiosInstance.get(`/search/multi`, {
            params: {
                query: name
            }
        });
        const rData = response.data.results;
        if (response.status == "200") {
            return rData;
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// SINGLE MUVI SECTION
async function fetchSingleData(type, id) {    
    try {
            const response1 = await axiosInstance.get(`/${type}/${id}`);
            const response2 = await axiosInstance.get(`/${type}/${id}/credits`);
            const response3 = await axiosInstance.get(`/${type}/${id}/videos`);
            const response4 = await axiosInstance.get(`/${type}/${id}/recommendations`);            


        const rData1 = response1.data;
        const rData2 = response2.data;
        const rData3 = response3.data.results;
        const rData4 = response4.data.results;        

        if (response1.status == "200" && response2.status == "200" && response3.status == "200" && response4.status == "200") {
            return [rData1, rData2, rData3, rData4];
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// EPISODES SECTION
async function getEpisode(id , season) {
    try {
        const response = await axiosInstance.get(`/tv/${id}/season/${season}`);

        const rData = response.data;
        if (response.status == "200") {
            return rData;
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

// IFRAME SANDBOX SECTION
const EMBED_SANDBOX = 'allow-scripts allow-same-origin allow-forms allow-presentation allow-pointer-lock';

// RESUME STATE SECTION
const RESUME_PREFIX = 'muvi_resume_';

function setResume(tvId, { season, episode }) {
    try {
        localStorage.setItem(RESUME_PREFIX + tvId, JSON.stringify({ season, episode }));
    } catch (error) {
        console.error('Error saving resume state:', error);
    }
}

function getResume(tvId) {
    try {
        const raw = localStorage.getItem(RESUME_PREFIX + tvId);
        return raw ? JSON.parse(raw) : null;
    } catch (error) {
        console.error('Error reading resume state:', error);
        return null;
    }
}

// SEASON TRAILER SECTION
async function getSeasonTrailer(id , season) {
    try {
        const response = await axiosInstance.get(`/tv/${id}/season/${season}/videos`);

        const rData = response.data.results;
        if (response.status == "200") {
            return rData;
        }

    } catch (error) {
        if (error.response) {
            console.log('Error response data:', error.response.data);
            
        } else if (error.request) {
            console.error('Error request data:', error.request);
        } else {
            console.error('Error message:', error.message);
        }
    }
}

export { fetchHomeData , getByName, fetchMoviesData, fetchTvShowsData, fetchUpcomingData , fetchSingleData , getEpisode ,getSeasonTrailer, EMBED_SANDBOX, setResume, getResume};