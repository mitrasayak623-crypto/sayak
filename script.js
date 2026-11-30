
// Dark mode toggle
let button = document.getElementById("themeBtn");

button.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});

// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to The Daily Times!");
});

// Show current date and time
function showDate() {
    let today = new Date();
    alert("Current Date and Time: " + today.toLocaleString());
}

// Count button clicks
let count = 0;

button.addEventListener("click", function() {
    count++;
    console.log("Button clicked " + count + " times");
});
