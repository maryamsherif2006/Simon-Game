var started = false;
var gameLevel = 0;
var userClickedPattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var work = true;

$(document).keypress(function(event){
  if(!started){
    $("h1").text("Level "+gameLevel);
    nextSequence();
    started=true;
  }
});

$(".btn").click(function(){
  var userChosenColour = $(this).attr('id');
  userClickedPattern.push(userChosenColour);
  console.log(userClickedPattern);
  playSound(userChosenColour);
  animatePress(userChosenColour);
  checkAnswer(userClickedPattern.length-1);
});

function checkAnswer(currentLevel){
  if(gamePattern[currentLevel]===userClickedPattern[currentLevel]){
    if(gamePattern.length===userClickedPattern.length){
      setTimeout(nextSequence,1000);
      userClickedPattern=[];
    }
  }else{
    $("h1").text("Game Over, Press Any Key to Restart");
    var audio2 = new Audio("./sounds/wrong.mp3");
    audio2.play().catch(error => {
          console.log(`Failed to play ${name}.mp3:`, error);
        });
    $("body").addClass("game-over");
    setTimeout(function(){
      $("body").removeClass("game-over");
    },100);
    startOver();
  }
}

function startOver(){
  started = false;
  gameLevel = 0;
  gamePattern = [];
  userClickedPattern = [];
}

function animatePress(currentColor){
  $("#" + currentColor).addClass("pressed");
  setTimeout(function(){
    $("#" + currentColor).removeClass("pressed");
  },100);
}

function playSound(name){
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play().catch(error => {
        console.log(`Failed to play ${name}.mp3:`, error);
      });
}

function nextSequence() {
  gameLevel = gameLevel + 1;
  $("h1").text("Level " + gameLevel);
  var randomNum = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNum];
  gamePattern.push(randomChosenColour);
  $("#" + randomChosenColour).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);
}
