// const API_KEY = "69b7c71470b3dcb25e6a32adfe25e000"
// const BASE_URL = "https://api.themoviedb.org/3"
// const IMG_URL = "https://image.tmdb.org/t/p/w500"

// // Trending movies fetch karo
// async function getTrending() {
//   const response = await fetch(
//     `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=1`
//   )
//   const data = await response.json()
//   return data.results
// }

// // Movie search karo
// async function searchMovies(query) {
//   const response = await fetch(
//     `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
//   )
//   const data = await response.json()
//   return data.results
// }

// // Genre se movies fetch karo
// async function getByGenre(genreId) {
//   const response = await fetch(
//     `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
//   )
//   const data = await response.json()
//   return data.results
// }

// // Movie detail fetch karo
// async function getMovieDetail(movieId) {
//   const response = await fetch(
//     `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
//   )
//   const data = await response.json()
//   return data
// }









const API_KEY = "69b7c71470b3dcb25e6a32adfe25e000"
const BASE_URL = "https://api.themoviedb.org/3"

async function getTrending() {
  const response = await fetch(`${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=1`)
  const data = await response.json()
  return data.results
}

async function searchMovies(query) {
  const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`)
  const data = await response.json()
  return data.results.filter(movie => movie.poster_path)
}

async function getByGenre(genreId) {
  const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`)
  const data = await response.json()
  return data.results
}

async function getMovieDetail(movieId) {
  const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`)
  const data = await response.json()
  return data
}