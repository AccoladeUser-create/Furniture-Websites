"use strict";

const mode = document.querySelector(".mode");

let darkCheck = false;

function dayToggle() {
  if (!darkCheck) {
    document.body.classList.add("dark-mode");
    document.querySelector(".display-2").style.color = "white";
    document.querySelector(".icons").style.color = "white";
    document.querySelector(".happyIcon").style.color = "white";
    document.querySelector(".happyIcons").style.color = "white";
    mode.setAttribute("src", "img/day-and-night.png");
    darkCheck = true;
  } else {
    document.body.classList.remove("dark-mode");
    document.querySelector(".display-2").style.color = "#0f4601";
    document.querySelector(".icons").style.color = "#0f4601";
    document.querySelector(".happyIcon").style.color = "#0f4601";
    document.querySelector(".happyIcons").style.color = "#0f4601";
    mode.setAttribute("src", "img/sun.png");
    darkCheck = false;
  }
}

mode.addEventListener("click", dayToggle);

const btnClick = document.querySelector(".btn-click");
const modalCont = document.querySelector(".modal-cont");
const cancelIcon = document.querySelector(".cancelIcon");
const backDrop = document.querySelector(".backDrop");
const signLog = document.querySelector(".signLog");
const loginModal = document.querySelector(".loginModal");
const modalDisplay = document.querySelector(".modalDisplay");
const Continue = document.querySelector(".Continue");

// let showModal = false;

// btnClick.addEventListener("click", () => {
//   if (!showModal) {
//     modalCont.classList.add("show");
//     showModal = true;
//   }
// });

// cancelIcon.addEventListener("click", () => {
//   if (showModal) {
//     modalCont.classList.remove("show");
//     showModal = false;
//   }
// });

function show() {
  modalCont.classList.add("show");
}

function close() {
  modalCont.classList.remove("show");
}

function isLoggedin() {
  modalDisplay.classList.add("hide");
  loginModal.classList.add("show");
}

btnClick.addEventListener("click", show);
signLog.addEventListener("click", isLoggedin);
cancelIcon.addEventListener("click", close);
backDrop.addEventListener("click", close);
Continue.addEventListener("click", close);

// document.addEventListener("keydown", function (event) {
//   if (event.key === "Enter") {
//     event.preventDefault();
//     close();
//   }
// });

// signLog.addEventListener("click", () => {
//   loginModal.classList.add("success");
//   modalDisplay.classList.add("hideSuccess");
// });
