const menuGrid = document.getElementById("menuGrid");
const orderForm = document.getElementById("orderForm");
const errorMessage = document.getElementById("errorMessage");
const summaryOutput = document.getElementById("summaryOutput");

menuGrid.addEventListener("change", (event) => {
  if (!event.target.classList.contains("item-check")) return;

  const card = event.target.closest(".menu-card");
  const quantityInput = card.querySelector(".item-qty");
  quantityInput.disabled = !event.target.checked;

  if (event.target.checked && Number(quantityInput.value) < 1) {
    quantityInput.value = 1;
  }
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const customerName = document.getElementById("customerName").value.trim();
  const mobileNumber = document.getElementById("mobileNumber").value.trim();
  const address = document.getElementById("address").value.trim();
  const selectedItems = getSelectedItems();

  if (!customerName) {
    showError("Please enter customer name.");
    return;
  }

  if (!/^[0-9]{10}$/.test(mobileNumber)) {
    showError("Please enter a valid 10 digit mobile number.");
    return;
  }

  if (!address) {
    showError("Please enter delivery address.");
    return;
  }

  if (selectedItems.length === 0) {
    showError("Please select at least one menu item.");
    return;
  }

  const grandTotal = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);
  renderSummary(customerName, selectedItems, grandTotal);
});

function getSelectedItems() {
  return [...document.querySelectorAll(".item-check:checked")].map((checkbox) => {
    const card = checkbox.closest(".menu-card");
    const quantityInput = card.querySelector(".item-qty");
    const quantity = Math.max(1, Number(quantityInput.value) || 1);
    const price = Number(checkbox.dataset.price);

    quantityInput.value = quantity;

    return {
      name: checkbox.dataset.name,
      quantity,
      price,
      subtotal: quantity * price
    };
  });
}

function showError(message) {
  errorMessage.textContent = message;
  summaryOutput.textContent = "Fix the highlighted details and calculate again.";
}

function renderSummary(customerName, items, grandTotal) {
  const itemLines = items
    .map((item) => `${item.name} x${item.quantity} = ₹${item.subtotal}`)
    .join("\n\n");

  summaryOutput.innerHTML = `
    <strong>Customer:</strong>
    ${escapeHtml(customerName)}

    ${escapeHtml(itemLines)}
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
