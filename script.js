"use strict";

/* ---------- Book a class buttons ---------- */
function bookClass(msgId) {
  var msg = document.getElementById(msgId);
  if (!msg) return;
  msg.textContent = "Booked! We’ll email you the class time shortly (demo).";
}

/* ---------- Registration validation (simple) ---------- */
function setupRegistration() {
  var form = document.getElementById("regForm");
  if (!form) return;

  var requiredFields = ["fullName", "email", "phone", "age", "membershipType", "goals"];

  function showError(id, message) {
    var el = document.getElementById("err-" + id);
    if (el) el.textContent = message;
  }

  function clearErrors() {
    for (var i = 0; i < requiredFields.length; i++) {
      showError(requiredFields[i], "");
    }
    var ok = document.getElementById("formSuccess");
    if (ok) ok.textContent = "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    var valid = true;

    // Required check (loop)
    for (var i = 0; i < requiredFields.length; i++) {
      var field = document.getElementById(requiredFields[i]);
      if (!field || field.value.trim() === "") {
        showError(requiredFields[i], "Required");
        valid = false;
      }
    }

    // Simple email check
    var email = document.getElementById("email").value;
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      showError("email", "Enter a valid email");
      valid = false;
    }

    // Phone: 10 digits
    var phone = document.getElementById("phone").value.replace(/\D/g, "");
    if (phone.length !== 10) {
      showError("phone", "Enter a 10-digit phone number");
      valid = false;
    }

    // Age range
    var age = parseInt(document.getElementById("age").value, 10);
    if (isNaN(age) || age < 13 || age > 80) {
      showError("age", "Age must be between 13 and 80");
      valid = false;
    }

    if (valid) {
      document.getElementById("formSuccess").textContent = "Registration submitted successfully!";
      form.reset();
    }
  });
}

/* ---------- Creative page: slideshow ---------- */
var slides = ["gym1.jpg", "gym2.jpg", "gym3.jpg"];
var slideIndex = 0;

function showSlide() {
  var img = document.getElementById("slideImg");
  if (!img) return;
  img.src = slides[slideIndex];
}

function setupSlides() {
  var prev = document.getElementById("prevSlide");
  var next = document.getElementById("nextSlide");
  if (!prev || !next) return;

  showSlide();

  prev.addEventListener("click", function () {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide();
  });

  next.addEventListener("click", function () {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide();
  });
}

/* ---------- Creative page: workout generator (simple) ---------- */
function setupWOD() {
    var btn = document.getElementById("wodBtn");
    var out = document.getElementById("wodOutput");
    if (!btn || !out) return;
  
    var workouts = [
      "3 rounds of 10 squats and 10 jumping jacks",
      "15 sit-ups and a 30 second plank",
      "12 lunges and 10 push-ups (knees okay)",
      "20 jumping jacks and a 1 minute wall sit"
    ];
  
    btn.addEventListener("click", function () {
      var pick = workouts[Math.floor(Math.random() * workouts.length)];
      out.textContent = pick;
    });
  }
  

/* ---------- Run setups ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // booking buttons
  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "bookBtn") bookClass("bookMsg");
    if (e.target && e.target.id === "bookBtn2") bookClass("bookMsg2");
  });

  setupRegistration();
  setupSlides();
  setupWOD();
});

