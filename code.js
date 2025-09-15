// Dla każdego minutnika przechowujemy jego własny stan
    document.querySelectorAll(".circle-button").forEach(button => {
      let timerId = null;
      let timeLeft = parseInt(button.dataset.time, 10);

      function updateDisplay() {
        button.textContent = timeLeft;
      }

      function countdown() {
        if (timeLeft > 0) {
          timeLeft--;
          updateDisplay();
        } else {
          clearInterval(timerId);
          timerId = null;
        }
      }

      button.addEventListener("click", () => {
        // Restart minutnika od wartości początkowej zapisanej w data-time
        timeLeft = parseInt(button.dataset.time, 10);
        updateDisplay();
        clearInterval(timerId);
        timerId = setInterval(countdown, 1000);
      });

      // Ustaw wartość początkową
      updateDisplay();
    });
document.querySelectorAll(".set").forEach(setTile => {
  const minusBtn = setTile.querySelector(".minus");
  const plusBtn = setTile.querySelector(".plus");
  const switchBtn = setTile.querySelector(".switch-button");

  let value = parseInt(switchBtn.textContent, 10);

  minusBtn.addEventListener("click", () => {
    if (value > 0) {   // opcjonalnie, żeby nie schodziło poniżej 1
      value--;
      switchBtn.textContent = value;
    }
  });

  plusBtn.addEventListener("click", () => {
    value++;
    switchBtn.textContent = value;
  });
});
document.querySelectorAll(".circle-button").forEach(button => {
  let timerId = null;
  let timeLeft = parseInt(button.dataset.time, 10);

  function updateDisplay() {
    button.textContent = timeLeft;

    if (timeLeft === 0) {
      button.style.backgroundColor = "#E3655B"; // czerwony przy 0

      button.onmouseenter = () => button.style.backgroundColor = "#C1564D";
      button.onmouseleave = () => button.style.backgroundColor = "#E3655B";
    } else {
      button.style.backgroundColor = "#5B8C5A"; // zielony domyślnie
      button.onmouseenter = () => button.style.backgroundColor = "#4D774C";
      button.onmouseleave = () => button.style.backgroundColor = "#5B8C5A";
    }
  }

  function countdown() {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timerId);
      timerId = null;
    }
  }

  button.addEventListener("click", () => {
    // restart minutnika
    timeLeft = parseInt(button.dataset.time, 10);
    updateDisplay();
    clearInterval(timerId);
    timerId = setInterval(countdown, 1000);
  });

  // ustaw wartość początkową
  updateDisplay();
});
