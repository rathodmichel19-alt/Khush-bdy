const fill = document.querySelector(".progress-fill");

const percent = document.getElementById("percent");

const dots = document.getElementById("dots");

let progress = 0;

let count = 1;

setInterval(()=>{

    count++;

    if(count>3) count=1;

    dots.textContent=".".repeat(count);

},400);

const loader = setInterval(()=>{

    progress++;

    fill.style.width=progress+"%";

    percent.innerHTML=progress+"%";

    if(progress>=100){

        clearInterval(loader);

        document.querySelector(".loader").style.transition=".8s";

        document.querySelector(".loader").style.opacity="0";

        setTimeout(()=>{

            document.querySelector(".loader").style.display = "none";

            document.getElementById("hero").style.display = "flex";
        },800);

    }

},40);