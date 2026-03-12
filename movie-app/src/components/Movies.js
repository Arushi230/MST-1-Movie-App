import movies from "../movies";
import { Link } from "react-router-dom";

function Movies() {
  return (

    <div className="movies-container">

      {movies.map(movie => (

        <Link to={`/movie/${movie.id}`} key={movie.id} style={{textDecoration:"none",color:"white"}}>

          <div className="movie-card">
            <h3>{movie.title}</h3>
            <p>{movie.year}</p>
          </div>

        </Link>

      ))}

    </div>

  );
}

export default Movies;