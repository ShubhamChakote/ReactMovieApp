import "../css/MovieCard.css"
function MovieCard({movie}){

    function onClickFavourite(){
        alert("clicked")
    }

     
    return (
    <div className = "movie-card">
            <div className = "movie-poster">
                <img src = {movie.url} alt={movie.title}/>
                <div className = "movie-overlay">
                    <button className = "favourite-btn" onClick = {onClickFavourite}>
                        ❤
                    </button>
                </div>
            </div>
            
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <div>{movie.release_date}</div>
            </div>

        </div>
      
    );
}

export default MovieCard