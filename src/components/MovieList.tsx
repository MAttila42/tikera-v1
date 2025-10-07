import movies from '@/assets/movies.json'

import MovieCard from '@/components/MovieCard'
import { DayContext } from '@/contexts/DayContext'
import { use, useMemo } from 'react'

function MovieList() {
  const { day } = use(DayContext)!
  const moviesToday = useMemo(() => movies
    .filter(m => m.screenings.some(s => s.weekday === day))
    .map(movie => ({
      ...movie,
      screenings: movie.screenings.filter(s => s.weekday === day),
    })), [day])

  return moviesToday.map(movie => (
    <MovieCard
      key={movie.id}
      movie={movie}
    />
  ))
}

export default MovieList
