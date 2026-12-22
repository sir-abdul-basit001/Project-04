const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const STORAGE_KEY = "cinescope_recent"

const form = document.getElementById("form")
const searchInput = document.getElementById("q")
const searchButton = document.getElementById("go")
const loading = document.getElementById("loading")
const error = document.getElementById("error")
const card = document.getElementById("card")
const chips = document.getElementById("chips")
const none = document.getElementById("none")
const clearButton = document.getElementById("clear")

let isLoading = false

function getRecentSearches() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function saveRecentSearches(searches) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(searches))
  } catch {
    return
  }
}

function addRecentSearch(title) {
  const searches = getRecentSearches().filter(
    (item) => item.toLowerCase() !== title.toLowerCase(),
  )

  saveRecentSearches([title, ...searches].slice(0, 3))
  renderRecentSearches()
}

function renderRecentSearches() {
  const searches = getRecentSearches()

  chips.replaceChildren()
  none.hidden = searches.length > 0
  clearButton.hidden = searches.length === 0

  searches.forEach((title) => {
    const button = document.createElement("button")

    button.type = "button"
    button.className = "chip"
    button.textContent = title

    button.addEventListener("click", () => {
      searchInput.value = title
      searchMovie(title)
    })

    chips.appendChild(button)
  })
}

function setLoading(value) {
  isLoading = value
  loading.hidden = !value
  searchButton.disabled = value
  searchButton.textContent = value ? "Searching..." : "Search"
}

function showError(message) {
  error.textContent = message
  error.hidden = false
}

function setText(id, value) {
  document.getElementById(id).textContent =
    value && value !== "N/A" ? value : "Not available"
}

function displayMovie(movie) {
  setText("title", movie.Title)
  setText("year", movie.Year)
  setText("runtime", movie.Runtime)
  setText("rated", movie.Rated)
  setText("rating", movie.imdbRating)
  setText("genre", movie.Genre)
  setText("plot", movie.Plot)
  setText("director", movie.Director)
  setText("actors", movie.Actors)

  const poster = document.getElementById("poster")

  poster.alt = `${movie.Title} movie poster`

  poster.onerror = () => {
    poster.hidden = true
  }

  if (movie.Poster && movie.Poster !== "N/A") {
    poster.hidden = false
    poster.src = movie.Poster
  } else {
    poster.hidden = true
    poster.removeAttribute("src")
  }

  card.hidden = false
}

async function searchMovie(title) {
  const query = title.trim()

  if (isLoading) return

  error.hidden = true
  card.hidden = true

  if (!query) {
    showError("Please enter a movie title.")
    return
  }

  if (API_KEY === "YOUR_OMDB_API_KEY") {
    showError("Add your OMDb API key in js/app.js first.")
    return
  }

  setLoading(true)

  try {
    const url = new URL("https://www.omdbapi.com/")

    url.searchParams.set("apikey", API_KEY)
    url.searchParams.set("t", query)
    url.searchParams.set("type", "movie")
    url.searchParams.set("plot", "full")

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error("Unable to load movie data. Please try again.")
    }

    const movie = await response.json()

    if (movie.Response === "False") {
      throw new Error(movie.Error || "Movie not found.")
    }

    displayMovie(movie)
    addRecentSearch(movie.Title)
  } catch (err) {
    showError(err.message || "Something went wrong. Please try again.")
  } finally {
    setLoading(false)
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault()
  searchMovie(searchInput.value)
})

clearButton.addEventListener("click", () => {
  saveRecentSearches([])
  renderRecentSearches()
})

renderRecentSearches()
