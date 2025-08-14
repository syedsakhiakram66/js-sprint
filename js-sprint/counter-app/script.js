console.log("wesbsite is up and running");
var number = document.querySelector("#number");
var increment = document.querySelector("#increment");
var decrement = document.querySelector("#decrement");
var holdInterval = null;
var x = Number(number.innerText);

function changeNumber(amount) {
  x += amount;
    if (x < 0) x = 0;
  number.innerText = x;
 
}

increment.addEventListener("click", () => changeNumber(1));
decrement.addEventListener("click", () => changeNumber(-1));

document.addEventListener("keydown", (event) => {
  if (holdInterval) return;
  if (event.key == "ArrowUp" || event.key == "+") {
    changeNumber(1);
   holdInterval = setInterval(() => changeNumber(1), 100);
  }
    if (event.key == "ArrowDown" || event.key == "-") {
    changeNumber(-1);
   holdInterval = setInterval(() => changeNumber(-1), 100);
  }

});

document.addEventListener('keyup', () => {
clearInterval(holdInterval);
holdInterval = null;
});