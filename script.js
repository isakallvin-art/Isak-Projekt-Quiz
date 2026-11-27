const questions = document.querySelectorAll(".question");
const themeSwitch = document.querySelector("#themeSwitch")

questions.forEach(question =>{
    const correct = question.dataset.correct;
    const btns = question.querySelectorAll("button");
    const feedback = question.querySelector(".feedback");

    btns.forEach(btn =>{
        btn.addEventListener("click", () =>{
            const answer = btn.dataset.answer;
            const right = answer === correct;

            feedback.textContent = right? "RÄTT SVAR!!" : "Fel svar!";
            feedback.style.color = right? "green" : "red";

            btns.forEach(b => b.disabled = true);
        })
    })
});

themeSwitch.addEventListener("click", ()=>{
    document.body.classList.toggle("dark")

    const isDark = document.body.classList.contains("dark");
    themeSwitch.textContent = isDark ? "Ljust läge" : "Mörkt läge";
});