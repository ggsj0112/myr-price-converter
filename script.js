function calculatePrices() {

  const myrPrice = parseFloat(document.getElementById("myrPrice").value) || 0;

  const sgdRate = parseFloat(document.getElementById("sgdRate").value) || 0;
  const phpRate = parseFloat(document.getElementById("phpRate").value) || 0;
  const thbRate = parseFloat(document.getElementById("thbRate").value) || 0;

  const markup = parseFloat(document.getElementById("markup").value) || 100;

  const multiplier = markup / 100;

  const sgdPrice = myrPrice * sgdRate * multiplier;
  const phpPrice = myrPrice * phpRate * multiplier;
  const thbPrice = myrPrice * thbRate * multiplier;

  document.getElementById("sgdResult").innerText = sgdPrice.toFixed(2);
  document.getElementById("phpResult").innerText = phpPrice.toFixed(2);
  document.getElementById("thbResult").innerText = thbPrice.toFixed(2);
}

document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", calculatePrices);
});

calculatePrices();
