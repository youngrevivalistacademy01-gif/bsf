/**
 * 🎬 BGF SYSTEM LOADER ARCHITECTURE
 * Handles the seamless execution of the cinematic entry screen.
 */

document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const mainContent = document.getElementById("main-content");

    // Reveal hidden contents right behind the scene to allow processing
    mainContent.classList.remove("hidden");

    // Set cinematic duration for the loader to run its visual sequence
    setTimeout(() => {
        // Trigger the slick split slide transition upwards
        preloader.classList.add("fade-out");
        
        // Remove from DOM structural calculations completely once transition completes
        setTimeout(() => {
            preloader.style.display = "none";
        }, 1000); // Matches the 1s CSS animation duration
        
    }, 3200); // 3.2 seconds lets the custom typography/animations breathe naturally
});