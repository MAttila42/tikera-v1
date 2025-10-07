import type { Movie } from '@/types'
import MoviePopup from '@/components/MoviePopup'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog'

function MovieCard({
  movie,
}: {
  movie: Movie
}) {
  return (
    <Dialog>
      <DialogTrigger className="rounded-lg outline-none ring-offset-background transition-all duration-200 ease-in-out sm:w-56 active:scale-99 hover:scale-102 focus:(outline-none ring ring-2 ring-offset-2 ring-ring)">
        <Card key={movie.id} className="h-full w-full">
          <CardHeader>
            <img
              src={`images/${movie.image}`}
              className="rounded-lg"
              draggable="false"
            />
          </CardHeader>
          <CardContent>
            <CardTitle>{movie.title}</CardTitle>
            <CardDescription>
              {`${movie.genre} - ${movie.duration} mins`}
            </CardDescription>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-h-11/12 w-11/12 flex rounded-lg p-0 sm:w-160">
        <MoviePopup movie={movie} />
      </DialogContent>
    </Dialog>
  )
}

export default MovieCard
