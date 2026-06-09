import { useState } from "react";

function MovieCard({ movie, onDelete }) {
    return (
        <div>
            <h3>{movie.title}</h3>
            <p>{movie.year}</p>
            <button onClick={() => onDelete(movie.id)}>Удалить</button>
        </div>
    );
}

function MoviesApp() {
    const [movies, setMovies] = useState([
        { id: 1, title: "Inception", year: 2010 },
        { id: 2, title: "Interstellar", year: 2014 }
    ]);

    const deleteMovie = (id) => {
        setMovies(movies.filter((m) => m.id !== id));
    };

    return (
        <div>
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    onDelete={deleteMovie}
                />
            ))}
        </div>
    );
}

export default MoviesApp;