// MIDNIGHT MOTOR CLUB 2.0
// Interactive vehicle gallery filters

document.addEventListener("DOMContentLoaded", function () {

const filterButtons = document.querySelectorAll(".filter-button");
const vehicleCards = document.querySelectorAll(".vehicle-card");
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach(function (button) {

button.addEventListener("click", function () {

const selectedFilter = button.dataset.filter;
let visibleCount = 0;

filterButtons.forEach(function (item) {
item.classList.remove("active");
item.setAttribute("aria-pressed", "false");
});

button.classList.add("active");
button.setAttribute("aria-pressed", "true");

vehicleCards.forEach(function (card) {

const category = card.dataset.category;

if (selectedFilter === "all" || category === selectedFilter) {
card.hidden = false;
visibleCount++;
} else {
card.hidden = true;
}

});

if (selectedFilter === "all") {
filterStatus.textContent = "Showing all " + visibleCount + " vehicles.";
} else {
filterStatus.textContent = "Showing " + visibleCount + " " + selectedFilter + " vehicles.";
}

});

});

});
// Contact Form Validation
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
contactForm.addEventListener("submit", function(event) {
event.preventDefault();

const name = document.querySelector("#contact-name").value.trim();
const email = document.querySelector("#contact-email").value.trim();
const message = document.querySelector("#contact-message").value.trim();
const error = document.querySelector("#form-error");
const success = document.querySelector("#form-success");

error.textContent = "";
success.textContent = "";

if (!name || !email || !message) {
error.textContent = "Please complete all fields before submitting.";
return;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
error.textContent = "Please enter a valid email address.";
return;
}

success.textContent = "Thank you! Your form has been completed.";
contactForm.reset();
});
}
