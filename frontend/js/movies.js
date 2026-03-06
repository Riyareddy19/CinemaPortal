let movies = [];
let container;
const today = new Date();

window.addEventListener("DOMContentLoaded", function () {

    container = document.getElementById("movie-container");

    
    const loginStatus = localStorage.getItem("isLoggedIn");

    if (loginStatus !== "true") {
        alert("Not logged in. Redirecting...");
        window.location.replace("login.html");
        return;
    }

    fetchMovies();


    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase();

            const filteredMovies = movies.filter(movie =>
                movie.name.toLowerCase().includes(searchValue)
            );

            displayMovies(filteredMovies);
        });
    }
});


async function fetchMovies() {
    try {
        const response = await fetch("http://localhost:8080/api/movies");

        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }

        movies = await response.json();
        displayMovies(movies);

    } catch (error) {
        console.error("Error fetching movies:", error);
    }
}


function displayMovies(movieList) {

    if (!container) return;

    container.innerHTML = "";

    movieList.forEach((movie) => {

        const release = new Date(movie.releaseDate);
        const daysPassed = Math.floor((today - release) / (1000 * 60 * 60 * 24));

        let actionSection = "";

        if (daysPassed <= 30) {

            actionSection = `
                <div class="theatre-action">
                    <div class="status-badge theatre">
                        <span class="status-dot"></span>
                        In Theatres
                    </div>

                    <button class="book-btn" 
                        onclick="redirectToBMS('${movie.name}')">
                        Book Tickets
                    </button>
                </div>
            `;

        } else {


            let platforms = "";

            if (movie.ottPlatforms) {
                platforms = movie.ottPlatforms
                    .split(",")
                    .map(platform =>
                        `<span class="badge bg-primary me-1">${platform.trim()}</span>`
                    )
                    .join("");
            }

            actionSection = `
                <div class="status-badge streaming">
                    <span class="status-dot"></span>
                    Streaming Now
                </div>

                <div class="mb-3">${platforms}</div>

                <a href="${movie.ottLink || '#'}" target="_blank" 
                   class="btn btn-success w-100">
                   Watch Now
                </a>
            `;
        }

        container.innerHTML += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <div class="movie-card">
                    <div class="poster-wrapper">
                        <img src="${movie.image}" class="movie-img" alt="${movie.name}">
                    </div>

                    <div class="movie-content text-center">
                        <h5 class="movie-title">${movie.name}</h5>
                        <p class="release-date">${movie.releaseDate}</p>
                        ${actionSection}
                    </div>
                </div>
            </div>
        `;
    });
}



function redirectToBMS(movieName) {

    const movie = movies.find(m => m.name === movieName);

    if (movie && movie.bookingUrl) {
        window.open(movie.bookingUrl, "_blank");
    } else {
        window.open(`https://in.bookmyshow.com/search?q=${movieName}`, "_blank");
    }
}



function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    window.location.replace("login.html");
}
