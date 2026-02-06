function makeSquarer() {
  const label = "The square is";
  return function (n) {
    return label + " " + (n * n);
  };
}

const squarer = makeSquarer();

function showSquare() {
  const raw = document.getElementById("numberInput").value;
  const n = Number(raw);

  if (raw === "" || Number.isNaN(n)) {
    document.getElementById("output").textContent = "Please enter a valid number.";
    return;
  }

  document.getElementById("output").textContent = squarer(n);
}
