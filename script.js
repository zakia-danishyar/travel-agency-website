// Initialize AOS
AOS.init({
  duration: 1000,
  once: true
});

// Initialize Glide
new Glide('.glide', {
  type: 'carousel',
  autoplay: 3500,
  hoverpause: true,
  animationDuration: 1000
}).mount();

// Initialize Leaflet Map
var map = L.map('map').setView([43.6532, -79.3832], 10); // Toronto
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([43.6532, -79.3832]).addTo(map)
  .bindPopup('FreeSoul Travel Agency - Toronto')
  .openPopup();
