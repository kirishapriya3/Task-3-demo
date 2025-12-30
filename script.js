const board = document.getElementById("gameBoard");
const cards = Array.from(document.querySelectorAll(".card"));
const restartBtn = document.getElementById("restart");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

/*  SHUFFLE FUNCTION */
function shuffleCards() {
  cards.forEach(card => {
    const randomPos = Math.floor(Math.random() * cards.length);
    card.style.order = randomPos;
  });
}

/*  FLIP CARD */
function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

/*  MATCH CHECK */
function checkMatch() {
  lockBoard = true;

  const isMatch =
    firstCard.dataset.icon === secondCard.dataset.icon;

  isMatch ? disableCards() : unflipCards();
}

/*  KEEP MATCHED CARDS */
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetTurn();
}

/*  UNFLIP IF NOT MATCH */
function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetTurn();
  }, 800);
}

/* RESET TURN */
function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

/*  RESTART GAME */
restartBtn.addEventListener("click", () => {
  cards.forEach(card => {
    card.classList.remove("flipped");
    card.addEventListener("click", flipCard);
  });
  shuffleCards();
});

/* INIT */
cards.forEach(card => card.addEventListener("click", flipCard));
shuffleCards();
