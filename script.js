const history = document.getElementById("history");
const output = document.getElementById("output");

function getOutput() {
  return output.innerText;
}

function printOutput(num) {
  output.innerText = num;
}

function getHistory() {
  return history.innerText;
}

function printHistory(num) {
  history.innerText = num;
}

// Numbers
const numberButtons = document.querySelectorAll(".number");
numberButtons.forEach(button => {
  button.addEventListener("click", () => {
    let current = getOutput();
    printOutput(current + button.innerText);
  });
});

// Actions (clear, backspace)
const actionButtons = document.querySelectorAll(".action");
actionButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (button.id === "clear") {
      printOutput("");
      printHistory("");
    } else if (button.id === "backspace") {
      let current = getOutput();
      printOutput(current.slice(0, -1));
    }
  });
});

// Operators
const operatorButtons = document.querySelectorAll(".operator");
operatorButtons.forEach(button => {
  button.addEventListener("click", () => {
    const operator = button.dataset.op;
    let outputVal = getOutput();
    let historyVal = getHistory();

    if (operator === "=") {
      historyVal += outputVal;
      try {
        let result = eval(historyVal);
        printOutput(result);
        printHistory("");
      } catch {
        printOutput("Error");
      }
    } else {
      if (outputVal === "" && historyVal !== "") {
        if (isNaN(historyVal[historyVal.length - 1])) {
          historyVal = historyVal.slice(0, -1);
        }
      }

      if (outputVal !== "" || historyVal !== "") {
        historyVal += outputVal + operator;
        printHistory(historyVal);
        printOutput("");
      }
    }
  });
});