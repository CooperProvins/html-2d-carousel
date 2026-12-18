var carouselItems = document.querySelectorAll(".carouselItem");
var currentItem = 0;

carouselItems[currentItem].classList.toggle("shown");

function traverseList(whereTo) {
    carouselItems[currentItem].classList.toggle("shown");
    currentItem = trueMod(currentItem + whereTo, carouselItems.length);
    carouselItems[currentItem].classList.toggle("shown");
}

function trueMod(x, mod) {
    return ((x % mod) + mod) % mod;
}