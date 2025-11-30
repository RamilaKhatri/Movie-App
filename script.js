const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');

let allMovies = [];

function renderMovies(moviesToDisplay) {
  movieListDiv.innerHTML = '';
  if (!moviesToDisplay || moviesToDisplay.length === 0) {
    movieListDiv.innerHTML = '<p>No movies found.</p>';
    return;
  }

  moviesToDisplay.forEach(movie => {
    const li = document.createElement('li');
    li.classList.add('movie-item');

    const info = document.createElement('p');
    info.classList.add('movie-details');
    info.innerHTML = `<strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}`;

    const controls = document.createElement('div');
    controls.classList.add('movie-actions');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.classList.add('edit');
    editBtn.onclick = () => updateMoviePrompt(movie);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete');
    deleteBtn.onclick = () => deleteMovie(movie.id);

    controls.appendChild(editBtn);
    controls.appendChild(deleteBtn);

    li.appendChild(info);
    li.appendChild(controls);
    movieListDiv.appendChild(li);
  });
}

function fetchMovies() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      allMovies = data;
      renderMovies(allMovies);
    });
}
fetchMovies();

searchInput.addEventListener('input', () => {
  const term = searchInput.value.toLowerCase();
  const filtered = allMovies.filter(
    m => m.title.toLowerCase().includes(term) || m.genre.toLowerCase().includes(term)
  );
  renderMovies(filtered);
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const newMovie = {
    title: document.getElementById('title').value,
    genre: document.getElementById('genre').value,
    year: parseInt(document.getElementById('year').value)
  };

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newMovie)
  })
    .then(res => res.json())
    .then(() => {
      form.reset();
      fetchMovies();
    });
});

function updateMoviePrompt(movie) {
  const newTitle = prompt('New Title:', movie.title);
  const newGenre = prompt('New Genre:', movie.genre);
  const newYear = prompt('New Year:', movie.year);

  if (!newTitle || !newGenre || !newYear) return;

  const updated = {
    title: newTitle,
    genre: newGenre,
    year: parseInt(newYear)
  };

  updateMovie(movie.id, updated);
}

function updateMovie(id, data) {
  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(() => fetchMovies());
}

function deleteMovie(id) {
  fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    .then(() => fetchMovies());
}
