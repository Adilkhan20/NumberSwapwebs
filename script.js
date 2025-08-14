const inputbox = document.querySelector(".inputbox1");
const inputbox1 = document.querySelector(".inputbox2");
const button = document.querySelector(".button1");
const button2 = document.querySelector(".button2");
let temp;
const swap = () => {
  let value = inputbox.value;
  let value2 = inputbox1.value;
  let temp;
  temp = value;
  value = value2;
  value2 = temp;
  inputbox.value = value;
  inputbox1.value = value2;
};

let clear = () => {
  inputbox.value = "";
  inputbox1.value = "";
};

button.addEventListener("click", swap);
button2.addEventListener("click", clear);
