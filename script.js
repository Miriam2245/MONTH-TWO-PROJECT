let display = document.getElementById("display");
//check whether calculate has been accessed
let calculated = false;
// we will be updating this to display
let initialValue = "0";
//function to update the display using initialValue
function updateDisplay() {
  display.value = initialValue;
}
//append all digits displayed
function append(arg) {
  if (calculated) {
    clearDisplay();
  }
  if (initialValue === "0" && initialValue !== "%") {
    initialValue = arg;
  } else {
    //appending initial value
    initialValue += arg;
  }
  //update display
  updateDisplay();
}

function percentage() {
  initialValue = initialValue / 100;
  updateDisplay();
}

//apply negative value
function negation() {
  initialValue = "-";
  updateDisplay();
}
//clearDisplay
function clearDisplay() {
  initialValue = "0";
  calculated = false;
  updateDisplay();
}
//operation
function operation(operator) {
  initVLength = initialValue.length - 1;
  const lastChar = initialValue[initVLength];
  const operators = ["+", "-", "*", "/"];
  if (operators.includes(lastChar)) {
    initialValue = initialValue.slice(0, -1) + operator;
  } else {
    initialValue += operator;
  }
  updateDisplay();
}

function calculator() {
  try {
    //avoid eval -> '.'
    if (initialValue !== ".") {
      initialValue = eval(initialValue).toString();
      calculated = true;
      updateDisplay();
    }
  } catch (e) {
    initialValue = "Error";
    updateDisplay();
    setTimeout(() => {
      currentValue = "0";
      updateDisplay();
    }, 1500);
  }
}
