const tipForm = document.getElementById("tipForm");
const tipAmountInput = document.getElementById("tipPercentage");
const totalAmountOutput = document.getElementById("totalAmount");
const tipOutput = document.getElementById("tipOutput");
const tipRangeLabel = document.getElementById("tipRangeLabel");

tipRangeLabel.innerText = `Procent napiwku: ${tipAmountInput.value || 0}%`;

tipAmountInput.addEventListener("input", ({ currentTarget }) => {
  const value = currentTarget.value;
  tipRangeLabel.innerText = `Procent napiwku: ${value || 0}%`;
});

tipForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = new FormData(event.target);

  const billAmount = parseFloat(values.get("billAmount")) || 0;
  const tipPercentage = parseFloat(values.get("tipPercentage")) || 0;

  const tip = (billAmount * tipPercentage) / 100;
  const totalAmount = billAmount + tip;

  totalAmountOutput.innerText = `Całkowita kwota: ${totalAmount.toFixed(
    2
  )} PLN`;
  tipOutput.innerText = `Napiwek: ${tip.toFixed(2)} PLN`;
});
