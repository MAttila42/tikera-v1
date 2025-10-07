import type movies from '@/assets/movies.json'

export type Movie = typeof movies[0]
export type Screening = typeof movies[0]['screenings'][0]
export type Room = typeof movies[0]['screenings'][0]['room']
export type Seat = typeof movies[0]['screenings'][0]['bookings'][0]
