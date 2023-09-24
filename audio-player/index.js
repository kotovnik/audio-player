"use strict";
const AUDIO = document.querySelector('audio');
const PLAY = document.querySelector('.play-btn');
const PAUSE = document.querySelector('.pause-btn');

function playAudio() {
    AUDIO.currentTime = 0;
    AUDIO.play();
} 
function pauseAudio() {
    AUDIO.pause();
}
PLAY.addEventListener('click', playAudio);
PAUSE.addEventListener('click', pauseAudio);