const btn = document.getElementById("loveBtn");
const surprise = document.getElementById("surprise");

btn.addEventListener("click", () => {

    surprise.style.display = "block";

    for(let i = 0; i < 40; i++){
        createHeart();
    }

});

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    },6000);

}

setInterval(createHeart,600);