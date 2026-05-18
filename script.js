const buttonOpen = document.querySelector(".hamburger-menu-btn")
const menu = document.querySelector("#menu")
const buttonClose = document.querySelector(".close-menu-btn")




buttonOpen.addEventListener("click", () =>{
  menu.classList.toggle("hidden")
  console.log("isClicked")
});

buttonClose.addEventListener("click", () =>{
  menu.classList.toggle("hidden")
  console.log("isClicked")
});