import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function MovieCard({ movie }) {
  const navigate = useNavigate()

  function openDetail() {
    navigate(`/movie/${movie.id}`)
  }

  return (
    <div className="card" onClick={openDetail} role="button" tabIndex={0} onKeyPress={openDetail}>
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <div className="card-body">
        <h3>{movie.title} <span className="year">({movie.year})</span></h3>
      </div>
    </div>
  )
}
