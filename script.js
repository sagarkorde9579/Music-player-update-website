let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrlIcon = document.getElementById("ctrlIcon");
let volumeSlider = document.getElementById("volume");
let songTitle = document.querySelector(".music-player h1");
let songArtist = document.querySelector(".music-player p");
let playlistElement = document.getElementById("playlist");
let audioUpload = document.getElementById("audio-upload");
const musicPlayer = document.querySelector(".music-player");
let songs = [

];

let currentSongIndex = 0;

function loadSong(songIndex) {
    let currentSong = songs[songIndex];
    song.src = currentSong.path;
    songTitle.textContent = currentSong.title;
    songArtist.textContent = currentSong.artist;
    songImg.src = currentSong.img;

    song.onloadedmetadata = function () {
        progress.max = song.duration;
        progress.value = song.currentTime;
    };
    updatePlaylist();
}

function generatePlaylist() {
    playlistElement.innerHTML = "";
    songs.forEach((s, index) => {
        const li = document.createElement("li");
        li.dataset.index = index;
        li.innerHTML = `<div class="title">${s.title}</div><div class="artist">${s.artist}</div>`;
        li.addEventListener("click", () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            playPause();
        });
        playlistElement.appendChild(li);
    });
    updatePlaylist();
}

function updatePlaylist() {
    const listItems = playlistElement.querySelectorAll("li");
    listItems.forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
}

function playPause() {
    if (ctrlIcon.classList.contains("fa-pause")) {
        song.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
        musicPlayer.classList.remove("playing"); 
    } else {
        song.play();
        ctrlIcon.classList.remove("fa-play");
        ctrlIcon.classList.add("fa-pause");
        musicPlayer.classList.add("playing"); 
    }
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playPause();
}

function previousSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playPause();
}

song.addEventListener('timeupdate', () => {
    progress.value = song.currentTime;
});

song.addEventListener('ended', nextSong);

progress.onchange = function () {
    song.play();
    song.currentTime = progress.value;
    ctrlIcon.classList.add("fa-pause");
    ctrlIcon.classList.remove("fa-play");
    musicPlayer.classList.add("playing"); 
};

volumeSlider.oninput = function () {
    song.volume = volumeSlider.value / 100;
};

audioUpload.onchange = function () {
    const files = this.files;
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('audio/')) {
            const newSong = {
                title: file.name.replace(/\.[^/.]+$/, ""), 
                artist: "Uploaded Song",
                path: URL.createObjectURL(file),
                img: "https://placehold.co/400x400/7f8c8d/ffffff?text=Uploaded"
            };
            songs.push(newSong);
        }
    }
    generatePlaylist();
    if (song.paused && songs.length > 0) {
        currentSongIndex = songs.length - files.length;
        loadSong(currentSongIndex);
    }
};

window.onload = () => {
    loadSong(currentSongIndex);
    generatePlaylist();
};