import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Movie } from "./type";
import MovieThumbnail from "./movie-thumbnail";
import { Badge } from "@/components/ui/badge";

interface MovieTableProps {
  movies: Movie[];
}

export default function MovieTable({ movies }: MovieTableProps) {
  return (
    <div>
      <Table>
        <TableCaption className="sr-only">Admin movie table.</TableCaption>
        <TableHeader>
          <TableRow className="bg-accent/15 hover:bg-accent/50 hover:cursor-pointer ">
            <TableHead className="w-20">#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Year</TableHead>
            <TableHead>Genres</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead className="text-right">Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movies.map((movie, idx) => (
            <TableRow
              key={`movie-${movie.id}`}
              className="bg-accent/15 hover:bg-accent/50 hover:cursor-pointer"
            >
              <TableCell>{idx + 1}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <MovieThumbnail poster={movie.poster} title={movie.title} />
                  <span className="font-medium max-w-60 text-wrap line-clamp-2">
                    {movie.title}
                  </span>
                </div>
              </TableCell>
              <TableCell>{movie.year}</TableCell>
              <TableCell>
                <div className="flex wrap gap-1">
                  {movie.genres.map((genre, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-sm rounded gap-1"
                    >
                      {genre}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                {Number.isFinite(movie.imdb.rating)
                  ? movie.imdb.rating.toFixed(1)
                  : "N/A"}
              </TableCell>
              <TableCell><Badge variant="outline">{movie.status}</Badge></TableCell>
              <TableCell>
                <button className="bg-blue-500 text-white px-4 py-2 rounded">
                  Edit
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
