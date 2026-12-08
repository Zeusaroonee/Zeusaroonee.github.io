console.log("hello")
const audio = document.createElement("audio");
audio.src = "./voice_sans.mp3";

const musicButton = document.getElementById("music-button");

function playMusic() {
	audio.play();
}
