import { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function Home() {

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/movies`)
      .then((response) => {
        setMovies(response.data);
      })
      .catch((err) => {
        console.log("Errore durante il recupero dei film:", err);
      });
  }, []);

  return (
    <div className="container mt-4">
      <div className="row">
        {movies.map(movie => (
          <div key={movie.id} className="col-12 col-md-6 col-lg-4 mb-4">
            <Link to={`/films/${movie.id}`} className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <p className="card-text">Regista: {movie.director}</p>
                  <p className="card-text">Anno: {movie.release_year}</p>
                  <p className="card-text">Genere: {movie.genre}</p>
                  <img src={movie.image} alt={movie.title} />
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home;