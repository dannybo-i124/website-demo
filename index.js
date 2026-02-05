let noClicks = 1;
const maxNoClicks = 10;
const minNoScale = 0.65;
let noScale = 1;
let yesScale = 1; // This now tracks the scaling factor directly
const gifElement = document.getElementById("poke.gif");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const buttonContainer = document.querySelector(".btn-container");
const yesButtonStyle = window.getComputedStyle(yesButton);
const maxYesWidth = parseFloat(yesButtonStyle.maxWidth);

// array of gifs - in order
const gifs = [
  "IMG/togepi-happy.gif",
  "IMG/togepi-cries.gif",
  "IMG/qq-togepi.gif",
  "IMG/pokelly.gif",
  "IMG/crying-sad.gif",
  "IMG/crying.gif",
  "IMG/dedenne-sad-pokemon-cry.gif",
  "IMG/anime-gifs-to-communicate.gif",
  "IMG/mochi-mochimons.gif",
  "IMG/pug-sad.gif",


];
// array of messages
const buttonMessages = [
  "Are you sure??",
  "CHII please na",
  "Wifeyyy PLEASE make i kneel down beg u ni",
  "U NO GET CHOICE BUT TO ACCEPT",
  "I LOVE U CHII PLS",
  "e dey sweet u as u dey talk no abi?",
  "I promise to make u happy every day",
  "I'll give u all the hugs and kisses",
  "U go regret if u no accept",
  "Last chance CHII (˶ᵔ ᵕ ᵔ˶)",

];

// no button clicked
noButton.addEventListener("click", () => {
  if (noClicks < maxNoClicks) {
    // change image
    gifElement.src = gifs[noClicks];
  }

  // change no button text
  noButton.textContent = buttonMessages[noClicks % buttonMessages.length];

  //make the "Yes" button to grow
  yesScale += 0.4;
  yesButton.style.transform = `scale(${yesScale})`;
  yesButton.style.transition = "transform 0.3s ease"; // Smooth transition for scaling

  //shrink the "no" button slightly (to make it harder to click)
  if (noScale > minNoScale) {
    noScale -= 0.1;
    noButton.style.transform = `scale(${noScale})`;
  }
  

  // increment the number of clicks
  noClicks++;
});
