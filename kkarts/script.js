document.addEventListener("DOMContentLoaded", function () {
    alert("Welcome to KK Arts & Gallery!");

    const galleryImages = document.querySelectorAll(".gallery-container img");

    galleryImages.forEach(image => {
        image.addEventListener("click", function () {
            alert("You clicked on an artwork!");
        });
    });

    const button = document.querySelector(".btn");

    button.addEventListener("click", function () {
        console.log("Gallery button clicked");
    });
});