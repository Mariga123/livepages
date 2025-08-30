// Part 2: JavaScript Functions

// Example function with parameters & return values
function calculateSum(a, b) {
  return a + b;
}

// Demonstrating scope
let globalMessage = "I am global!";

function showCalculation() {
  let localMessage = "I am local!";
  let result = calculateSum(5, 10);

  document.getElementById("function-output").textContent =
    `Sum: ${result} | Global: ${globalMessage} | Local: ${localMessage}`;
}

// Part 3: Combining CSS & JS
function triggerAnimation() {
  const box = document.querySelector(".animated-box");
  box.classList.toggle("animate"); // Toggle class to start/stop animation
}
