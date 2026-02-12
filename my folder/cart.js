function updateTotal(input, price) {
  let quantity = input.value;
  let totalCell = input.parentElement.nextElementSibling.nextElementSibling;

  totalCell.innerText = "₦" + (quantity * price);
  updateGrandTotal()
}

function removeItem(button) {
  let row = button.parentElement.parentElement;
  row.remove();
  updateGrandTotal()
}

function updateGrandTotal() {
  let totalCells =document.querySelectorAll(".total");
  let grandTotal = 0;

  totalCells.forEach(cell => {
    let amount = cell.innerText.replace("₦", "");
    grandTotal += Number(amount);
  });

  document.getElementById("grandTotal").innerText = "₦" + grandTotal;
  updateGrandTotal()
}
