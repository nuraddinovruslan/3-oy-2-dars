function checkRun() {
  const temp = Number(document.getElementById('temp').value);
  const isRaining = document.getElementById('rain').checked;
  const gymOpen = document.getElementById('gym').checked;
  const result = document.getElementById('result');
  let canRun = false;
  if (temp >= 5 && temp <= 30) {
    if (!isRaining) {
      canRun = true;
    } else if (isRaining && gymOpen) {
      canRun = true;
    }
  }
  if (canRun) {
    result.textContent = "HA";
    result.className = "green";
  } else {
    result.textContent = "YO'Q";
    result.className = "red";
  }
}
