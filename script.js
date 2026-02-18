var API_KEY = "2be73b93";

var input = document.getElementById("search-input");
var box = document.getElementById("search-box");

input.addEventListener("focus", function() {
  box.classList.add("active");
});

input.addEventListener("blur", function() {
  box.classList.remove("active");
});

input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") searchMovie();
});

function searchMovie() {
  var query = input.value.trim();

  if (!query) {
    box.classList.add("active");
    return;
  }

  showLoading();

  fetch("https://www.omdbapi.com/?t=" + query + "&apikey=" + API_KEY)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "True") {
        showMovie(data);
      } else {
        showDefault("Movie not found");
      }
    });
}

function showLoading() {
  document.getElementById("loading").style.display = "block";
  document.getElementById("movie-card").style.display = "none";
  document.getElementById("default-state").style.display = "none";
}

function showMovie(d) {
  document.getElementById("loading").style.display = "none";
  document.getElementById("movie-card").style.display = "block";

  var poster = document.getElementById("m-poster");

  if (d.Poster !== "N/A") {
    poster.src = d.Poster;
  } else {
    poster.src = "";
  }

  document.getElementById("m-title").textContent = d.Title;
  document.getElementById("m-plot").textContent = d.Plot;
}

function showDefault(msg) {
  document.getElementById("loading").style.display = "none";
  document.getElementById("movie-card").style.display = "none";
  document.getElementById("default-state").style.display = "block";
  document.getElementById("default-state").innerHTML = "<h3>" + msg + "</h3>";
}
