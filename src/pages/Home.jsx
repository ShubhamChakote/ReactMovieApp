import MovieCard from "../components/MovieCard";
import { useState } from "react";
import NavBar from "../components/NavBar";
import "../css/Home.css"
function Home() {

    const [searchQuery , setSearchQuery] = useState("");

    const movies = [
        { id: "1", title: "harry potter", release_date: "2008" },
        { id: "2", title: "john wick", release_date: "2013" },
        { id: "3", title: "lion king", release_date: "2002" }
    ]

    const movieSearch = (e) => {
        e.preventDefault() //used to prevent the default behaviour of submit btn which is refreshing the page
        alert(searchQuery)
        setSearchQuery("") // setting value in search input to blank after clicking on search
    }

    return (

        

        <div className="home">

            <form action="" onSubmit={movieSearch}
                className="search-form">
                <input type="text"
                    placeholder="Search for movies"
                    className="search-input"
                    value={searchQuery}
                    onChange={(e)=> setSearchQuery(e.target.value)} // used to update the state based on input
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            <div className="movies-grid">
                {movies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>

    );


}

export default Home;