const restartBtn = document.getElementById("restartBtn");

/* ==========================
   FIREWORKS
========================== */

function createFirework(){

    const colors = [
        "#ff4ea2",
        "#ffd54f",
        "#00e5ff",
        "#7CFC90",
        "#ff7043",
        "#ba68c8",
        "#ffffff"
    ];

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.5);

    for(let i = 0; i < 40; i++){

        const particle = document.createElement("span");

        particle.style.position = "fixed";
        particle.style.left = x + "px";
        particle.style.top = y + "px";

        particle.style.width = "8px";
        particle.style.height = "8px";

        particle.style.borderRadius = "50%";

        particle.style.background =
        colors[Math.floor(Math.random()*colors.length)];

        particle.style.pointerEvents = "none";

        particle.style.zIndex = "9999";

        document.body.appendChild(particle);

        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 120;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        particle.animate([

            {
                transform:"translate(0,0) scale(1)",
                opacity:1
            },

            {
                transform:`translate(${dx}px,${dy}px) scale(0)`,
                opacity:0
            }

        ],{

            duration:1500,
            easing:"ease-out"

        });

        setTimeout(()=>{

            particle.remove();

        },1500);

    }

}

/* ==========================
   AUTO FIREWORKS
========================== */

createFirework();

setInterval(createFirework,2500);

/* ==========================
   FLOATING HEARTS
========================== */

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.bottom = "-40px";

    heart.style.fontSize =
    (20 + Math.random()*25) + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    heart.animate([

        {

            transform:"translateY(0) scale(.8)",

            opacity:1

        },

        {

            transform:`translateY(-110vh) translateX(${Math.random()*100-50}px) scale(1.5)`,

            opacity:0

        }

    ],{

        duration:7000,

        easing:"linear"

    });

    setTimeout(()=>{

        heart.remove();

    },7000);

}

setInterval(createHeart,800);

/* ==========================
   RESTART
========================== */

restartBtn.addEventListener("click",()=>{

    restartBtn.innerHTML="🎉 Restarting...";

    restartBtn.disabled=true;

    setTimeout(()=>{

        window.location.href="index.html";

    },1000);

});