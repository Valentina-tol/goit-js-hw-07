function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

// Select the change color button
const button = document.querySelector('.change-color');

// Select the color output
const color = document.querySelector('.color');

// Listen for button clicks
button.addEventListener('click', event => {
  const randomColor = getRandomHexColor();

  // Change the background color
document.body.style.backgroundColor = randomColor;

// Display the color code
color.textContent = randomColor;
});
