

const display = document.querySelector(".display");

let num1 = "";
let num2 = "";
let operator = null;

function updateDisplay() {
  if (operator === null) {
    display.textContent = num1;
  } else {
    display.textContent = num2;
  }
}


function pressNumber(number) {
  if (!operator) {
    if (number === "." && num1.includes(".")) return;
    if (number === "." && num1 === "") num1 = "0";
    num1 += number;
  } else {
    if (number === "." && num2.includes(".")) return;
    if (number === "." && num2 === "") num2 = "0";
    num2 += number;
  }
  updateDisplay();
}


const deleteLastNumber = () => {
  if (!operator) {
    num1 = num1.slice(0, -1);
  } else {
    num2 = num2.slice(0, -1);
  }
  updateDisplay();
};


const clearAll = () => {
  num1 = "";
  num2 = "";
  operator = null;
  updateDisplay();
}

const pressOperator = (op) => {
  console.log(op)
  if (num1 === "") return;
  operator = op;
  updateDisplay();
}

function calculate() {
  if (num1 === "" || num2 === "" || operator === null) {
    return;
  }

  const a = Number(num1);
  const b = Number(num2);
  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;

    case "-":
      result = a - b;
      break;

    case "*":
      result = a * b;
      break;

    case "/":
      if (b === 0) {
        display.textContent = "NaN";
        return;
      }
      result = a / b;
      break;

    default:
      return;
  }

  num1 = result.toString();
  num2 = "";
  operator = null;

  updateDisplay();
}

