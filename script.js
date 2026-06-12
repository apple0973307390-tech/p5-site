let started = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
}

function draw() {
  if (!started) return;

  noStroke();
  fill(random(255), random(250), random(255), 180);
  circle(mouseX, mouseY, 30);
}

function mousePressed() {
  started = true;

  let landing = document.getElementById("landing");
  if (landing) landing.style.display = "none";

  background(0);
}