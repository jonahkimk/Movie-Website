import MovieCard from "../components/MovieCard"
import { useState } from "react";
import "../css/Home.css"

function Home()
{

    const[searchQuery, setsearchQuery] = useState("");

    const movies = [
       { id: 1, title: "IT", release_date: "2025"},
       { id: 2, title: "Jumanji", release_date: "2023"},
       { id: 3, title: "John Wick 3", release_date: "2023"},
       { id: 4, title: "The Matrix", release_date: "2008"},
       { id: 5, title: "Terminator", release_date: "2015"}
    
    ]

    const handleSearch =(e) =>{
        e.preventDefault()
        alert(searchQuery)
        setsearchQuery("")
    }

    return (
     <>

     <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme">
    <span class="icon sun">☀️</span>
    <span class="icon moon">🌙</span>
    </button>

    <div className="home"> 
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="Search for movies..." 
            className="search-input"
            value={searchQuery}
            onChange={ (e) => setsearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>


        </form>
    </div>

    <div className="home">   
        <div className="movies-grid">
            {movies.map((movie) => (
                movie.title.toLowerCase().startsWith(searchQuery) &&
                 <MovieCard movie={movie} key={movie.id} />))
            }
        </div>

    </div>
        </>

    );
}

export default Home