window.addEventListener("DOMContentLoaded", () => {

    const popup = document.getElementById("giftPopup");
    const openBtn = document.querySelector(".open-btn");
    const gift = document.getElementById("giftBox");

    console.log(openBtn);
    console.log(popup);
    console.log(gift);

    openBtn.addEventListener("click", () => {
        popup.style.display = "flex";
    });

    gift.addEventListener("click", () => {

    gift.classList.add("openGift");

    setTimeout(() => {

        window.location.href = "letter.html";

    }, 1200);

});

});