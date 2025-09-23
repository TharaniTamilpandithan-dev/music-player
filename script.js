let song = document.getElementById("song");
let ctlbtn = document.getElementById("conbtn");
let progress = document.getElementById("progress")

function playPause() {
    if (song.paused) {
        song.play();
        ctlbtn.classList.remove("fa-play");
        ctlbtn.classList.add("fa-pause");
    } else {
        song.pause();
        ctlbtn.classList.remove("fa-pause");
        ctlbtn.classList.add("fa-play");
    }
}

song.addEventListener("loadedmetadata", () => {
    progress.max = song.duration;
});

setInterval(() => {
    progress.value = song.currentTime;
}, 500);

progress.addEventListener("input", () => {
    song.currentTime = progress.value;
});