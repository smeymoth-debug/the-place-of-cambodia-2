// Scroll reveal animation
const cards = document.querySelectorAll(".card-animate");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + window.innerHeight - 200;

  cards.forEach(card => {
    if (scrollPos > card.offsetTop) {
      card.classList.add("card-show");
    }
  });
});
