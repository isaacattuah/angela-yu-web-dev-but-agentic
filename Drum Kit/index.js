// Detecting Button Press
// Declared above its usage below — const isn't hoisted the way function declarations are, so this must come first
const handleClick = (event) => {
    // Arrow functions don't get their own `this`, so we read the clicked element off the event instead
    const buttonInnerHTML = event.currentTarget.innerHTML;
    makeSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
}

document.querySelectorAll('.drum').forEach(button => {
    button.addEventListener('click', handleClick);
});

// Detecting Keyboard Press
document.addEventListener('keydown', function(event) {
    makeSound(event.key);
    buttonAnimation(event.key);
});

const soundMap = new Map([
    ["w", "sounds/tom-1.mp3"],
    ["a", "sounds/tom-2.mp3"],
    ["s", "sounds/tom-3.mp3"],
    ["d", "sounds/tom-4.mp3"],
    ["j", "sounds/snare.mp3"],
    ["k", "sounds/crash.mp3"],
    ["l", "sounds/kick-bass.mp3"]
]);

function makeSound(key) {
    const soundFile = soundMap.get(key);
    if (soundFile) {
        const audio = new Audio(soundFile);
        audio.play();
    } else {
        console.log(key);
    }
}

function buttonAnimation(currentKey) {        
    const activeButton = document.querySelector("." + currentKey);
    activeButton.classList.add("pressed");
    setTimeout(function() {
        activeButton.classList.remove("pressed");
    }, 100);
}