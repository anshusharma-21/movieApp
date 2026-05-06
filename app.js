// const GEMINI_KEY = "AIzaSyAlJmLeF2-trFqhy8TA0J6jho2en3hQL3U"

// async function init() {
//   showLoading()
//   const movies = await getTrending()
//   showMovies(movies)
// }

// async function handleSearch() {
//   const query = document.getElementById("search").value.trim()
//   if (query === "") { alert("write here... 😄"); return }
//   showLoading()
//   const movies = await searchMovies(query)
//   showMovies(movies)
// }

// // Event Listeners
// document.getElementById("search-btn").addEventListener("click", handleSearch)
// document.getElementById("search").addEventListener("keypress", function(e) {
//   if (e.key === "Enter") handleSearch()
// })
// document.getElementById("watchlist-btn").addEventListener("click", toggleWatchlist)
// document.getElementById("close-watchlist").addEventListener("click", toggleWatchlist)

// // Genre buttons — trending bhi handle karta hai
// // document.querySelectorAll(".genre-btn").forEach(btn => {
// //   btn.addEventListener("click", async function() {
// //     document.querySelectorAll(".genre-btn").forEach(b => b.classList.remove("active"))
// //     this.classList.add("active")
// //     const id = this.dataset.id
// //     showLoading()
// //     if (id === "trending") {
// //       const movies = await getTrending()
// //       showMovies(movies)
// //     } else {
// //       const movies = await getByGenre(id)
// //       showMovies(movies)
// //     }
// //   })
// // })

// // Card click — .active class lagao, bahar click pe hatao
// document.getElementById("movies-container").addEventListener("click", function(e) {
//   if (e.target.tagName === "BUTTON") return
//   const card = e.target.closest(".movie-card")
//   if (!card) return
//   const isActive = card.classList.contains("active")
//   document.querySelectorAll(".movie-card.active").forEach(c => c.classList.remove("active"))
//   if (!isActive) card.classList.add("active")
// })

// document.addEventListener("click", function(e) {
//   if (!e.target.closest(".movie-card")) {
//     document.querySelectorAll(".movie-card.active").forEach(c => c.classList.remove("active"))
//   }
// })

// init()



// // Search icon toggle
// // document.getElementById('search-icon-btn').addEventListener('click', function(e) {
// //   e.stopPropagation()
// //   document.getElementById('search-dropdown').classList.toggle('open')
// //   document.getElementById('search').focus()
// // })

// // Bahar click pe band ho
// document.addEventListener('click', function(e) {
//   if (!e.target.closest('#nav-search-wrap')) {
//     document.getElementById('search-dropdown').classList.remove('open')
//   }
// })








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