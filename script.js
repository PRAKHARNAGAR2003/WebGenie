// Set footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form message
function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const msg = document.getElementById("formMsg");
  msg.textContent = `Thanks, ${name.split(" ")[0]}! Your message has been sent.`;
  e.target.reset();
}

