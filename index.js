/* ===================== Maya Jungle ===================== */

/* ----- variables ----- */

const soundLength = 1500;      // every animal sound plays for 1.5 seconds (1500 ms)
var currentSound = null;       // the animal sound that is playing now
let soundsCounter = 0;         // how many animal sounds were played

// the background music: wild jungle sounds (an Audio object, like in the Drum Kit)
const backgroundMusic = new Audio("./sounds/background.mp3");
backgroundMusic.loop = true;   // play again from the start when it ends
backgroundMusic.volume = 0.4;  // quieter, so we can hear the animals
var musicIsPlaying = false;    // is the background music on right now?

// an object for every animal: name and sound file. the key of the object is the keyboard key
const animals = {
  w: { name: "Lion", sound: "./sounds/lion.mp3" },
  a: { name: "Duck", sound: "./sounds/duck.mp3" },
  s: { name: "Monkey", sound: "./sounds/monkey.mp3" },
  d: { name: "Parrot", sound: "./sounds/parrot.mp3" },
  j: { name: "Snake", sound: "./sounds/snake.mp3" },
  k: { name: "Frog", sound: "./sounds/frog.mp3" },
  l: { name: "Wolf", sound: "./sounds/wolf.mp3" }
};


/* ----- background music when the page loads ----- */

window.addEventListener("load", function () {
  backgroundMusic.play();
});

document.getElementById("enter-btn").addEventListener("click", function () {
  document.getElementById("welcome").style.display = "none"; // hide the welcome screen
  backgroundMusic.play();
});

document.addEventListener("click", startMusicOnFirstAction);
document.addEventListener("keydown", startMusicOnFirstAction);

function startMusicOnFirstAction(event) {
  // the music button has its own function, so we don't handle it here
  if (event.target.id === "music-btn") {
    return;
  }
  if (musicIsPlaying === false) {
    backgroundMusic.play();
  }
  // the first action also hides the welcome screen (for example: pressing a key)
  document.getElementById("welcome").style.display = "none";
  // after the first action we don't need these listeners anymore
  document.removeEventListener("click", startMusicOnFirstAction);
  document.removeEventListener("keydown", startMusicOnFirstAction);
}

// the button turns the music on and off
document.getElementById("music-btn").addEventListener("click", function () {
  if (musicIsPlaying) {
    backgroundMusic.pause();
  } else {
    backgroundMusic.play();
  }
});

// the audio object tells us when it really started or stopped playing
backgroundMusic.addEventListener("play", function () {
  musicIsPlaying = true;
  updateMusicButton();
});

backgroundMusic.addEventListener("pause", function () {
  musicIsPlaying = false;
  updateMusicButton();
});

// changes the text of the button by the music state
function updateMusicButton() {
  var musicButton = document.getElementById("music-btn");
  if (musicIsPlaying) {
    musicButton.innerHTML = "🔇 Stop jungle sounds";
  } else {
    musicButton.innerHTML = "🎵 Play jungle sounds";
  }
}


/* ----- clicking on an animal ----- */

// an array of all the animal buttons
var animalButtons = document.querySelectorAll(".animal");

// adding a click listener to every button with a loop
for (var i = 0; i < animalButtons.length; i++) {
  animalButtons[i].addEventListener("click", function () {
    // the second class of the button is its key (for example: "animal w")
    var key = this.classList[1];
    makeSound(key);
    buttonAnimation(key);
  });
}


/* ----- pressing a key on the keyboard ----- */

document.addEventListener("keydown", function (event) {
  makeSound(event.key);
  buttonAnimation(event.key);
});


/* ----- functions ----- */

// plays the sound of the animal that belongs to the key, for 1.5 seconds
function makeSound(key) {
  var sound;

  switch (key) {
    case "w":
      sound = animals.w.sound;
      break;
    case "a":
      sound = animals.a.sound;
      break;
    case "s":
      sound = animals.s.sound;
      break;
    case "d":
      sound = animals.d.sound;
      break;
    case "j":
      sound = animals.j.sound;
      break;
    case "k":
      sound = animals.k.sound;
      break;
    case "l":
      sound = animals.l.sound;
      break;
    default:
      // a key that is not an animal - we tell the user which keys to use
      document.getElementById("now-playing").innerHTML = "Try the keys: " + getAllKeys();
      return; // stop the function here, there is no sound to play
  }

  // stop the previous animal, so the sounds won't mix
  if (currentSound !== null) {
    currentSound.pause();
  }

  var newSound = new Audio(sound);
  newSound.play();
  currentSound = newSound;

  // after 1.5 seconds we stop this sound
  setTimeout(function () {
    newSound.pause();
  }, soundLength);

  // update the text on the page
  soundsCounter++;
  document.getElementById("now-playing").innerHTML = "Now playing: " + animals[key].name + " 🔊";
  document.getElementById("counter").innerHTML = "Sounds played: " + soundsCounter;
}

// returns a string with all the keys, for example: "W A S D J K L"
function getAllKeys() {
  var text = "";
  for (var key in animals) {
    text += key.toUpperCase() + " ";
  }
  return text;
}

// adds the "pressed" class for a short time, to animate the animal
function buttonAnimation(key) {
  // if there is no animal with this key, there is nothing to animate
  if (animals[key] === undefined) {
    return;
  }

  var activeButton = document.querySelector("." + key);

  activeButton.classList.add("pressed");
  setTimeout(function () {
    activeButton.classList.remove("pressed");
  }, 400);
}
