import Moviecard from "../components/movie-card";
import {useState,useEffect} from "react";
import { searchMovies,getPopularMovies,getMoviesByMood } from "../services/api";
import "../css/Home.css";

const moodToGenre = {
    happy: 35,      // Comedy
    sad: 18,        // Drama
    action: 28,     // Action
    romantic: 10749,// Romance
    thriller: 53   // Thriller
};

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [mood, setMood] = useState("");

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (err) {
                setError("Failed to load movies");
            } finally {
                setLoading(false);
            }
        };
        loadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim() || loading) return;

        setLoading(true);
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch {
            setError("Failed to search movies");
        } finally {
            setLoading(false);
        }
    };

    const handleMoodChange = async (e) => {
        const selectedMood = e.target.value;
        setMood(selectedMood);

        if (!selectedMood) return;

        setLoading(true);
        try {
            const moodMovies = await getMoviesByMood(moodToGenre[selectedMood]);
            setMovies(moodMovies);
            setError(null);
        } catch {
            setError("Failed to load mood-based movies");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home">

            {/* Mood selector */}
            <select className="mood-select" value={mood} onChange={handleMoodChange}>
                <option value="">Select Mood</option>
                <option value="happy">😊 Happy</option>
                <option value="sad">😢 Sad</option>
                <option value="action">🔥 Action</option>
                <option value="romantic">❤️ Romantic</option>
                <option value="thriller">😱 Thriller</option>
            </select>

            {/* Search */}
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search for movies..."
                    className="searchinput"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <div className="loading">Loading...</div>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <Moviecard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;