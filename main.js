const movies = [
  { title: "Action Hero", genre: "Action", img: "https://source.unsplash.com/400x250/?action,movie" },
  { title: "Love in Paris", genre: "Romance", img: "https://source.unsplash.com/400x250/?romantic,movie" },
  { title: "Laugh Out Loud", genre: "Comedy", img: "https://source.unsplash.com/400x250/?comedy,movie" }
];

const grid = document.getElementById("movie-grid");

movies.forEach(movie => {
  const card = document.createElement("div");
  card.className = "bg-gray-800 p-4 rounded shadow hover:shadow-lg";
  card.innerHTML = `
    <img src="${movie.img}" alt="${movie.title}" class="rounded mb-4 w-full h-48 object-cover">
    <h4 class="text-xl font-bold mb-1">${movie.title}</h4>
    <p class="text-gray-300 mb-2">Genre: ${movie.genre}</p>
    <button class="bg-red-500 w-full py-2 rounded hover:bg-red-600" onclick="showModal()">Book Now</button>
  `;
  grid.appendChild(card);
});

function showModal() {
  document.getElementById("modal").classList.remove("hidden");
  document.getElementById("modal").classList.add("flex");
}
function closeModal() {
  document.getElementById("modal").classList.add("hidden");
  document.getElementById("modal").classList.remove("flex");
}
