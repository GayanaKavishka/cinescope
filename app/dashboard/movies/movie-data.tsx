import MovieTable from "./movie-table";
import { searchMovie } from "@/action/movies";

export default async function Moviedata() {

  const {data,success} = await searchMovie();

  if(!success){
    return(
      <div className="flex items-center justify-center h-full">
        <div>No movies found in Database</div>
      </div>
    )
  }

  const refineMovies = data.map((movie)=>({
    id: movie._id.toString(),
    title: movie.title,
    year: movie.year,
    plot: movie.plot,
    rated: movie.rated ?? "N/A",
    runtime: movie.runtime,
    genres: movie.genres,
    status: movie.status ?? "Published",
    poster: movie.poster,
    backdrop: movie.backdrop,
    directors: movie.directors,
    imdb: movie.imdb,
    rating: movie.rating,

  }))
  return (
    <MovieTable movies={refineMovies}/>
  );
}
