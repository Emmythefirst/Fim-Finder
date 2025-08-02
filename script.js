const apiKey = "7963ec981d7d9df7e8ab009c130cde66";
const url = 'https://api.themoviedb.org/3';
const movieResult = document.getElementById("movieResult")
const movieInput = document.getElementById("movieInput");
const searchBtn = document.getElementById("searchBtn")

function getMovie(movie) {
    if (!movie.trim()) {
  movieResult.textContent = "Please enter a movie name.";
  return;
}
    const urlToFetch = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(movie)}&api_key=${apiKey}`;
    fetch(urlToFetch)
    .then(response => response.json())
    .then(movie => {
        if (movie && movie.results && movie.results.length > 0) {
            getMovieDetails(movie.results[0]);
        } else {
            throw new Error("Oops! Couldn't find the movie you were searching for");
        }
    })
    .catch(error => {
        movieResult.textContent = "Sorry couldn't find your movie";
        console.error(error);
    });
}

function getMovieDetails(movie) {
    const movieId = movie.id;
    const urlToFetch = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;

    fetch(urlToFetch)
        .then(response => response.json())
        .then(movieData => {
            if (movieData && movieData.id) {
                if (movieResult.childNodes.length > 0) {
                    movieResult.innerHTML = "";
                }
                movieResult.innerHTML = `
                <div class="movie-card">
                   <h2>${movieData.title}</h2> 
                   ${getImage(movieData)}
                   <p>Release Date: ${movieData.release_date}</p>
                   <p>${movieData.overview}</p>
                   <p>Rating: ${movieData.vote_average}</p>
                   </div>`;
                getSimilarMovie(movieData);
            } else {
                throw new Error("Oops! Couldn't load movie details.");
            }
        })
        .catch(error => {
            movieResult.textContent = "Sorry, couldn't load movie details.";
            console.error(error);
        });
}

function getImage(movie) {
    if (!movie.poster_path) return "";
    return `<img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title} poster" class="movie-poster">`;
}



function getSimilarMovie(movie) {
    const urlToFetch = `https://api.themoviedb.org/3/movie/${movie.id}/similar?api_key=${apiKey}`;
    fetch(urlToFetch)
    .then(response => response.json())
    .then(similarData => {
        if (similarData.results.length > 0) {
            let similarHTML = "";
            similarData.results.slice(0, 5).forEach(similar => {
                similarHTML += `
                <div class="movie-card">
                 <h2>${similar.title}</h2>
                   ${getImage(similar)}
                   <p>Release Date: ${similar.release_date}</p>
                   <p>${similar.overview}</p>
                   <p>Rating: ${similar.vote_average}</p>
                   </div>`;
            });
            movieResult.innerHTML += similarHTML;
        } else {
            throw new Error("There are no similar movies");
        }
    })
    .catch(error => {
        movieResult.textContent = "Sorry there are no similar movies";
        console.error(error);
    });
}    




// The Event Listeners
searchBtn.addEventListener("click", () => {
if(searchBtn && movieInput && movieResult) {}
if (movieResult.childNodes.length > 0) {
    movieResult.innerHTML = "";
}
    const movie = movieInput.value;
    getMovie(movie);
});