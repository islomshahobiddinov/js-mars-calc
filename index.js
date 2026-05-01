import { plus,minus,multipy,divide, daraja, progressiya } from "./math.js";

let inp1 = document.getElementById("inp1");
let inp2 = document.getElementById("inp2");
let btn1 = document.getElementById("btn1");
let btn5 = document.getElementById("btn5");
let btn6 = document.getElementById("btn6");
let res = document.getElementById("res");


btn1.addEventListener("click", () => {
  let a = +inp1.value;
  let b = +inp2.value;
  let c = plus(a, b);

  res.innerText = c;

  inp1.value = null
  inp2.value = null;
});

btn2.addEventListener("click", () => {
  let a = +inp1.value;
  let b = +inp2.value;
  let c = minus(a, b);

  res.innerText = c;

  inp1.value = null;
  inp2.value = null;
});
btn3.addEventListener("click", () => {
  let a = +inp1.value;
  let b = +inp2.value;
  let c = multipy(a, b);

  res.innerText = c;

  inp1.value = null;
  inp2.value = null;
});
btn4.addEventListener("click", () => {
  let a = +inp1.value;
  let b = +inp2.value;
  let c = divide(a, b);

  res.innerText = c;

  inp1.value = null;
  inp2.value = null;
});
btn5.addEventListener("click", () => {
  let a = +inp1.value;
  let b = +inp2.value;
  let c = daraja(a, b);

  res.innerText = c;

  inp1.value = null;
  inp2.value = null;
});
btn6.addEventListener("click", () => {
  let a = +inp1.value;
  let b = +inp2.value;
  let c = progressiya(a, b);

  res.innerText = c;

  inp1.value = null;
  inp2.value = null;
});