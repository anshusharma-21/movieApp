async function init() {
  showLoading()
  const movies = await getTrending()
  showMovies(movies)
}

async function handleSearch() {
  const query = document.getElementById("search").value.trim()
  if (query === "") { alert("Write something to search! 😄"); return }
  showLoading()
  const movies = await searchMovies(query)
  showMovies(movies)
}

document.getElementById("search-btn").addEventListener("click", handleSearch)

document.getElementById("search").addEventListener("keypress", function(e) {
  if (e.key === "Enter") handleSearch()
})

document.getElementById("watchlist-btn").addEventListener("click", toggleWatchlist)
document.getElementById("close-watchlist").addEventListener("click", toggleWatchlist)

document.getElementById("movies-container").addEventListener("click", function(e) {
  if (e.target.tagName === "BUTTON") return
  const card = e.target.closest(".movie-card")
  if (!card) return
  const isActive = card.classList.contains("active")
  document.querySelectorAll(".movie-card.active").forEach(c => c.classList.remove("active"))
  if (!isActive) card.classList.add("active")
})

document.addEventListener("click", function(e) {
  if (!e.target.closest(".movie-card")) {
    document.querySelectorAll(".movie-card.active").forEach(c => c.classList.remove("active"))
  }
})

init()