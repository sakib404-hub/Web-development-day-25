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
