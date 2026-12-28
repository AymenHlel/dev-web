const btn = document.querySelector("#theme-btn");
btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});
const moreBtn = document.querySelector("#more-btn");
const moreText = document.querySelector("#more-text");
moreBtn.addEventListener("click", function () {
    moreText.classList.toggle("hidden");
});
const title = document.querySelector("#main-title");
const helloBtn = document.querySelector("#hello-btn");
helloBtn.addEventListener("click", function () {
    title.textContent = "Welcome to my portfolio!";
});