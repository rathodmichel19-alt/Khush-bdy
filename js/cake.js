const song = document.getElementById("birthdaySong");
const blowBtn = document.getElementById("blowBtn");
const cutBtn = document.getElementById("cutBtn");
const nextBtn = document.getElementById("nextBtn");

const flames = document.querySelectorAll(".flame");
const cake = document.querySelector(".cake");

/* ==========================
   Blow Candles
========================== */

blowBtn.addEventListener("click", () => {

    song.volume = 1;

    song.play()
        .then(() => {
            console.log("Song Started");
        })
        .catch(err => {
            console.error(err);
        });

    flames.forEach(flame => {
        flame.style.opacity = "0";
        flame.style.transform = "translateX(-50%) scale(0)";
        flame.style.transition = ".5s";
    });

    blowBtn.style.display = "none";
    cutBtn.style.display = "block";

});

/* ==========================
   Cut Cake
========================== */

cutBtn.addEventListener("click", () => {

    cake.style.transition = "1s";
    cake.style.transform = "scale(.95) rotate(-2deg)";

    createConfetti();

    cutBtn.style.display = "none";

    setTimeout(() => {

        nextBtn.style.display = "block";

    },1200);

});

/* ==========================
   Continue
========================== */

nextBtn.addEventListener("click", () => {

    window.location.href = "balloons.html";

});

/* ==========================
   Confetti
========================== */

function createConfetti(){

    for(let i=0;i<120;i++){

        const confetti = document.createElement("span");

        confetti.innerHTML = "🎉";

        confetti.style.position = "fixed";
        confetti.style.left = Math.random()*100+"vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = (18+Math.random()*18)+"px";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "9999";
        confetti.style.transition = "4s linear";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.style.top = "110vh";
            confetti.style.transform =
            `rotate(${Math.random()*720}deg)`;

            confetti.style.opacity = "0";

        },50);

        setTimeout(()=>{

            confetti.remove();

        },4000);

    }

}