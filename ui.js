
// // // function showMovies(movies) {
// // //   const container = document.getElementById("movies-container")
// // //   container.innerHTML = ""

// // //   if (movies.length === 0) {
// // //     container.innerHTML = "<p>No movies found.</p>"
// // //     return
// // //   }

// // //   movies.forEach(movie => {
// // //     const card = document.createElement("div")
// // //     card.classList.add("movie-card")

// // //     const poster = movie.poster_path
// // //       ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
// // //       : "https://via.placeholder.com/200x280?text=No+Image"

// // //     card.innerHTML = `
// // //       <img src="${poster}" alt="${movie.title}">
// // //       <div class="card-info">
// // //         <h3>${movie.title}</h3>
// // //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// // //         <p>📅 ${movie.release_date || "Unknown"}</p>
// // //       </div>
// // //       <div class="card-overlay">
// // //         <h3>${movie.title}</h3>
// // //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// // //         <p>${movie.overview ? movie.overview.slice(0, 120) + "..." : "No description"}</p>
// // //         <button onclick='addToWatchlist(${JSON.stringify(movie)})'>❤️ Add Watchlist</button>
// // //       </div>
// // //     `

// // //     container.appendChild(card)
// // //   })
// // // }

// // // // Watchlist dikhao
// // // function showWatchlist() {
// // //   const watchlist = getWatchlist()
// // //   const container = document.getElementById("watchlist-container")
// // //   container.innerHTML = ""

// // //   if (watchlist.length === 0) {
// // //     container.innerHTML = "<p style='color:rgba(255,255,255,0.4)'>Nothing to show 😢</p>"
// // //     return
// // //   }

// // //   watchlist.forEach(movie => {
// // //     const card = document.createElement("div")
// // //     card.classList.add("movie-card")

// // //     const poster = movie.poster_path
// // //       ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
// // //       : "https://via.placeholder.com/200x280?text=No+Image"

// // //     card.innerHTML = `
// // //       <img src="${poster}" alt="${movie.title}">
// // //       <div class="card-info">
// // //         <h3>${movie.title}</h3>
// // //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// // //       </div>
// // //       <div class="card-buttons">
// // //         <button onclick="removeFromWatchlist(${movie.id}); showWatchlist()">🗑️ Remove</button>
// // //       </div>
// // //     `

// // //     container.appendChild(card)
// // //   })
// // // }

// // // // AI result dikhao
// // // function showAIResult(text) {
// // //   const result = document.getElementById("ai-result")
// // //   result.style.display = "block"
// // //   result.innerHTML = `<p>🤖 ${text}</p>`
// // // }

// // // // Loading dikhao
// // // function showLoading() {
// // //   const container = document.getElementById("movies-container")
// // //   container.innerHTML = `
// // //     <div class="loading">
// // //       <p>Loading... 🎬</p>
// // //     </div>
// // //   `
// // // }

// // // // Watchlist modal open/close
// // // function toggleWatchlist() {
// // //   const modal = document.getElementById("watchlist-modal")
// // //   modal.classList.toggle("hidden")
// // //   showWatchlist()
// // // }








// // function showMovies(movies) {
// //   const container = document.getElementById("movies-container")
// //   container.innerHTML = ""

// //   if (movies.length === 0) {
// //     container.innerHTML = "<p>No movies found.</p>"
// //     return
// //   }

// //   movies.forEach(movie => {
// //     const card = document.createElement("div")
// //     card.classList.add("movie-card")

// //     const hasPoster = !!movie.poster_path
// //     const poster = hasPoster
// //       ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
// //       : null

// //     card.innerHTML = `
// //       ${hasPoster
// //         ? `<img
// //             src="${poster}"
// //             alt="${movie.title}"
// //             onerror="
// //               this.style.display='none';
// //               this.nextElementSibling.style.display='flex';
// //             "
// //           >`
// //         : ''
// //       }
// //       <div class="no-poster" style="display:${hasPoster ? 'none' : 'flex'}; height:380px; flex-direction:column; align-items:center; justify-content:center; background:linear-gradient(135deg, #1a1a2e, #16213e); gap:12px; border-radius:16px 16px 0 0;">
// //         <span style="font-size:52px;">🎬</span>
// //         <p style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.7);text-align:center;padding:0 20px;line-height:1.5;">${movie.title}</p>
// //         <p style="font-size:11px;color:rgba(255,255,255,0.3);">Poster unavailable</p>
// //       </div>
// //       <div class="card-info">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <p>📅 ${movie.release_date || "Unknown"}</p>
// //       </div>
// //       <div class="card-overlay">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <p>${movie.overview ? movie.overview.slice(0, 120) + "..." : "No description"}</p>
// //         <button onclick='addToWatchlist(${JSON.stringify(movie)})'>❤️ Add Watchlist</button>
// //       </div>
// //     `

// //     container.appendChild(card)
// //   })
// // }


// // function showWatchlist() {
// //   const watchlist = getWatchlist()
// //   const container = document.getElementById("watchlist-container")
// //   container.innerHTML = ""

// //   if (watchlist.length === 0) {
// //     container.innerHTML = "<p style='color:rgba(255,255,255,0.4);font-size:14px;text-align:center;padding:20px 0;'>Nothing to show 😢</p>"
// //     return
// //   }

// //   watchlist.forEach(movie => {
// //     const card = document.createElement("div")

// //     const hasPoster = !!movie.poster_path
// //     const poster = hasPoster
// //       ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
// //       : null

// //     card.style.cssText = `
// //       display: flex;
// //       align-items: center;
// //       gap: 12px;
// //       padding: 10px;
// //       margin-bottom: 10px;
// //       background: rgba(255,255,255,0.04);
// //       border: 1px solid rgba(255,255,255,0.08);
// //       border-radius: 12px;
// //     `

// //     card.innerHTML = `
// //       ${hasPoster
// //         ? `<img
// //             src="${poster}"
// //             alt="${movie.title}"
// //             onerror="
// //               this.style.display='none';
// //               this.nextElementSibling.style.display='flex';
// //             "
// //             style="width:55px;height:80px;object-fit:cover;border-radius:8px;flex-shrink:0;"
// //           >`
// //         : ''
// //       }
// //       <div style="display:${hasPoster ? 'none' : 'flex'};width:55px;height:80px;flex-shrink:0;border-radius:8px;background:linear-gradient(135deg,#1a1a2e,#16213e);align-items:center;justify-content:center;font-size:22px;">🎬</div>
// //       <div style="flex:1;min-width:0;">
// //         <p style="font-size:13px;font-weight:600;color:#fff;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${movie.title}</p>
// //         <p style="font-size:12px;color:rgba(255,255,255,0.4);margin-bottom:8px;">⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <button
// //           onclick="removeFromWatchlist(${movie.id}); showWatchlist()"
// //           style="padding:5px 12px;background:rgba(229,9,20,0.2);border:1px solid rgba(229,9,20,0.4);border-radius:6px;color:#ff6b6b;font-family:'Poppins',sans-serif;font-size:11px;cursor:pointer;"
// //         >🗑️ Remove</button>
// //       </div>
// //     `

// //     container.appendChild(card)
// //   })
// // }


// // function showAIResult(text) {
// //   const result = document.getElementById("ai-result")
// //   result.style.display = "block"
// //   result.innerHTML = `<p>🤖 ${text}</p>`
// // }


// // function showLoading() {
// //   const container = document.getElementById("movies-container")
// //   container.innerHTML = `
// //     <div class="loading">
// //       <p>Loading... 🎬</p>
// //     </div>
// //   `
// // }


// // function toggleWatchlist() {
// //   const modal = document.getElementById("watchlist-modal")
// //   modal.classList.toggle("hidden")
// //   showWatchlist()
// // }
// // function showMovies(movies) {
// //   const container = document.getElementById("movies-container")
// //   container.innerHTML = ""

// //   if (movies.length === 0) {
// //     container.innerHTML = "<p>No movies found.</p>"
// //     return
// //   }

// //   movies.forEach(movie => {
// //     const card = document.createElement("div")
// //     card.classList.add("movie-card")

// //     const hasPoster = !!movie.poster_path
// //     const poster = hasPoster
// //       ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
// //       : null

// //     card.innerHTML = `
// //       ${hasPoster
// //         ? `<img
// //             src="${poster}"
// //             alt="${movie.title}"
// //             onerror="
// //               this.style.display='none';
// //               this.nextElementSibling.style.display='flex';
// //             "
// //           >`
// //         : ''
// //       }
// //       <div class="no-poster" style="display:${hasPoster ? 'none' : 'flex'}; height:380px; flex-direction:column; align-items:center; justify-content:center; background:linear-gradient(135deg, #1a1a2e, #16213e); gap:12px; border-radius:16px 16px 0 0;">
// //         <span style="font-size:52px;">🎬</span>
// //         <p style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.7);text-align:center;padding:0 20px;line-height:1.5;">${movie.title}</p>
// //         <p style="font-size:11px;color:rgba(255,255,255,0.3);">Poster unavailable</p>
// //       </div>
// //       <div class="card-info">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <p>📅 ${movie.release_date || "Unknown"}</p>
// //       </div>
// //       <div class="card-overlay">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <p>${movie.overview ? movie.overview.slice(0, 120) + "..." : "No description"}</p>
// //         <button onclick='addToWatchlist(${JSON.stringify(movie)})'>❤️ Add Watchlist</button>
// //       </div>
// //     `

// //     container.appendChild(card)
// //   })
// // }


// // function showWatchlist() {
// //   const watchlist = getWatchlist()
// //   const container = document.getElementById("watchlist-container")
// //   container.innerHTML = ""

// //   if (watchlist.length === 0) {
// //     container.innerHTML = "<p style='color:rgba(255,255,255,0.4);font-size:14px;text-align:center;padding:20px 0;'>Nothing to show 😢</p>"
// //     return
// //   }

// //   watchlist.forEach(movie => {
// //     const card = document.createElement("div")

// //     const hasPoster = !!movie.poster_path
// //     const poster = hasPoster
// //       ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
// //       : null

// //     card.style.cssText = `
// //       display: flex;
// //       align-items: center;
// //       gap: 12px;
// //       padding: 10px;
// //       margin-bottom: 10px;
// //       background: rgba(255,255,255,0.04);
// //       border: 1px solid rgba(255,255,255,0.08);
// //       border-radius: 12px;
// //     `

// //     card.innerHTML = `
// //       ${hasPoster
// //         ? `<img
// //             src="${poster}"
// //             alt="${movie.title}"
// //             onerror="
// //               this.style.display='none';
// //               this.nextElementSibling.style.display='flex';
// //             "
// //             style="width:55px;height:80px;object-fit:cover;border-radius:8px;flex-shrink:0;"
// //           >`
// //         : ''
// //       }
// //       <div style="display:${hasPoster ? 'none' : 'flex'};width:55px;height:80px;flex-shrink:0;border-radius:8px;background:linear-gradient(135deg,#1a1a2e,#16213e);align-items:center;justify-content:center;font-size:22px;">🎬</div>
// //       <div style="flex:1;min-width:0;">
// //         <p style="font-size:13px;font-weight:600;color:#fff;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${movie.title}</p>
// //         <p style="font-size:12px;color:rgba(255,255,255,0.4);margin-bottom:8px;">⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <button
// //           onclick="removeFromWatchlist(${movie.id}); showWatchlist()"
// //           style="padding:5px 12px;background:rgba(229,9,20,0.2);border:1px solid rgba(229,9,20,0.4);border-radius:6px;color:#ff6b6b;font-family:'Poppins',sans-serif;font-size:11px;cursor:pointer;"
// //         >🗑️ Remove</button>
// //       </div>
// //     `

// //     container.appendChild(card)
// //   })
// // }


// // function showAIResult(text) {
// //   const result = document.getElementById("ai-result")
// //   result.style.display = "block"
// //   result.innerHTML = `<p>🤖 ${text}</p>`
// // }


// // function showLoading() {
// //   const container = document.getElementById("movies-container")
// //   container.innerHTML = `
// //     <div class="loading">
// //       <p>Loading... 🎬</p>
// //     </div>
// //   `
// // }


// // function toggleWatchlist() {
// //   const modal = document.getElementById("watchlist-modal")
// //   modal.classList.toggle("hidden")
// //   showWatchlist()
// // }




















// // function showMovies(movies) {
// //   const container = document.getElementById("movies-container")
// //   container.innerHTML = ""

// //   if (movies.length === 0) {
// //     container.innerHTML = "<p>No movies found.</p>"
// //     return
// //   }

// //   movies.forEach(movie => {
// //     const card = document.createElement("div")
// //     card.classList.add("movie-card")

// //     const hasPoster = !!movie.poster_path
// //     const poster = hasPoster
// //       ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
// //       : null

// //     card.innerHTML = `
// //       ${hasPoster
// //         ? `<img
// //             src="${poster}"
// //             alt="${movie.title}"
// //             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
// //           >`
// //         : ''
// //       }
// //       <div class="no-poster" style="display:${hasPoster ? 'none' : 'flex'}; height:380px; flex-direction:column; align-items:center; justify-content:center; background:linear-gradient(135deg, #1a1a2e, #16213e); gap:12px;">
// //         <span style="font-size:52px;">🎬</span>
// //         <p style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.7);text-align:center;padding:0 20px;line-height:1.5;">${movie.title}</p>
// //         <p style="font-size:11px;color:rgba(255,255,255,0.3);">Poster unavailable</p>
// //       </div>
// //       <div class="card-info">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <p>📅 ${movie.release_date || "Unknown"}</p>
// //       </div>
// //       <div class="card-overlay">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //         <p>${movie.overview ? movie.overview.slice(0, 120) + "..." : "No description"}</p>
// //         <button onclick='addToWatchlist(${JSON.stringify(movie)})'>❤️ Add Watchlist</button>
// //       </div>
// //     `

// //     container.appendChild(card)
// //   })
// // }

// // function showWatchlist() {
// //   const watchlist = getWatchlist()
// //   const container = document.getElementById("watchlist-container")
// //   container.innerHTML = ""

// //   if (watchlist.length === 0) {
// //     container.innerHTML = "<p style='color:rgba(255,255,255,0.4)'>Nothing to show 😢</p>"
// //     return
// //   }

// //   watchlist.forEach(movie => {
// //     const card = document.createElement("div")
// //     card.classList.add("movie-card")

// //     const poster = movie.poster_path
// //       ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
// //       : "https://via.placeholder.com/200x280?text=No+Image"

// //     card.innerHTML = `
// //       <img src="${poster}" alt="${movie.title}">
// //       <div class="card-info">
// //         <h3>${movie.title}</h3>
// //         <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
// //       </div>
// //       <div class="card-buttons">
// //         <button onclick="removeFromWatchlist(${movie.id}); showWatchlist()">🗑️ Remove</button>
// //       </div>
// //     `

// //     container.appendChild(card)
// //   })
// // }

// // function showAIResult(text) {
// //   const result = document.getElementById("ai-result")
// //   result.style.display = "block"
// //   result.innerHTML = `<p>🤖 ${text}</p>`
// // }

// // function showLoading() {
// //   const container = document.getElementById("movies-container")
// //   container.innerHTML = `
// //     <div class="loading">
// //       <p>Loading... 🎬</p>
// //     </div>
// //   `
// // }

// // function toggleWatchlist() {
// //   const modal = document.getElementById("watchlist-modal")
// //   modal.classList.toggle("hidden")
// //   showWatchlist()
// // }











function showMovies(movies) {
  const container = document.getElementById("movies-container")
  container.innerHTML = ""

  if (movies.length === 0) {
    container.innerHTML = "<p>No movies found.</p>"
    return
  }

  movies.forEach(movie => {
    const card = document.createElement("div")
    card.classList.add("movie-card")

    const hasPoster = !!movie.poster_path
    const poster = hasPoster
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null

    card.innerHTML = `
      ${hasPoster
        ? `<img
            src="${poster}"
            alt="${movie.title}"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          >`
        : ''
      }
      <div class="no-poster" style="display:${hasPoster ? 'none' : 'flex'}; height:380px; flex-direction:column; align-items:center; justify-content:center; background:linear-gradient(135deg, #1a1a2e, #16213e); gap:12px;">
        <span style="font-size:52px;">🎬</span>
        <p style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.7);text-align:center;padding:0 20px;line-height:1.5;">${movie.title}</p>
        <p style="font-size:11px;color:rgba(255,255,255,0.3);">Poster unavailable</p>
      </div>
      <div class="card-info">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
        <p>📅 ${movie.release_date || "Unknown"}</p>
      </div>
      <div class="card-overlay">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
        <p>${movie.overview ? movie.overview.slice(0, 120) + "..." : "No description"}</p>
        <button onclick='addToWatchlist(${JSON.stringify(movie)})'>❤️ Add Watchlist</button>
      </div>
    `

    container.appendChild(card)
  })
}

function showWatchlist() {
  const watchlist = getWatchlist()
  const container = document.getElementById("watchlist-container")
  container.innerHTML = ""

  if (watchlist.length === 0) {
    container.innerHTML = "<p style='color:rgba(255,255,255,0.4)'>Nothing to show 😢</p>"
    return
  }

  watchlist.forEach(movie => {
    const card = document.createElement("div")
    card.classList.add("movie-card")

    const poster = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null

    card.innerHTML = `
      ${poster
        ? `<img src="${poster}" alt="${movie.title}" onerror="this.style.display='none';">`
        : `<div style="height:120px;display:flex;align-items:center;justify-content:center;font-size:30px;">🎬</div>`
      }
      <div class="card-info">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
      </div>
      <div class="card-buttons">
        <button onclick="removeFromWatchlist(${movie.id}); showWatchlist()">🗑️ Remove</button>
      </div>
    `

    container.appendChild(card)
  })
}

function showLoading() {
  const container = document.getElementById("movies-container")
  container.innerHTML = `
    <div class="loading">
      <p>Loading... 🎬</p>
    </div>
  `
}

function toggleWatchlist() {
  const modal = document.getElementById("watchlist-modal")
  modal.classList.toggle("hidden")
  showWatchlist()
}











