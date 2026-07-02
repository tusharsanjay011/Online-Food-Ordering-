const orderForm = document.getElementById("orderForm");
const errorMessage = document.getElementById("errorMessage");
const summaryOutput = document.getElementById("summaryOutput");

document.querySelectorAll(".item-check").forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const card = checkbox.closest(".menu-card");
    const qty = card.querySelector(".item-qty");
    qty.disabled = !checkbox.checked;
    if (checkbox.checked && Number(qty.value) < 1) qty.value = 1;
  });
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const name = document.getElementById("customerName").value.trim();
  const mobile = document.getElementById("mobileNumber").value.trim();
  const address = document.getElementById("address").value.trim();
  const items = getSelectedItems();

  if (!name) return showError("Please enter customer name.");
  if (!/^[0-9]{10}$/.test(mobile)) return showError("Please enter a valid 10 digit mobile number.");
  if (!address) return showError("Please enter delivery address.");
  if (items.length === 0) return showError("Please select at least one menu item.");

  const grandTotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  renderSummary(name, items, grandTotal);
});

function getSelectedItems() {
  return [...document.querySelectorAll(".item-check:checked")].map((check) => {
    const card = check.closest(".menu-card");
    const qtyInput = card.querySelector(".item-qty");
    const quantity = Math.max(1, Number(qtyInput.value) || 1);
    const price = Number(check.dataset.price);
    qtyInput.value = quantity;

    return {
      name: check.dataset.name,
      quantity,
      subtotal: quantity * price
    };
  });
}

function showError(message) {
  errorMessage.textContent = message;
  summaryOutput.textContent = "Fix the details and calculate again.";
}

function renderSummary(name, items, grandTotal) {
  const lines = items.map((item) => `${item.name} x${item.quantity} = ₹${item.subtotal}`).join("\n\n");
  summaryOutput.innerHTML = `
    <strong>Customer:</strong>
    ${escapeHtml(name)}

    ${escapeHtml(lines)}
    <span class="total">Grand Total = ₹${grandTotal}</span>
    <span class="thanks">Thank You for Ordering!</span>
  `;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
