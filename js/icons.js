document.addEventListener("DOMContentLoaded", () => {
    if (window.lucide) {
        window.lucide.createIcons();
        console.log("Lucide icons loaded successfully.");
    } else {
        console.error("Lucide library failed to load.");
    }
});