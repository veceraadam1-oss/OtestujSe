sessionStorage.setItem("quizScore", "0");

let answerSubmitted = false;

function checkAnswer(answer) {
    if (answerSubmitted) return;
    answerSubmitted = true;

    const result = document.getElementById("result");
    const isCorrect = answer === "B";

    if (isCorrect) {
        sessionStorage.setItem("quizScore", String(Number(sessionStorage.getItem("quizScore")) + 1));
    }

    showFeedback(
        result,
        isCorrect ? "Správně! 🎉" : "A jé, to není dobré! ❌",
        isCorrect
    );
    window.setTimeout(() => {
        window.location.href = "test2.html";
    }, 800);
}

function showFeedback(result, message, isCorrect) {
    result.textContent = message;
    result.classList.remove("feedback-visible", "feedback-success", "feedback-error");
    void result.offsetWidth;
    result.classList.add("feedback-visible", isCorrect ? "feedback-success" : "feedback-error");
}