const questions = document.querySelectorAll(".question:not(.multi)");
const multiQuestions = document.querySelectorAll(".question.multi");
const themeSwitch = document.querySelector("#themeSwitch");
const resultBtn = document.querySelector(".result button")
const showResult = document.querySelector(".showResult")

const totalQuestions = questions.length + multiQuestions.length;
let answered = 0;
let score = 0;

function showFeedback(feedback, right) {
    feedback.textContent = right ? "RÄTT SVAR!!" : "Fel svar!";
    feedback.style.color = right ? "green" : "red";
}
function registerAnswer(question, right){
    answered++;
    score += right;
    question.dataset.result = right ? "right" : "wrong";
    question.classList.add(right ? "right" : "wrong");
}
themeSwitch.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeSwitch.textContent = isDark ? "Ljust läge ☀️" : "Mörkt läge 🌙";
});
questions.forEach(question => {
    const correct = question.dataset.correct;
    const btns = question.querySelectorAll("button");
    const feedback = question.querySelector(".feedback");

    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            const right = btn.dataset.answer === correct;
            showFeedback(feedback, right);
            btns.forEach(b => b.disabled = true);

            registerAnswer(question, right);
        });
    });
});

multiQuestions.forEach(question =>{
    const correct = question.dataset.correct.split(",");
    const boxes = question.querySelectorAll("input[type='checkbox']");
    const checkBtn = question.querySelector(".check");
    const feedback = question.querySelector(".feedback");

    checkBtn.addEventListener("click", ()=>{
        const chosen = [...boxes]
            .filter(box => box.checked)
            .map(box => box.value);

        if (chosen.length < 2){
            feedback.textContent = "Välj minst två svar!";
            feedback.style.color = "orange";
            return;
        }
        const right = 
            chosen.length === correct.length &&
            chosen.every(value => correct.includes(value));
        showFeedback(feedback, right);
        boxes.forEach(box => box.disabled = true);
        checkBtn.disabled = true;

        registerAnswer(question, right);
    });
});
resultBtn.addEventListener("click",()=>{
    if (answered < totalQuestions){
        showResult.textContent = "Svara på alla frågor först!";
        showResult.style.color = "red";
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
        return;
    }
    const percent = (score / totalQuestions) * 100;
    const [messeage, color] =
        percent < 50 ?  ["Underkänt", "red"]:
        percent <= 75 ? ["Bra!", "orange"]:
                        ["Riktigt bra jobbat!!", "green"];
    
    showResult.style.color = color;
    showResult.textContent = `${messeage} Du fick ${score} av ${totalQuestions} rätt!`;
    document.body.classList.toggle("perfect", score === totalQuestions);
    
    const summary = document.querySelector(".summary");
    const table = document.createElement("table");
    table.innerHTML = "<tr><th>Fråga</th><th>Resultat</th></tr>";

    document.querySelectorAll(".question").forEach((question, i) => {
        const right = question.dataset.result === "right";
        const title = question.querySelector("h2").textContent;

        const row = table.insertRow();
        row.insertCell().textContent = `${i + 1}. ${title}`;
        row.insertCell().textContent = right ? "✅ Rätt" : "❌ Fel";
    });
    summary.replaceChildren(table);
    summary.scrollIntoView({ behavior: "smooth", block: "end" });
})   