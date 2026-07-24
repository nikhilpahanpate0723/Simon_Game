let gameseq = [];
let userseq = [];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

let colors = ["red", "yellow", "green", "purple"];

const sounds = {
    red: "https://s3.amazonaws.com/freecodecamp/simonSound1.mp3",
    yellow: "https://s3.amazonaws.com/freecodecamp/simonSound2.mp3",
    green: "https://s3.amazonaws.com/freecodecamp/simonSound3.mp3",
    purple: "https://s3.amazonaws.com/freecodecamp/simonSound4.mp3",
    wrong: "https://www.soundjay.com/buttons/sounds/button-10.mp3"
};


function playSound(color) {
    let audio = new Audio(sounds[color]);
    audio.currentTime = 0;
    audio.play();
}


document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelup();
    }
});


function levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let rndIdx = Math.floor(Math.random() * 4);
    let randomColor = colors[rndIdx];

    gameseq.push(randomColor);

    playSequence();
}


function playSequence() {
    let i = 0;

    let interval = setInterval(() => {
        let color = gameseq[i];
        let btn = document.getElementById(color);

        playSound(color);
        flash(btn);

        i++;

        if (i >= gameseq.length) {
            clearInterval(interval);
        }
    }, 600);
}


function flash(btn) {
    btn.classList.add("flash");

    setTimeout(() => {
        btn.classList.remove("flash");
    }, 400);
}


function userFlash(btn) {
    btn.classList.add("userflash");

    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 300);
}


function btnPress() {
    if (!started) return;

    let btn = this;
    let color = btn.id;

    userseq.push(color);

    playSound(color);
    userFlash(btn);

    checkAns(userseq.length - 1);
}


function checkAns(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelup, 800);
        }
    } else {
        playSound("wrong");

        document.body.classList.add("game-over");

        setTimeout(() => {
            document.body.classList.remove("game-over");
        }, 300);

        h2.innerHTML = `💀 Game Over! Score: <b>${level}</b><br>Press any key to start`;

        reset();
    }
}


function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}


let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}