console.log("I am mentally Here");
const updateButton = document.getElementById("update-title");
//   updating the Element
updateButton.addEventListener("click", function () {
  // console.log("button clicked");
  const title = document.getElementById("page-title");
  title.innerText = "Hellow How Are you?";
});

document.getElementById("update-title").addEventListener("click", function () {
  const pageTitle = document.getElementById("page-title");
  pageTitle.innerText = "Hellow Mis Vein";
});

document.getElementById("login-btn").addEventListener("click", function () {
  //   console.log("I am here");
  let updation = document.getElementById("info");
  updation.innerText = "User login Successfull!";
});

// set the event listener
document.getElementById("btn-update").addEventListener("click", function () {
  // get the text from the input field
  const inputName = document.getElementById("username");
  //   console.log("username is : ", inputName.value);
  //   set the value to the info
  const name = document.getElementById("infos");
  name.innerText = inputName.value;
});
