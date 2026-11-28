document.addEventListener("DOMContentLoaded", function () {

  // Welcome message
  console.log("Welcome to NIVAYA!");

  // Smooth navigation
  document.querySelectorAll('nav a, .btn').forEach(function(link) {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

});
