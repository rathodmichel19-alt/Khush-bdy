const music = document.getElementById("bgMusic");

console.log(music);
function startMusic() {
    music.volume = 0;

    music.play().then(() => {

        let volume = 0;

        const fade = setInterval(() => {

            volume += 0.02;

            if (volume >= 0.35) {
                volume = 0.35;
                clearInterval(fade);
            }

            music.volume = volume;

        }, 100);

    }).catch(err => {
        console.log(err);
    });

    document.removeEventListener("click", startMusic);
}

document.addEventListener("click", startMusic);