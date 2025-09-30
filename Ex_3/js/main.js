const button = document.getElementById("myBtn");
const texts = document.querySelectorAll(".conText");

button.addEventListener("click", () => {
    texts.forEach(text => text.classList.toggle("hidden"));
});