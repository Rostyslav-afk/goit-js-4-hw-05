//  imports
import { alert, defaultModules, info, success, error } from '../../node_modules/@pnotify/core/dist/PNotify.js';
import * as PNotifyMobile from '../../node_modules/@pnotify/mobile/dist/PNotifyMobile.js';
import '@pnotify/core/dist/BrightTheme.css';
defaultModules.set(PNotifyMobile, {});

// Blocking scroll and etc.

document.addEventListener("keypress", (event) => {
    event.preventDefault();
});

// keys
const keys = ["a", "k", "l", "b", "f", "e", "d", "v", "q", "p"];
let currentKeyIndex = 0;

// buttons, etc.
const keyToPressText = document.querySelector("#key");

function updateKeyHint() {
    keyToPressText.textContent = `"${keys[currentKeyIndex]}"!`;
}
updateKeyHint();

// functions

document.addEventListener("keydown", (event) => {
    const pressed = event.key.toLowerCase();
    const expected = keys[currentKeyIndex];

    if (pressed === expected) {
        success(
            {
                title: 'Success!',
                text: 'You did it right!',
                delay: 1000
            }
        );
        currentKeyIndex = (currentKeyIndex + 1) % keys.length;
        updateKeyHint();
    } else {
        error(
            {
                title: 'Oh No!',
                text: 'You failed(',
                delay: 1000
            }
        );
    }
});

// update game

const updateButton = document.querySelector(".newg-button");

function newGame() {
    currentKeyIndex = 0;
    updateKeyHint();
};

updateButton.addEventListener("click", () => {
    info({
        title: "New game!",
        text: "Wait a second! We are starting a new game!",
        delay: 1500
    });
    newGame();
});

