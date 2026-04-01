// Background images list (add your own images here)
const images = [
    "https://images.unsplash.com/photo-1588072432836-e10032774350",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
];

// Set random background
function changeBackground() {
    const randomIndex = Math.floor(Math.random() * images.length);
    document.body.style.backgroundImage = `url(${images[randomIndex]})`;
}

// Initial load
changeBackground();

// Change every 1 hour (3600000 ms)
setInterval(changeBackground, 3600000);


// Form validation
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let agree = document.getElementById("agree").checked;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (!agree) {
        alert("You must agree to rules");
        return;
    }

    document.getElementById("message").innerText =
        "Form submitted successfully!";
});