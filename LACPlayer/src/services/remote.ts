import { request } from "./api";

////////// Handling media listening

export async function playMedia() {
  // Appel de /playMedia
}

export async function pauseMedia() {
  // Appel de /pauseMedia
}

export async function stopMedia() {
  // Appel de /stopMedia
}

export async function goBackwardsMedia() {
  // Appel de /goBackwardsMedia
}

export async function goForwardsMedia() {
  // Appel de /goForwardsMedia
}

////////// Handling media sound

export async function muteSound() {
  // Appel de /muteSound
}

export async function unmuteSound() {
  // Appel de /unmuteSound
}

export async function increaseVolume() {
  // Appel de /increaseVolume
}

export async function decreaseVolume() {
  // Appel de /decreaseVolume
}

////////// Handling media information

export async function chooseAudioTrack(trackIndex: number) {
  // Appel de /chooseAudioTrack/{trackIndex}
}

export async function chooseSubtitleTrack(trackIndex: number) {
  // Appel de /chooseSubtitleTrack/{trackIndex}
}

////////// Handling center navigation

export async function moveArrowLeft() {
  // Appel de /moveArrowLeft
}

export async function moveArrowRight() {
  // Appel de /moveArrowRight
}

export async function moveArrowUp() {
  // Appel de /moveArrowUp
}

export async function moveArrowDown() {
  // Appel de /moveArrowDown
}

export async function goValidate() {
  // Appel de /goValidate
}