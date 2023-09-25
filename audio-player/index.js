"use strict";
const PLAY = document.querySelector('.play-btn');
const BACKWARD = document.querySelector('.backward');
const FORWARD = document.querySelector('.forward');
// const IMAGE = document.querySelector('.cover');
const AUDIO = new Audio();
const COVER = new Image(400, 400);

// const myImage = new Image(400, 400);
// myImage.src = "./assets/songs/Prime_Circle-Pretty_Like_the_Sun.mp3";


let isPlay = false;
let playNum = 0;
const SONG1 = "./assets/songs/Prime_Circle-Pretty_Like_the_Sun.mp3";
const SONG2 = "./assets/songs/Disturbed-Uninvited_Guest.mp3";
const SONG3 = "./assets/songs/Rachel-Hardy_Jenny-Of-Oldstones.mp3";

// const COVER1 = './assets/images/prime-circle.jpg';
// const COVER2 = './assets/images/disturbed.jpg';
// const COVER3 = './assets/images/rachel-hardy.jpg';

let SONGS = [SONG1, SONG2, SONG3];
// let COVERS = [COVER1, COVER2, COVER3];

function playAudio() {
    AUDIO.src = SONGS[playNum];
    if (!isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.play();
        isPlay = true;
        PLAY.classList.add('pause');
    } else {
        AUDIO.pause();
        isPlay = false;
        PLAY.classList.remove('pause');
    }
};

// function togglePlayPause() {
//     PLAY.classList.toggle('pause');
// }
PLAY.addEventListener('click', playAudio);
// PLAY.addEventListener('click', togglePlayPause);
BACKWARD.addEventListener('click', playPrev);
FORWARD.addEventListener('click', playNext);

function playNext() {
    if (playNum === SONGS.length - 1) {
        playNum = 0;
    } else {
        playNum = playNum + 1;
    }
    // playAudio();
    if (!isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.src = SONGS[playNum];
        // COVER.src = COVERS[playNum];
        // document.body.appendChild(COVER.src);
    } else if (isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.src = SONGS[playNum];
        // COVER.src = COVERS[playNum];
        // document.body.appendChild(COVER.src);
        AUDIO.play();
    }
}
function playPrev() {
    if (playNum === 0) {
        playNum = 2;
    } else {
        playNum = playNum - 1;
    }
    // playAudio();
    if (!isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.src = SONGS[playNum];
        // COVER.src = COVERS[playNum];
    } else if (isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.src = SONGS[playNum];
        // COVER.src = COVERS[playNum];
        AUDIO.play();
    }
}
const audioPlayer = document.querySelector(".audio-player-wrapper");
const timebar = audioPlayer.querySelector('.timebar');
timebar.addEventListener("click", e => {
  const timebarWidth = window.getComputedStyle(timebar).width;
  const timeToSeek = e.offsetX / parseInt(timebarWidth) * AUDIO.duration;
  AUDIO.currentTime = timeToSeek;
}, false);

setInterval(() => {
    const progressBar = audioPlayer.querySelector(".progress");
    progressBar.style.width = AUDIO.currentTime / AUDIO.duration * 100 + "%";
    audioPlayer.querySelector(".time .current").textContent = getTimeCodeFromNum(
        AUDIO.currentTime
    );
  }, 500);

