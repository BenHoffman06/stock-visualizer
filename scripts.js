console.log("Hi there!")

// Find the button element and the h1 element
const button = document.querySelector("button")
const heading = document.querySelector("h1")

// Add a click event listener to the button
button.addEventListener("click", function() {
    // Change the h1 background color to purple when button is clicked
    if (heading.style.backgroundColor !== "purple") {
        heading.style.backgroundColor = "purple"
    } else {
        heading.style.backgroundColor = "";
    }

});
