let sum = 0;
const count = document.getElementById("count");
function onclinkMe() {
  sum += 1;
  count.innerText = sum;
  if (sum >= 0) {
    minusBtn.disabled = false;
  }
}

const minusBtn = document.getElementById("minus-btn");
minusBtn.addEventListener("click", function () {
  sum -= 1;
  count.innerText = sum;
  if (sum <= 0) {
    minusBtn.disabled = true;
  }
});
