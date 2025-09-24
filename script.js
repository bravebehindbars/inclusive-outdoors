const map = L.map('mapid').setView([39.5, -98.35], 4);
// Use OpenTopoMap tiles
L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    maxZoom: 17,
    attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
}).addTo(map); 
const parks = [
  {
    name: "Sunnybrook Inclusive Park",
    coords: [40.7128, -74.006], 
    description: "Wheelchair accessible playground with sensory garden."
  },
  {
    name: "Green Trail",
    coords: [34.0522, -118.2437],
    description: "Smooth, paved trail suitable for all abilities."
  },
  {
    name: "Harmony Recreation Center",
    coords: [41.8781, -87.6298],
    description: "Adaptive sports programs and inclusive facilities."
  }
]

parks.forEach(park => {
  L.marker(park.coords).addTo(map)
    .bindPopup(`<b>${park.name}</b><br>${park.description}`);
})

const form = document.getElementById('feedback-form');
const feedbackList = document.getElementById('feedback-list');

let feedbackData = JSON.parse(localStorage.getItem('feedbackData')) || [];

function renderFeedback() {
  feedbackList.innerHTML = '';
  if(feedbackData.length === 0){
    feedbackList.innerHTML = '<p>No feedback yet. Be the first to share your experience!</p>';
    return;
  }
  feedbackData.forEach((item, index) => {
    const div = document.createElement('div');
    div.classList.add('feedback-item');
    div.innerHTML = `
      <h4>${item.park}</h4>
      <p>Rating: ${'⭐'.repeat(item.rating)} (${item.rating}/5)</p>
      <p>${item.comment}</p>
      <hr>
    `;
    feedbackList.appendChild(div);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const park = form.querySelector('input').value.trim();
  const comment = form.querySelector('textarea').value.trim();
  const rating = parseInt(form.querySelector('select').value);

  if(!park || !comment || !rating) {
    alert('Please fill in all fields.');
    return;
  }

  feedbackData.push({ park, comment, rating });
  
  localStorage.setItem('feedbackData', JSON.stringify(feedbackData));
  
  renderFeedback();


  form.reset();
});

renderFeedback();
