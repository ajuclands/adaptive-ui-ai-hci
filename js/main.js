document.getElementById("apply-settings").addEventListener("click", () => {
    const theme = document.getElementById("theme").value;
    const fontSize = document.getElementById("font-size").value;

    // Apply theme
    if(theme === "dark") {
        document.body.style.backgroundColor = "#1e1e1e";
        document.body.style.color = "#f4f4f4";
    } else {
        document.body.style.backgroundColor = "#f4f4f4";
        document.body.style.color = "#333";
    }

    // Apply font size
    document.body.style.fontSize = fontSize + "px";

    // Save settings to local storage for adaptive UI
    localStorage.setItem("theme", theme);
    localStorage.setItem("fontSize", fontSize);
});

// Load previous preferences
window.onload = () => {
    const savedTheme = localStorage.getItem("theme");
    const savedFontSize = localStorage.getItem("fontSize");

    if(savedTheme) document.getElementById("theme").value = savedTheme;
    if(savedFontSize) document.getElementById("font-size").value = savedFontSize;

    document.getElementById("apply-settings").click();
};