// background color making red
function makeYellow() {
  //   document.body.style.backgroundColor = "yellow";
  document.body.style.backgroundColor = "yellow";
}
// Background making red function
function makeLightGreen() {
  document.body.style.backgroundColor = "lightgreen";
}
// function for making the background color white
function makewhite() {
  document.body.style.backgroundColor = "white";
}

// another way of making it happen[get element by id and onclick event]
const btnMakeBlue = document.getElementById("btn-make-blue");
// console.log(btnMakeBlue);
btnMakeBlue.onclick = function makeBlue() {
  document.body.style.backgroundColor = "blue";
};

//Khalato bhai of the upper one
// const makePurple = document.getElementById("btn-make-purple");
// // console.log(makePurple);
// // makePurple.onclick = makePurple;
// // function makePurple() {
// //   document.body.style.backgroundColor = "purple";
// // }

// Another option of making the backgroundColor change
document
  .getElementById("btn-make-green")
  .addEventListener("click", function makeGreen() {
    document.body.style.backgroundColor = "green";
  });
// document.getElementById("btn-make-green").addEventListener('event type', handler);
// exercise
document.getElementById("btn-make-gray").addEventListener("click", function () {
  document.body.style.backgroundColor = "gray";
});

// exercise - 2
document.getElementById("btn-make-gold").addEventListener("click", function () {
  document.body.style.backgroundColor = "gold";
});
