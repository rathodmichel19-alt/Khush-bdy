const finalBtn = document.getElementById("finalBtn");

/* ==========================
   Confetti
========================== */

function createConfetti(){

    const colors = [
        "#ff4ea2",
        "#ffd54f",
        "#4fc3f7",
        "#7CFC90",
        "#ba68c8",
        "#ff7043"
    ];

    for(let i = 0; i < 30; i++){

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.width = "10px";
        confetti.style.height = "10px";

        confetti.style.background =
        colors[Math.floor(Math.random()*colors.length)];

        confetti.style.left =
        Math.random()*100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.borderRadius =
        Math.random()>0.5 ? "50%" : "2px";

        confetti.style.opacity = "1";

        confetti.style.pointerEvents = "none";

        confetti.style.zIndex = "9999";

        document.body.appendChild(confetti);

        const duration = 3000 + Math.random()*2000;

        confetti.animate([

            {

                transform:
                "translateY(0) rotate(0deg)",

                opacity:1

            },

            {

                transform:
                `translate(${Math.random()*200-100}px,110vh)
                 rotate(${Math.random()*720}deg)`,

                opacity:0

            }

        ],{

            duration:duration,

            easing:"linear"

        });

        setTimeout(()=>{

            confetti.remove();

        },duration);

    }

}

/* ==========================
   Auto Celebration
========================== */

createConfetti();

setInterval(createConfetti,4000);

/* ==========================
   Button
========================== */

finalBtn.addEventListener("click",()=>{

    finalBtn.innerHTML="🎁 Opening Surprise...";

    finalBtn.disabled=true;

    setTimeout(()=>{

        window.location.href="final.html";

    },1000);

});