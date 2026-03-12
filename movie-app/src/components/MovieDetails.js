import { useParams } from "react-router-dom";
import movies from "../movies";

function MovieDetails(){

  const { id } = useParams();

  const movie = movies.find(m => m.id === parseInt(id));

  return(

    <div className="movie-details">

      <h2>{movie.title}</h2>

      <p><b>Year:</b> {movie.year}</p>
      <p><b>Rating:</b> {movie.rating}</p>
      <p>{movie.description}</p>

    </div>

  );
}

export default MovieDetails;