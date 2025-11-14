const songs = [
  {
    name: "Kahibulongan - New Heights Music",
    title: "Kahibulongan",
    artist: "New Heights Music"
  },
  {
    name: "Another in the Fire - sxxnt., Sara Damon",
    title: "Another in the Fire",
    artist: "sxxnt., Sara Damon"
  },
  {
    name: "Holy Spirit - Hulvey",
    title: "Holy Spirit",
    artist: "Hulvey"
  }
];

let songIndex = 0;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
// Element for the scrolling text
const scrollingTextEl = document.getElementById("scrolling-text");

// Load song
function loadSong(song) {
  // Use properties if they exist, fallback to song.name split if needed
  const titleText = song.title || song.name.split(" - ")[0];
  const artistText = song.artist || song.name.split(" - ")[1];

  // FIX: Load combined, repeated text into the scrolling element for looping
  const repeatedText = `${titleText} - ${artistText} - ${titleText} - ${artistText} - `;
  scrollingTextEl.textContent = repeatedText;

  // Set the audio and album art source (Ensure image file names match the title!)
  audio.src = `Songs/${song.name}.mp3`;
  cover.src = `Images/${titleText}-Image.jpg`;
}

// FIX: Functions now find the <img> element inside the button to toggle the icon source
function playSong() {
  const playIcon = playBtn.querySelector('img');
  if (playIcon) {
    // Assuming your SVG files are named Play.svg and Pause.svg
    playIcon.src = "buttons/Pause.svg"; 
  }
  cover.classList.add("playing");
  audio.play();
}

function pauseSong() {
  const playIcon = playBtn.querySelector('img');
  if (playIcon) {
    playIcon.src = "buttons/Play.svg";
  }
  cover.classList.remove("playing");
  audio.pause();
}

playBtn.addEventListener("click", () => {
  const isPlaying = cover.classList.contains("playing");
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

audio.addEventListener("timeupdate", (e) => {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // time update
  const durationMinutes = Math.floor(duration / 60);
  const durationSeconds = Math.floor(duration % 60);
  if (duration) {
    durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? "0" + durationSeconds : durationSeconds}`;
  }

  const currentMinutes = Math.floor(currentTime / 60);
  const currentSeconds = Math.floor(currentTime % 60);
  currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? "0" + currentSeconds : currentSeconds}`;
});

progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

audio.addEventListener("ended", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

loadSong(songs[songIndex]);