// Read the points earned during the quiz and display the total out of three.
const storedScore = Number(sessionStorage.getItem("quizScore"));
const score = Number.isInteger(storedScore) && storedScore >= 0 && storedScore <= 3
    ? storedScore
    : 0;
const scoreComments = [
    "Nevadí jen se na to zkus naučit...",
    "Měl bys procvičovat!",
    "Máš nějaké mezery ale dobrá práce!",
    "Super práce jsi připraven!"
];

document.getElementById("final-score").textContent = `${score} / 3`;
document.getElementById("score-comment").textContent = scoreComments[score];
