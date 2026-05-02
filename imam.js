let number = document.querySelector("#number");
let number1 = document.querySelector("#number1");
let number2 = document.querySelector("#number2");
let submit = document.querySelector("#submit");
let h1 = document.querySelector("h1");
submit.addEventListener("click", () => {
  if (
    Number(number.value) + Number(number1.value) + Number(number2.value) >=
      240 &&
    Number(number.value) + Number(number1.value) + Number(number2.value) <= 300
  ) {
    setTimeout(() => {
      h1.innerHTML = "Stay Consistent: A+";
      number.value = "";
      number1.value = "";
      number2.value = "";
    }, 2000);
  } else if (
    Number(number.value) + Number(number1.value) + Number(number2.value) >=
      210 &&
    Number(number.value) + Number(number1.value) + Number(number2.value) <= 237
  ) {
    setTimeout(() => {
      h1.innerHTML = "Good Result: A";
      number.value = "";
      number1.value = "";
      number2.value = "";
    }, 2000);
  } else if (
    Number(number.value) + Number(number1.value) + Number(number2.value) >=
      180 &&
    Number(number.value) + Number(number1.value) + Number(number2.value) <= 207
  ) {
    setTimeout(() => {
      h1.innerHTML = "Bad Result: B";
      number.value = "";
      number1.value = "";
      number2.value = "";
    }, 2000);
  } else if (
    Number(number.value) + Number(number1.value) + Number(number2.value) >=
      150 &&
    Number(number.value) + Number(number1.value) + Number(number2.value) <= 177
  ) {
    setTimeout(() => {
      h1.innerHTML = "You Will Smash: C";
      number.value = "";
      number1.value = "";
      number2.value = "";
    }, 2000);
  }
});
