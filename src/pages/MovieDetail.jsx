import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { movies } from '../data/movies'

export default function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const movie = movies.find(m => m.id === id)

  if (!movie) {
    return (
      <main className="container">
        <h2>Movie not found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </main>
    )
  }

  return (
    <main className="container detail">
      <button className="back" onClick={() => navigate(-1)}>← Back</button>
      <h1>{movie.title} <span className="year">({movie.year})</span></h1>
      <p className="description">{movie.description}</p>
      <div className="trailer">
        <iframe
          width="800"
          height="450"
          src={movie.trailer}
          title={`${movie.title} trailer`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </main>
  )
}
