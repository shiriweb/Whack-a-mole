let score = 0;
let holes = document.querySelectorAll(".hole");
let area = document.getElementById("whack-a-mole");
let scoreDisplay = document.getElementById("score");

function showMoles() {
  const moleCount = Math.floor(Math.random() * 2) + 1;

  const usedIndexes = new Set();
  for (let i = 0; i < moleCount; i++) {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * holes.length);
    } while (usedIndexes.has(randomIndex));

    usedIndexes.add(randomIndex);
    holes[randomIndex].classList.add("mole");
  }
}
setInterval(showMoles, 1000);
area.addEventListener("click", function (event) {
  if (event.target.classList.contains("mole")) {
    score++;
    event.target.classList.remove("mole");
    scoreDisplay.textContent = score;
  }
});
