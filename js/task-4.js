// Select the login form
const form = document.querySelector('.login-form');

// Listen for form submission
form.addEventListener('submit', event => {
  event.preventDefault();

  // Get input values
  const email = event.target.elements.email.value.trim();
  const password = event.target.elements.password.value.trim();

  // Check if any field is empty
if (email === '' || password === '') {
  alert('All form fields must be filled in');
  return;
}

  // Create an object with form data
const formData = {
  email: email,
  password: password,
};

console.log(formData);

// Reset the form
form.reset();
});