// Array of available button colors
var buttonColours = ["red", "blue", "green", "yellow"];

// Keeps track of whether the game has started
var started = false;   

// Stores the game-generated pattern
var gamePattern = [];

// Stores the user's clicked pattern
var userClickedPattern = [];

// Stores the game's level
var level = 0;

/** Detect when keyboard is pressed */
$(document).keypress(function() {
    if (!started) {
        //3. The h1 title starts out saying "Press A Key to Start", when the game has started, change this to say "Level 0".
        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
      }
});

/*** Detect when a button is clicked ***/
$(".btn").click(function() {
    var userChosenColor = $(this).attr("id"); // Get the ID of the clicked button
    userClickedPattern.push(userChosenColor); // Store the user's choice
    console.log(userClickedPattern); // Debugging: Log the user's pattern

    playSound(userChosenColor); // Play corresponding sound
    animatePress(userChosenColor); // Add animation to the button
    checkAnswer(userClickedPattern.length - 1); // Check the user's answer
});

/*** Play sound for a given color ***/
function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3"); // Load the audio file
    audio.play(); // Play the sound
}

/*** Generate the next color in the sequence ***/
function nextSequence() {
    userClickedPattern = []; // Reset the user's pattern

    level ++; // Increment the level
    $("#level-title").text("Level " + level); // Update the level

    var randomNumber = Math.floor(Math.random() * 4); // Generate a random number (0-3)
    var randomChosenColor = buttonColours[randomNumber]; // Select a random color
    gamePattern.push(randomChosenColor); // Add to the game pattern

    // Animate the chosen button
    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor); // Play corresponding sound
    
    
}

/** Add Animations to User Clicks ***/
function animatePress(currentColor) {
    $("#" + currentColor).addClass("pressed"); // Add the pressed class
    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed"); // Remove the pressed class
    }, 100); // Remove the class after 100ms
};

/** Check user's answers against system */
function checkAnswer(currentLevel) {

    //Checks if the most recent user answer is the same as the game pattern. If so then log "success", otherwise log "wrong".
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

      console.log("success");

      //If the user got the most recent answer right in above step, then check that they have finished their sequence with another if statement.
      if (userClickedPattern.length === gamePattern.length){

        //5. Call nextSequence() after a 1000 millisecond delay.
        setTimeout(function () {
          nextSequence();
        }, 1000);

      }

    } else {

      console.log("wrong");
      playSound("wrong");

      $("body").addClass("game-over");
      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);
      $("#level-title").text("Game Over, Press Any Key to Restart");

      startOver();
    }

}

function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
}