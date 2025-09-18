document.addEventListener("DOMContentLoaded", () => {
    const cartButtons = document.querySelectorAll(".logo");


    cartButtons.forEach(button => {
        button.addEventListener("click", () => {
            alert("GET Service 🙂‍↔️ !");
        });
    });

});

function toggleMenu() {
    document.getElementById("nav-menu").classList.toggle("active");
}
