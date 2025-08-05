let clockInterval;

function showAlert() {
  window.alert("Alert: Window object in action!");
}

function showConfirm() {
  const result = window.confirm("Do you want to continue?");
  document.getElementById("output").innerText =
    result ? "You clicked OK!" : "You clicked Cancel!";
}

function showPrompt() {
  const name = window.prompt("What is your name?");
  if (name) {
    document.getElementById("output").innerText = "Hello, " + name + "!";
  } else {
    document.getElementById("output").innerText = "No name entered.";
  }
}

function startTimer() {
  setTimeout(() => {
    document.getElementById("output").innerText = "Timer finished after 3 seconds!";
  }, 3000);
}

function startClock() {
  clockInterval = setInterval(() => {
    const now = new Date();
    document.getElementById("output").innerText = "Current time: " + now.toLocaleTimeString();
  }, 1000);
}

function stopClock() {
  clearInterval(clockInterval);
  document.getElementById("output").innerText = "Clock stopped.";
}

function showWindowSize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  document.getElementById("output").innerText = "Window size: " + w + " x " + h;
}

function showLocation() {
  const url = window.location.href;
  document.getElementById("output").innerText = "Current URL: " + url;
}

function openNewWindow () {
    window.open( "https://www.example.com", "_blank" );
}