const videoInput = document.querySelector("#video-input");
const uploadTrigger = document.querySelector("#upload-trigger");
const emptyUpload = document.querySelector("#empty-upload");
const emptyVideo = document.querySelector("#empty-video");
const videoPlayer = document.querySelector("#video-player");
const videoCaption = document.querySelector("#video-caption");
const cameraState = document.querySelector("#camera-state");
const videoDuration = document.querySelector("#video-duration");
const videoInfo = document.querySelector("#video-info");
const videoFilename = document.querySelector("#video-filename");
const videoOverlay = document.querySelector("#video-overlay");
const clearVideoButton = document.querySelector("#clear-video");

let objectUrl;

function openPicker() {
  videoInput.click();
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds)) return "Duration unavailable";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")} clip`;
}

function clearVideo() {
  videoPlayer.pause();
  videoPlayer.removeAttribute("src");
  videoPlayer.load();
  videoPlayer.hidden = true;
  videoOverlay.hidden = true;
  videoInfo.hidden = true;
  emptyVideo.hidden = false;
  videoCaption.textContent = "Barn camera · Demo preview";
  cameraState.textContent = "Waiting for video";
  videoDuration.textContent = "No clip selected";
  videoInput.value = "";
  if (objectUrl) {
    URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
  }
}

function loadVideo(file) {
  if (!file) return;
  if (!file.type.startsWith("video/")) {
    cameraState.textContent = "Please choose a video file";
    return;
  }

  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);
  videoPlayer.src = objectUrl;
  videoPlayer.hidden = false;
  videoOverlay.hidden = false;
  videoInfo.hidden = false;
  emptyVideo.hidden = true;
  videoFilename.textContent = file.name;
  videoCaption.textContent = "Local video · Preview only";
  cameraState.textContent = "Previewing local video · AI analysis not connected";
  videoDuration.textContent = "Loading duration…";
  videoPlayer.onloadedmetadata = () => {
    videoDuration.textContent = formatDuration(videoPlayer.duration);
  };
  videoPlayer.onerror = () => {
    cameraState.textContent = "This video could not be played in your browser";
    videoDuration.textContent = "Preview unavailable";
  };
}

uploadTrigger.addEventListener("click", openPicker);
emptyUpload.addEventListener("click", openPicker);
videoInput.addEventListener("change", (event) => loadVideo(event.target.files[0]));
clearVideoButton.addEventListener("click", clearVideo);
document.querySelector("#dismiss-notice").addEventListener("click", () => {
  document.querySelector(".notice").remove();
});
window.addEventListener("beforeunload", () => {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});
