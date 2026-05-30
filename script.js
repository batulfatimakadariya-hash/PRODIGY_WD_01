// Select Navbar
const navbar = document.getElementById("navbar");

// Add Scroll Event
window.addEventListener("scroll", function () {

  // Check Scroll Position
  if(window.scrollY > 50){

    // Add Class
    navbar.classList.add("scrolled");

  }
  else{

    // Remove Class
    navbar.classList.remove("scrolled");

  }

});