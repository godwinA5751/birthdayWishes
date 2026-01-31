// Create a canvas element
const canvas = document.createElement('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
document.body.appendChild(canvas);

// Get the 2D drawing context
const ctx = canvas.getContext('2d');

// Define the flower petal class
class Petal {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.velX = Math.random() * 2 - 1;
    this.velY = Math.random() * 2 + 1;
    this.size = Math.random() * 5 + 5;
    this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
  }
  
  update() {
    this.x += this.velX;
    this.y += this.velY;
    this.velY += 0.01; // gravity
  }
  
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Create an array to store the petals
const petals = [];

// Function to create new petals
function createPetal() {
  const x = Math.random() * canvas.width;
  const y = 0;
  petals.push(new Petal(x, y));
}

// Animate the petals
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Create new petals
  if (Math.random() < 0.1) {
    createPetal();
  }
  
  // Update and draw petals
  for (let i = petals.length - 1; i >= 0; i--) {
    petals[i].update();
    petals[i].draw();
    
    // Remove petals that are off-screen
    if (petals[i].y > canvas.height) {
      petals.splice(i, 1);
    }
  }
  
  requestAnimationFrame(animate);
}

animate();

// Get the video element
const video = document.querySelectorAll('video');

// Add an event listener to play the video on page load
video.forEach((vid) => {
  window.addEventListener('load', function() {
    vid.play();
  });
})