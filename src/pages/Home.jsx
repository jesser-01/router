import React from 'react'
import { movies } from '../data/movies'
import MovieCard from '../components/MovieCard'

export default function Home() {
  return (
    <main className="container">
      <h1>Movie Gallery</h1>
      <div className="grid">
        {movies.map(m => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </main>
  )
}
