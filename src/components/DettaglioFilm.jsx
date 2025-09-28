import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

function DettaglioFilm() {

  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  
  useEffect(() => {
    axios.get(`http://localhost:3000/api/movies/${id}`).then((resp) => {
      setMovie(resp.data)
    })
  }, [id])
 

   
  if (!movie) {
    return (
      <div className="text-center p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold text-gray-700">Caricamento in corso o Film non trovato...</p>
      </div>
    )
  }

  return (
    <div className="container mt-5">
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-6">
        <div className="card shadow-sm p-4">
          <div className="text-center mb-4">
            <img 
              src={`/images/${movie.image}`} 
              alt={movie.title} 
              className="img-fluid rounded" 
              style={{ maxHeight: '400px', objectFit: 'cover' }}
            />
          </div>
          <h2 className="card-title text-center mb-3">{movie.title}</h2>
          <div className="card-body">
            <div className="mb-3">
              <p className="fw-bold mb-0">Regista:</p>
              <p>{movie.director}</p>
            </div>
            <div className="mb-3">
              <p className="fw-bold mb-0">Genere:</p>
              <p>{movie.genre}</p>
            </div>
            <div className="mb-3">
              <p className="fw-bold mb-0">Anno di uscita:</p>
              <p>{movie.release_year}</p>
            </div>
            <div>
              <p className="fw-bold mb-0">Trama:</p>
              <p>{movie.abstract}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default DettaglioFilm