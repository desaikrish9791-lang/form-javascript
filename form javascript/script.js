function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let valid = true;

  // Name validation
  if (name === "") {
    nameErr.innerText = "Name required";
    valid = false;
  } else {
    nameErr.innerText = "";
  }

  // Email validation
  if (email === "") {
    emailErr.innerText = "Email required";
    valid = false;
  } else {
    emailErr.innerText = "";
  }

  // Password validation
  if (password.length < 6) {
    passErr.innerText = "Password must be 6 characters";
    valid = false;
  } else {
    passErr.innerText = "";
  }

  return valid; // false → form submit 
}