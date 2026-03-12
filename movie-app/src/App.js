import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home";
import Movies from "./components/Movies";
import MovieDetails from "./components/MovieDetails";

import "./styles.css";

function App(){

  return(

    <Router>

      {/* Bubbles Animation */}

      <div className="bubble" style={{left:"10%",animationDelay:"0s"}}></div>
      <div className="bubble" style={{left:"25%",animationDelay:"3s"}}></div>
      <div className="bubble" style={{left:"40%",animationDelay:"6s"}}></div>
      <div className="bubble" style={{left:"60%",animationDelay:"2s"}}></div>
      <div className="bubble" style={{left:"80%",animationDelay:"5s"}}></div>

      <h1>Movie Listing App</h1>

      <nav>

        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>

      </nav>

      <Routes>

        <Route path="/" element={<Home/>} />
        <Route path="/movies" element={<Movies/>} />
        <Route path="/movie/:id" element={<MovieDetails/>} />

      </Routes>

    </Router>

  );
}

export default App;