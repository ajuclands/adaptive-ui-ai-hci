// Simulated AI: adapt content based on user clicks
const content = document.getElementById("content");

let clickCount = 0;

document.body.addEventListener("click", () => {
    clickCount++;
    if(clickCount < 5) {
        content.textContent = "Keep exploring! The interface will learn your behavior.";
    } else if(clickCount < 10) {
        content.textContent = "Notice how the interface adjusts to your preferences.";
    } else {
        content.textContent = "AI adaptation complete: UI now remembers your favorite settings!";
    }
});