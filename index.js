const searchForm = document.querySelector("form");
const inputBox = document.querySelector(".inputBox");
const movieContainer = document.querySelector(".movie-container");

//showing movie function
const showMovie = (data) => {
  movieContainer.innerHTML = "";
  movieContainer.classList.remove("noBackground");
  const { Title, imdbRating, Genre, Released, Runtime, Actors, Plot, Poster } =
    data;
  const movieElement = document.createElement("div");
  movieElement.classList.add("movie-info");
  movieElement.innerHTML = `
<h2>${Title}</h2>
<p><strong>Rating: &#11088;</strong>${imdbRating}</p>
`;

  const genreElement = document.createElement("div");
  genreElement.classList.add("movie-genre");

  Genre.split(",").forEach((element) => {
    const p = document.createElement("p");
    p.innerText = element;
    genreElement.appendChild(p);
  });

  movieElement.appendChild(genreElement);

  movieElement.innerHTML += `
<p><strong>Released Date: </strong>${Released}</p>
<p><strong>Duration: </strong>${Runtime}</p>
<p><strong>Cast: </strong>${Actors}</p>
<p><strong>Plot: </strong>${Plot}</p>
`;
  //create a div for a movie poster
  const moviePosterElement = document.createElement("div");
  moviePosterElement.classList.add("movie-poster");
  moviePosterElement.innerHTML = `
<img src="${Poster}"/>
`;

  movieContainer.appendChild(moviePosterElement);
  movieContainer.appendChild(movieElement);
};

// movie fetching function
const getMovieInfo = async (movie) => {
  try {
    const apiKey = "1037fd7a";
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${movie}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Unable to fetch movie data. ");
    }
    const data = await response.json();

    console.log(data);

    showMovie(data);
  } catch (error) {
    showErrorMessage("No Movie Found!!!");
  }
};
//show error message function
const showErrorMessage = (message) => {
  movieContainer.innerHTML = `<h2>${message}</h2>`;
  movieContainer.classList.add("noBackground");
};

// search form submition
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const movieName = inputBox.value.trim();
  if (movieName !== "") {
    showErrorMessage("Fetching movie information...");
    getMovieInfo(movieName);
  } else {
    showErrorMessage("Enter movie name to get information");
  }
});
