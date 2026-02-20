const apiKey = "1ae5c068";
const moviesContainer = document.getElementById("moviesContainer");
const pagination = document.getElementById("pagination");

let currentSearch = "";
let totalResults = 0;
const resultsPerPage = 10;

async function searchMovies(page) {

    const query = document.getElementById("searchInput").value;

    if (!query) {
        alert("Please enter movie name");
        return;
    }

    currentSearch = query;

    moviesContainer.innerHTML = "Loading...";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${apiKey}&s=${query}&page=${page}`
        );

        const data = await response.json();

        if (data.Response === "False") {
            moviesContainer.innerHTML = "No movies found.";
            pagination.innerHTML = "";
            return;
        }

        totalResults = parseInt(data.totalResults);

        displayMovies(data.Search);
        createPagination(page);

    } catch (error) {
        moviesContainer.innerHTML = "Error fetching movies.";
        console.log(error);
    }
}

function displayMovies(movies) {
    moviesContainer.innerHTML = "";

    movies.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/200'}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        `;

        moviesContainer.appendChild(movieCard);
    });
}

function createPagination(currentPage) {

    pagination.innerHTML = "";

    const totalPages = Math.ceil(totalResults / resultsPerPage);

    for (let i = 1; i <= totalPages; i++) {

        const pageBtn = document.createElement("button");
        pageBtn.innerText = i;

        if (i === currentPage) {
            pageBtn.classList.add("active");
        }

        pageBtn.addEventListener("click", () => {
            searchMovies(i);
        });

        pagination.appendChild(pageBtn);
    }
}
