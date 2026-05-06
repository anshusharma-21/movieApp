// function getWatchlist() {
//   const watchlist = localStorage.getItem("watchlist")
//   return watchlist ? JSON.parse(watchlist) : []
// }

// function addToWatchlist(movie) {
//   const watchlist = getWatchlist()
  
 
//   const exists = watchlist.find(item => item.id === movie.id)
//   if (exists) {
//     alert(`${movie.title} Already in Watchlist!`)
//     return
//   }

//   watchlist.push(movie)
//   localStorage.setItem("watchlist", JSON.stringify(watchlist))
//   alert(`${movie.title} Added ❤️`)
// }


// function removeFromWatchlist(movieId) {
//   let watchlist = getWatchlist()
//   watchlist = watchlist.filter(item => item.id !== movieId)
//   localStorage.setItem("watchlist", JSON.stringify(watchlist))
// }


// function isInWatchlist(movieId) {
//   const watchlist = getWatchlist()
//   return watchlist.find(item => item.id === movieId)
// }













function getWatchlist() {
  const watchlist = localStorage.getItem("watchlist")
  return watchlist ? JSON.parse(watchlist) : []
}

function addToWatchlist(movie) {
  const watchlist = getWatchlist()
  const exists = watchlist.find(item => item.id === movie.id)
  if (exists) {
    alert(`${movie.title} Already in Watchlist!`)
    return
  }
  watchlist.push(movie)
  localStorage.setItem("watchlist", JSON.stringify(watchlist))
  alert(`${movie.title} Added ❤️`)
}

function removeFromWatchlist(movieId) {
  let watchlist = getWatchlist()
  watchlist = watchlist.filter(item => item.id !== movieId)
  localStorage.setItem("watchlist", JSON.stringify(watchlist))
}

function isInWatchlist(movieId) {
  const watchlist = getWatchlist()
  return watchlist.find(item => item.id === movieId)
}