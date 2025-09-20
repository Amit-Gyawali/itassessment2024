let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Show specific slide
function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slides");
  if (slides.length === 0) return; 

  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slides[slideIndex-1].style.display = "block";  
}

// Auto slide every 5 seconds
setInterval(() => {
  if (document.getElementsByClassName("slides").length > 0) {
    plusSlides(1);
  }
}, 5000);

function validateForm() {
  let name = document.getElementById("name")?.value.trim();
  let email = document.getElementById("email")?.value.trim();
  let message = document.getElementById("message")?.value.trim();
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

  // Check for empty fields
  if (!name || !email || !message) {
    alert("All fields are required!");
    return false;
  }

  // Validate email format
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address!");
    return false;
  }

  // Success
  alert("Form submitted successfully!");
  return true;
}
