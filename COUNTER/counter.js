const decrease = document.getElementById("decrease");
const increase = document.getElementById("increase");
const reset = document.getElementById("reset");
const value = document.getElementById("value");

count = 0;
increase.onclick = function () {
  count++;
  document.getElementById("value").textContent = count;
};
decrease.onclick = function () {
  count--;
  document.getElementById("value").textContent = count;
};
reset.onclick = function () {
  count = 0;
  document.getElementById("value").textContent = count;
};
