const messageCards = document.querySelectorAll(".message-card");
messageCards.forEach((card) => {
  card.addEventListener("click", () => {
    location.href = `/profile/${card.querySelector(".user").textContent}`;
  });
});
