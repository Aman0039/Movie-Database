// Mouse Event
const form = document.getElementById('form');

function mouseOver() {
    form.style.backgroundColor = "rgb(174, 150, 249)"
}

function mouseOut() {
    form.style.backgroundColor = ""
}

// Button Function

async function addMovie() {
    let movie = {
        "movieTitle": document.getElementById("movie-title").value,
        "year": document.getElementById("year").value,
        "gener": document.getElementById("gener").value,
        "imageURL": document.getElementById("img-url").value
    }

    if (!(movie.movieTitle && movie.gener && movie.year && movie.imageURL)) {
        alert('Please check all the required input areas !!')
        return;
    }

    // Get existing movies from localStorage
    let movies = JSON.parse(localStorage.getItem("movies")) || [];
    movies.push(movie);
    localStorage.setItem("movies", JSON.stringify(movies));

    // Input-Box Should Empty for The Next Entries.
    document.getElementById("movie-title").value = ""
    document.getElementById("year").value = ""
    document.getElementById("gener").value = ""
    document.getElementById("img-url").value = ""

    // fetching movie data;
    fetchData()
}

// Function for fetching Data from localStorage.
function fetchData() {
    try {
        const movies = JSON.parse(localStorage.getItem("movies")) || [];
        let movieList = document.getElementById("movie-list");
        movieList.innerHTML = "";

        movies.forEach((movieData) => {
            let movieBox = document.createElement('div');
            movieBox.innerHTML =
                `
                    <h4><b>${movieData.movieTitle}</b></h4>
                    <img src="${movieData.imageURL}" alt="movieImg">
                    <p>${movieData.gener}</p>
                    <p>${movieData.year}</p>
                `
            movieList.append(movieBox)
        })
    } catch (error) {
        console.log(error);
        alert('Unable to Fetch the Data !!')
    }
}
