var btn = document.getElementById("btn");
var results = document.getElementById("results");
var start = Date.now();
var target = 1;

function setTarget() {
  document.getElementById("target").innerText = target;
  btn.style.backgroundColor = `hsl(${target*6}, 50%, 50%)`;
}

btn.onpointerdown = () => {
  start = Date.now();
}
btn.onpointerup = () => {
  seconds = Math.abs(target - ((Date.now() - start) / 1000));
  results.innerHTML = `~${Math.round(seconds*1000)/1000}s<br>` + results.innerHTML;
  if (seconds < 0.05*target) {
    target += 1;
  }
  setTarget();
}
setTarget();
