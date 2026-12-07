// Record Sales page
const form = document.getElementById("sale-form");
const productInput = document.getElementById("product");
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");
const dateInput = document.getElementById("date");
const totalPreview = document.getElementById("total-preview");
const message = document.getElementById("message");

// Put today's date in the date box (format YYYY-MM-DD).
dateInput.value = new Date().toISOString().slice(0, 10);

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;
}

// Show the total while the user types.
function updatePreview() {
  const total = Number(quantityInput.value) * Number(priceInput.value);
  totalPreview.textContent = formatMoney(total || 0);
}
quantityInput.addEventListener("input", updatePreview);
priceInput.addEventListener("input", updatePreview);

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const product = productInput.value.trim();
  const quantity = Number(quantityInput.value);
  const price = Number(priceInput.value);
  const date = dateInput.value;

  // Validation: check each value before saving.
  if (product === "") return showMessage("Enter the product name.", "error");
  if (!Number.isInteger(quantity) || quantity < 1) return showMessage("Quantity must be a whole number of 1 or more.", "error");
  if (priceInput.value === "" || price < 0) return showMessage("Enter a valid price (0 or more).", "error");
  if (date === "") return showMessage("Choose the sale date.", "error");

  // One sale = one object.
  const sale = {
    id: Date.now(), // a unique number, used later to delete this sale
    product: product,
    quantity: quantity,
    price: price,
    date: date,
    total: quantity * price
  };

  const sales = getSales();
  sales.push(sale);
  saveSales(sales);

  showMessage("Sale added: " + product + " - " + formatMoney(sale.total), "success");
  form.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  updatePreview();
  productInput.focus();
});
