const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const questionScreen = document.getElementById("question-screen");
const surpriseScreen = document.getElementById("surprise-screen");

function moveButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

yesBtn.addEventListener("click", () => {
    questionScreen.style.display = "none";
    surpriseScreen.classList.remove("hidden");

    createConfetti();
});

function createConfetti() {
    for(let i=0;i<100;i++){

        const confetti = document.createElement("div");

        confetti.innerHTML = "🎉";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random()*100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.fontSize = (Math.random()*20 + 20) + "px";

        document.body.appendChild(confetti);

        const duration = Math.random()*3000 + 2000;

        confetti.animate(
            [
                { transform:"translateY(0px)" },
                { transform:`translateY(${window.innerHeight+100}px)` }
            ],
            {
                duration:duration,
                iterations:1
            }
        );

        setTimeout(() => confetti.remove(), duration);
    }
}