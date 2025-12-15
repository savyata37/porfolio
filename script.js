// Select the buttons
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// Open the menu when the open button is clicked
menuOpenButton.addEventListener('click', () => {
  // Toggle visibility of mobile menu by adding the class
  document.body.classList.add("show-mobile-menu");
});

// Close the menu when the close button is clicked
menuCloseButton.addEventListener('click', () => {
  // Remove the "show-mobile-menu" class to hide the navbar
  document.body.classList.remove("show-mobile-menu");
});

// Swiper initialization for the slider
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  spaceBetween: 25,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    
    480: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    900: {
      slidesPerView: 3
    }
  }
});

// const swiper = new Swiper('.slider-wrapper', {
//   slidesPerView: 1,
//   spaceBetween: 10,

//   navigation: {
//       nextEl: '.swiper-button-next',
//       prevEl: '.swiper-button-prev',
//   },
//   pagination: {
//       el: '.swiper-pagination',
//       clickable: true,
//   },
//   breakpoints: {
//       470: {
//           slidesPerView: 1,
//           spaceBetween: 40,
//       },
//       768: {
//           slidesPerView: 2,
//           spaceBetween: 40,
//       },
//       900: {
//           slidesPerView: 3,
//           spaceBetween: 50,
//       },
//   },
// });


// JavaScript function for form validation and submission
function validateForm(event) {
  // Get the values of the form inputs
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;

  // Check if the name field is empty
  if (name == "") {
    alert("Name must be filled out");
    event.preventDefault(); // Prevent form submission
    return false; 
  }

  // Check if the email field is empty
  if (email == "") {
    alert("Email must be filled out");
    event.preventDefault(); // Prevent form submission
    return false; 
  }

  // Example of a simple email pattern check
  var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address");
    event.preventDefault(); // Prevent form submission
    return false;
  }

  // If validation passes, send the form data
  var formData = new FormData(document.querySelector('form'));

  // Send the form data to Google Apps Script using Fetch API
  fetch('https://script.google.com/macros/s/AKfycbwRFrmsug0oiCSS-TSYKZyRTFod2D-BWHzOFBjGCkdx6U4e7ODEtki2jclTtOO4JkNS/exec', {
    method: 'POST',
    body: formData
  })
  .then(response => response.text())
  .then(data => {
    alert("Form submitted successfully!");
  })
  .catch(error => {
    alert('Error: ' + error);
  });
  
  // Prevent form from refreshing the page
  event.preventDefault();
  return true;
}

// Add event listener to the form for submission
document.getElementById("contact-form").addEventListener("submit", validateForm);




