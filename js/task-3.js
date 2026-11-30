// Select the input element
const nameInput = document.querySelector('#name-input');

// Select the output element
const nameOutput = document.querySelector('#name-output');

// Listen for input changes
nameInput.addEventListener('input', event => {
  const name = event.target.value.trim();

  nameOutput.textContent = name || 'Anonymous';
});