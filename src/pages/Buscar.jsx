import React from 'react';
import { useState } from 'react';
import './Buscar.css';
import peliculas from '../assets/cine2.jpg';
const Buscar = () => {
    const [searchInput, setSearchInput] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const api_key = '5666eb4b0a5983b2a16b68cdfd492bfe';
    const urlBase = 'https://api.themoviedb.org/3/search/movie';
    const urlImg = 'https://image.tmdb.org/t/p/w200';

    const searchMovies = async () => {
        if (!searchInput.trim()) return;
        
        setLoading(true);
        try {
            const response = await fetch(`${urlBase}?api_key=${api_key}&query=${searchInput}`);
            const data = await response.json();
            setResults(data.results || []);
        } catch (error) {
            console.error('Error al buscar películas:', error);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        searchMovies();
    };

    return (
        <div className="container">
            <div className='header-image'>
            <img src={peliculas} alt="Películas" />
            </div>
            <h1>Buscador de películas</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Ingrese el título de la película"
                />
                <button type="submit">Buscar</button>
            </form>
            
            <div id="results">
                {loading && <p>Cargando...</p>}
                
                {!loading && results.length === 0 && searchInput && (
                    <p>No se encontraron resultados para tu búsqueda</p>
                )}
                
                {!loading && results.length > 0 && (
                    results.map(movie => (
                        <div key={movie.id} className="movie">
                            {movie.poster_path && (
                                <img 
                                    src={urlImg + movie.poster_path} 
                                    alt={movie.title}
                                />
                            )}
                            <div className="movie-content">
                                <h2>{movie.title}</h2>
                                <p>La fecha de lanzamiento fue: {movie.release_date}</p>
                                <p>{movie.overview}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
export default Buscar;