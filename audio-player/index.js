"use strict";
const PLAY = document.querySelector('.play-btn');
const BACKWARD = document.querySelector('.backward');
const FORWARD = document.querySelector('.forward');
const AUDIO = new Audio();

let isPlay = false;
let playNum = 0;

const SONG1 = "./assets/songs/Prime_Circle-Pretty_Like_the_Sun.mp3";
const SONG2 = "./assets/songs/Disturbed-Uninvited_Guest.mp3";
const SONG3 = "./assets/songs/Rachel-Hardy_Jenny-Of-Oldstones.mp3";

const COVER1 = './assets/images/prime-circle.jpg';
const COVER2 = './assets/images/disturbed.jpg';
const COVER3 = './assets/images/rachel-hardy.jpg';

const TITLE1 = 'Prime Circle';
const TITLE2 = 'Disturbed';
const TITLE3 = 'Rachel Hardy';

const TEXT1 = 'Pretty Like The Sun';
const TEXT2 = 'Uninvited Guest';
const TEXT3 = 'Jenny Of Oldstones';

const LENGTH1 = '3:32';
const LENGTH2 = '3:55';
const LENGTH3 = '3:10';

let LENGTHS = [LENGTH1, LENGTH2, LENGTH3];
let TEXTS = [TEXT1, TEXT2, TEXT3];
let TITLES = [TITLE1, TITLE2, TITLE3];
let SONGS = [SONG1, SONG2, SONG3];
let COVERS = [COVER1, COVER2, COVER3];

document.getElementById('cover').getElementsByTagName('img')[0].src = COVERS[0];
const divText = document.querySelector('#text');
const divTitle = document.querySelector('#title');
const divLength = document.querySelector('#length');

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

PLAY.addEventListener('click', playAudio);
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
        document.getElementById('cover').getElementsByTagName('img')[0].src = COVERS[playNum];
        divText.textContent = TITLES[playNum];
        divTitle.textContent = TEXTS[playNum];
        divLength.textContent = LENGTHS[playNum];

    } else if (isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.src = SONGS[playNum];
        document.getElementById('cover').getElementsByTagName('img')[0].src = COVERS[playNum];
        divText.textContent = TITLES[playNum];
        divTitle.textContent = TEXTS[playNum];
        divLength.textContent = LENGTHS[playNum];
        AUDIO.play();
    }
};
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
        document.getElementById('cover').getElementsByTagName('img')[0].src = COVERS[playNum];
        divText.textContent = TITLES[playNum];
        divTitle.textContent = TEXTS[playNum];
        divLength.textContent = LENGTHS[playNum];
    } else if (isPlay) {
        AUDIO.currentTime = 0;
        AUDIO.src = SONGS[playNum];
        document.getElementById('cover').getElementsByTagName('img')[0].src = COVERS[playNum];
        divText.textContent = TITLES[playNum];
        divTitle.textContent = TEXTS[playNum];
        divLength.textContent = LENGTHS[playNum];
        AUDIO.play();
    }
};


const audioPlayer = document.querySelector(".audio-player-wrapper");
const timebar = audioPlayer.querySelector('.timebar');
const progressBar = audioPlayer.querySelector(".progress");

timebar.addEventListener("click", e => {
  const timebarWidth = window.getComputedStyle(timebar).width;
  const timeToSeek = e.offsetX / parseInt(timebarWidth) * AUDIO.duration;
  AUDIO.currentTime = timeToSeek;
}, false);


AUDIO.addEventListener("loadeddata", () => {
      audioPlayer.querySelector(".duration .length").textContent = getTimeCodeFromNum(AUDIO.duration);
      AUDIO.volume = 1;
    },
    false
);
setInterval(() => {
    progressBar.style.width = AUDIO.currentTime / AUDIO.duration * 100 + "%";
    audioPlayer.querySelector(".duration .current").textContent = getTimeCurrentOfNum(AUDIO.currentTime);
}, 400);

function getTimeCurrentOfNum(num) {
    let sec = parseInt(num);
    let min = parseInt(sec / 60);
    sec -= min * 60;
    return `${min}:${String(sec % 60).padStart(2, 0)}`;
};


