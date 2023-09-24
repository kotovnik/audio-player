"use strict";
const PLAY = document.querySelector('.play-btn');
const PAUSE = document.querySelector('.pause-btn');
const AUDIO = new Audio();

let isPlay = false;

function playAudio() {
    AUDIO.src = "./assets/songs/Prime_Circle-Pretty_Like_the_Sun.mp3";
    if (!isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.play();
        isPlay = true;
    } else {
        AUDIO.pause();
        isPlay = false
    }
};

// function pauseAudio() {
//     AUDIO.pause();
//     isPlay = false
// }

PLAY.addEventListener('click', playAudio);
// PAUSE.addEventListener('click', pauseAudio);
