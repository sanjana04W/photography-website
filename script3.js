document.addEventListener("DOMContentLoaded", () => {
    const readMoreButtons = document.querySelectorAll(".btn-more");
    const seeAlbumButtons = document.querySelectorAll(".see-more");

    readMoreButtons.forEach(button => {
        button.addEventListener("click", () => {
            alert("Loading more content 📖...");
        });
    });

    seeAlbumButtons.forEach(button => {
        button.addEventListener("click", () => {
            alert("Opening album 🎵...");
        });
    });
});



function toggleMenu() {
    const nav = document.getElementById("side-menu");
    nav.classList.toggle("active");
}
