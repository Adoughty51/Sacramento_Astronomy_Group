// ******************************************
// NASA API CALLS
// ******************************************

const APOD_KEY = 'DEMO_KEY';

// Function to populate NASA Image Library sections
function populateSection(item, selectors) {
  document.querySelector(selectors.title).innerText = item.data[0].title;
  document.querySelector(selectors.date).innerText = new Date(item.data[0].date_created).toLocaleDateString();
  document.querySelector(selectors.exp).innerText = item.data[0].description.split('http')[0];
  document.querySelector(selectors.img).src = item.links[0].href;
}

// APOD
fetch(`https://api.nasa.gov/planetary/apod?api_key=${APOD_KEY}`)
  .then(res => res.json())
  .then(data => {
    document.querySelector('.apodName').innerText = data.title;
    document.querySelector('.apodDate').innerText = new Date(data.date).toLocaleDateString();
    document.querySelector('.apodExp').innerText = data.explanation;
    document.querySelector('.apodImg').src = data.hdurl;
  })
  .catch(err => console.error('APOD error:', err));

// Galaxy
fetch('https://images-api.nasa.gov/search?q=galaxy&media_type=image')
  .then(res => res.json())
  .then(data => populateSection(data.collection.items[0], {
    title: '.epic',
    date: '.epicDate',
    exp: '.epicExp',
    img: '.epicImg'
  }))
  .catch(err => console.error('Galaxy error:', err));

// Apollo
fetch('https://images-api.nasa.gov/search?q=apollo&media_type=image')
  .then(res => res.json())
  .then(data => populateSection(data.collection.items[1], {
    title: '.apolloTitle',
    date: '.apolloDate',
    exp: '.apolloExp',
    img: '.apolloImg'
  }))
  .catch(err => console.error('Apollo error:', err));

// Hubble
fetch('https://images-api.nasa.gov/search?q=hubble&media_type=image')
  .then(res => res.json())
  .then(data => populateSection(data.collection.items[25], {
    title: '.hubbleTitle',
    date: '.hubbleDate',
    exp: '.hubbleExp',
    img: '.hubbleImg'
  }))
  .catch(err => console.error('Hubble error:', err));

// ******************************************
// NAV
// ******************************************

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.navMenu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// ******************************************
// STAR CANVAS
// ******************************************

const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = [];

for (let i = 0; i < 300; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2,
    opacity: Math.random(),
    twinkleSpeed: Math.random() * 0.02
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(star => {
    star.opacity += star.twinkleSpeed;
    if (star.opacity >= 1 || star.opacity <= 0) {
      star.twinkleSpeed = -star.twinkleSpeed;
    }
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.fill();
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
    